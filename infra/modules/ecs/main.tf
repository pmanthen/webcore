locals {
  name_prefix = "${var.project_name}-${var.environment}"

  # Shared secret keys pulled from the JSON secret via ECS valueFrom syntax.
  common_secrets = [
    { name = "DATABASE_URL", valueFrom = "${var.app_secret_arn}:DATABASE_URL::" },
    { name = "REDIS_URL", valueFrom = "${var.app_secret_arn}:REDIS_URL::" },
    { name = "AUTH_SECRET", valueFrom = "${var.app_secret_arn}:AUTH_SECRET::" },
    { name = "AUTH_GITHUB_ID", valueFrom = "${var.app_secret_arn}:AUTH_GITHUB_ID::" },
    { name = "AUTH_GITHUB_SECRET", valueFrom = "${var.app_secret_arn}:AUTH_GITHUB_SECRET::" },
    { name = "MINIO_ENDPOINT", valueFrom = "${var.app_secret_arn}:MINIO_ENDPOINT::" },
    { name = "MINIO_PORT", valueFrom = "${var.app_secret_arn}:MINIO_PORT::" },
    { name = "MINIO_USE_SSL", valueFrom = "${var.app_secret_arn}:MINIO_USE_SSL::" },
    { name = "MINIO_ACCESS_KEY", valueFrom = "${var.app_secret_arn}:MINIO_ACCESS_KEY::" },
    { name = "MINIO_SECRET_KEY", valueFrom = "${var.app_secret_arn}:MINIO_SECRET_KEY::" },
    { name = "MINIO_BUCKET", valueFrom = "${var.app_secret_arn}:MINIO_BUCKET::" },
    { name = "MINIO_PUBLIC_URL", valueFrom = "${var.app_secret_arn}:MINIO_PUBLIC_URL::" },
  ]

  worker_extra_secrets = [
    { name = "OPENAI_API_KEY", valueFrom = "${var.app_secret_arn}:OPENAI_API_KEY::" },
  ]
}

resource "aws_ecs_cluster" "main" {
  name = "${local.name_prefix}-cluster"

  setting {
    name  = "containerInsights"
    value = "enabled"
  }

  tags = {
    Name = "${local.name_prefix}-cluster"
  }
}

resource "aws_ecs_cluster_capacity_providers" "main" {
  cluster_name = aws_ecs_cluster.main.name

  capacity_providers = ["FARGATE", "FARGATE_SPOT"]

  default_capacity_provider_strategy {
    capacity_provider = "FARGATE"
    weight            = 1
    base              = 1
  }
}

resource "aws_cloudwatch_log_group" "web" {
  name              = "/ecs/${local.name_prefix}/web"
  retention_in_days = 14

  tags = {
    Service = "web"
  }
}

resource "aws_cloudwatch_log_group" "worker" {
  name              = "/ecs/${local.name_prefix}/worker"
  retention_in_days = 14

  tags = {
    Service = "worker"
  }
}

resource "aws_cloudwatch_log_group" "migrate" {
  name              = "/ecs/${local.name_prefix}/migrate"
  retention_in_days = 14

  tags = {
    Service = "migrate"
  }
}

data "aws_iam_policy_document" "ecs_task_assume" {
  statement {
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["ecs-tasks.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "ecs_execution" {
  name               = "${local.name_prefix}-ecs-execution"
  assume_role_policy = data.aws_iam_policy_document.ecs_task_assume.json
}

resource "aws_iam_role_policy_attachment" "ecs_execution" {
  role       = aws_iam_role.ecs_execution.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
}

data "aws_iam_policy_document" "ecs_execution_secrets" {
  statement {
    sid       = "ReadAppSecret"
    actions   = ["secretsmanager:GetSecretValue"]
    resources = [var.app_secret_arn]
  }
}

resource "aws_iam_role_policy" "ecs_execution_secrets" {
  name   = "${local.name_prefix}-ecs-execution-secrets"
  role   = aws_iam_role.ecs_execution.id
  policy = data.aws_iam_policy_document.ecs_execution_secrets.json
}

resource "aws_iam_role" "ecs_task" {
  name               = "${local.name_prefix}-ecs-task"
  assume_role_policy = data.aws_iam_policy_document.ecs_task_assume.json
}

data "aws_iam_policy_document" "ecs_task_app" {
  statement {
    sid = "ArtifactsBucket"
    actions = [
      "s3:GetObject",
      "s3:PutObject",
      "s3:DeleteObject",
      "s3:ListBucket",
      "s3:GetBucketLocation",
    ]
    resources = [
      var.artifacts_bucket_arn,
      "${var.artifacts_bucket_arn}/*",
    ]
  }
}

resource "aws_iam_role_policy" "ecs_task_app" {
  name   = "${local.name_prefix}-ecs-task-app"
  role   = aws_iam_role.ecs_task.id
  policy = data.aws_iam_policy_document.ecs_task_app.json
}

resource "aws_security_group" "web" {
  name        = "${local.name_prefix}-web-sg"
  description = "Next.js web tasks behind the ALB"
  vpc_id      = var.vpc_id

  ingress {
    description     = "ALB to Next.js"
    from_port       = 3000
    to_port         = 3000
    protocol        = "tcp"
    security_groups = [var.alb_security_group_id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${local.name_prefix}-web-sg"
  }
}

resource "aws_security_group" "worker" {
  name        = "${local.name_prefix}-worker-sg"
  description = "BullMQ worker tasks (egress to Redis/Postgres/S3/APIs)"
  vpc_id      = var.vpc_id

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${local.name_prefix}-worker-sg"
  }
}

resource "aws_ecs_task_definition" "web" {
  family                   = "${local.name_prefix}-web"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = tostring(var.web_cpu)
  memory                   = tostring(var.web_memory)
  execution_role_arn       = aws_iam_role.ecs_execution.arn
  task_role_arn            = aws_iam_role.ecs_task.arn

  container_definitions = jsonencode([
    {
      name      = "web"
      image     = var.web_image
      essential = true
      portMappings = [
        {
          containerPort = 3000
          hostPort      = 3000
          protocol      = "tcp"
        }
      ]
      environment = concat(
        [
          { name = "NODE_ENV", value = "production" },
          { name = "PORT", value = "3000" },
          { name = "HOSTNAME", value = "0.0.0.0" },
        ],
        var.auth_url != "" ? [{ name = "AUTH_URL", value = var.auth_url }] : [],
      )
      secrets = local.common_secrets
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.web.name
          awslogs-region        = var.aws_region
          awslogs-stream-prefix = "web"
        }
      }
      healthCheck = {
        command     = ["CMD-SHELL", "node -e \"fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))\""]
        interval    = 30
        timeout     = 5
        retries     = 3
        startPeriod = 60
      }
    }
  ])
}

resource "aws_ecs_task_definition" "worker" {
  family                   = "${local.name_prefix}-worker"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = tostring(var.worker_cpu)
  memory                   = tostring(var.worker_memory)
  execution_role_arn       = aws_iam_role.ecs_execution.arn
  task_role_arn            = aws_iam_role.ecs_task.arn

  container_definitions = jsonencode([
    {
      name      = "worker"
      image     = var.worker_image
      essential = true
      environment = [
        { name = "NODE_ENV", value = "production" },
        { name = "UX_EVALUATION_MODE", value = var.ux_evaluation_mode },
        { name = "STAGEHAND_ENV", value = var.stagehand_env },
        { name = "WORKER_CONCURRENCY", value = "1" },
      ]
      secrets = concat(local.common_secrets, local.worker_extra_secrets)
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.worker.name
          awslogs-region        = var.aws_region
          awslogs-stream-prefix = "worker"
        }
      }
    }
  ])
}

# One-shot Prisma migrate task — run via:
#   aws ecs run-task --cluster ... --task-definition ...-migrate --network-configuration ...
resource "aws_ecs_task_definition" "migrate" {
  family                   = "${local.name_prefix}-migrate"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = "256"
  memory                   = "512"
  execution_role_arn       = aws_iam_role.ecs_execution.arn
  task_role_arn            = aws_iam_role.ecs_task.arn

  container_definitions = jsonencode([
    {
      name      = "migrate"
      image     = var.worker_image
      essential = true
      command = [
        "sh",
        "-c",
        "cd /app && ./node_modules/.bin/prisma migrate deploy --schema=packages/database/prisma/schema.prisma",
      ]
      workingDirectory = "/app"
      environment = [
        { name = "NODE_ENV", value = "production" },
      ]
      secrets = [
        { name = "DATABASE_URL", valueFrom = "${var.app_secret_arn}:DATABASE_URL::" },
      ]
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.migrate.name
          awslogs-region        = var.aws_region
          awslogs-stream-prefix = "migrate"
        }
      }
    }
  ])
}

resource "aws_ecs_service" "web" {
  name            = "${local.name_prefix}-web"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.web.arn
  desired_count   = var.web_desired_count
  launch_type     = "FARGATE"

  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [aws_security_group.web.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = var.web_target_group_arn
    container_name   = "web"
    container_port   = 3000
  }

  depends_on = [aws_iam_role_policy.ecs_execution_secrets]

  lifecycle {
    # CI force-deploys new image tags without a Terraform apply.
    ignore_changes = [task_definition, desired_count]
  }
}

resource "aws_ecs_service" "worker" {
  name            = "${local.name_prefix}-worker"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.worker.arn
  desired_count   = var.worker_desired_count
  launch_type     = "FARGATE"

  network_configuration {
    subnets          = var.private_subnet_ids
    security_groups  = [aws_security_group.worker.id]
    assign_public_ip = false
  }

  depends_on = [aws_iam_role_policy.ecs_execution_secrets]

  lifecycle {
    ignore_changes = [task_definition, desired_count]
  }
}
