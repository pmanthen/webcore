locals {
  name_prefix = "${var.project_name}-${var.environment}"

  web_image    = "${module.ecr.web_repository_url}:${var.web_image_tag}"
  worker_image = "${module.ecr.worker_repository_url}:${var.worker_image_tag}"

  # Prefer HTTPS URL when a cert is attached; otherwise the ALB HTTP DNS name.
  auth_url = var.acm_certificate_arn != "" ? "https://${module.alb.alb_dns_name}" : "http://${module.alb.alb_dns_name}"
}

resource "random_password" "db" {
  length           = 32
  special          = true
  override_special = "!#$%&*()-_=+[]{}<>:?"
}

resource "random_password" "auth_secret" {
  length  = 48
  special = false
}

module "networking" {
  source = "./modules/networking"

  project_name       = var.project_name
  environment        = var.environment
  vpc_cidr           = var.vpc_cidr
  availability_zones = var.availability_zones
  enable_nat_gateway = var.enable_nat_gateway
}

module "ecr" {
  source = "./modules/ecr"

  project_name = var.project_name
  environment  = var.environment
}

module "data" {
  source = "./modules/data"

  project_name            = var.project_name
  environment             = var.environment
  vpc_id                  = module.networking.vpc_id
  vpc_cidr                = module.networking.vpc_cidr
  private_subnet_ids      = module.networking.private_subnet_ids
  private_route_table_ids = module.networking.private_route_table_ids
  db_instance_class       = var.db_instance_class
  db_allocated_storage    = var.db_allocated_storage
  db_password             = random_password.db.result
  redis_node_type         = var.redis_node_type
  artifacts_force_destroy = var.artifacts_force_destroy
}

# IAM user + access key so the existing MinIO JS client can talk to S3.
resource "aws_iam_user" "artifacts" {
  name = "${local.name_prefix}-artifacts"

  tags = {
    Name = "${local.name_prefix}-artifacts"
  }
}

resource "aws_iam_access_key" "artifacts" {
  user = aws_iam_user.artifacts.name
}

data "aws_iam_policy_document" "artifacts_user" {
  statement {
    sid = "ArtifactsBucketAccess"
    actions = [
      "s3:GetObject",
      "s3:PutObject",
      "s3:DeleteObject",
      "s3:ListBucket",
      "s3:GetBucketLocation",
      "s3:HeadBucket",
    ]
    resources = [
      module.data.artifacts_bucket_arn,
      "${module.data.artifacts_bucket_arn}/*",
    ]
  }
}

resource "aws_iam_user_policy" "artifacts" {
  name   = "${local.name_prefix}-artifacts"
  user   = aws_iam_user.artifacts.name
  policy = data.aws_iam_policy_document.artifacts_user.json
}

module "secrets" {
  source = "./modules/secrets"

  project_name       = var.project_name
  environment        = var.environment
  aws_region         = var.aws_region
  database_url       = module.data.database_url
  redis_url          = module.data.redis_url
  auth_secret        = random_password.auth_secret.result
  minio_access_key   = aws_iam_access_key.artifacts.id
  minio_secret_key   = aws_iam_access_key.artifacts.secret
  artifacts_bucket   = module.data.artifacts_bucket_name
  auth_github_id     = var.auth_github_id
  auth_github_secret = var.auth_github_secret
  openai_api_key     = var.openai_api_key
}

module "alb" {
  source = "./modules/alb"

  project_name        = var.project_name
  environment         = var.environment
  vpc_id              = module.networking.vpc_id
  public_subnet_ids   = module.networking.public_subnet_ids
  acm_certificate_arn = var.acm_certificate_arn
}

module "ecs" {
  source = "./modules/ecs"

  project_name          = var.project_name
  environment           = var.environment
  aws_region            = var.aws_region
  vpc_id                = module.networking.vpc_id
  private_subnet_ids    = module.networking.private_subnet_ids
  web_image             = local.web_image
  worker_image          = local.worker_image
  web_desired_count     = var.web_desired_count
  worker_desired_count  = var.worker_desired_count
  app_secret_arn        = module.secrets.secret_arn
  artifacts_bucket_arn  = module.data.artifacts_bucket_arn
  artifacts_bucket_name = module.data.artifacts_bucket_name
  web_target_group_arn  = module.alb.web_target_group_arn
  alb_security_group_id = module.alb.alb_security_group_id
  ux_evaluation_mode    = var.ux_evaluation_mode
  stagehand_env         = var.stagehand_env
  auth_url              = local.auth_url
}
