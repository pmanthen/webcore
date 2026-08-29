output "vpc_id" {
  description = "ID of the application VPC"
  value       = module.networking.vpc_id
}

output "public_subnet_ids" {
  description = "Public subnet IDs (ALB / ingress)"
  value       = module.networking.public_subnet_ids
}

output "private_subnet_ids" {
  description = "Private subnet IDs (ECS Fargate tasks)"
  value       = module.networking.private_subnet_ids
}

output "ecs_cluster_name" {
  description = "Name of the ECS cluster hosting web and worker services"
  value       = module.ecs.cluster_name
}

output "ecs_cluster_arn" {
  description = "ARN of the ECS cluster"
  value       = module.ecs.cluster_arn
}

output "web_service_name" {
  description = "ECS service name for the Next.js web app"
  value       = module.ecs.web_service_name
}

output "worker_service_name" {
  description = "ECS service name for the AI worker"
  value       = module.ecs.worker_service_name
}

output "alb_dns_name" {
  description = "Public DNS name of the Application Load Balancer"
  value       = module.alb.alb_dns_name
}

output "web_url" {
  description = "Canonical URL for the web app (AUTH_URL)"
  value       = local.auth_url
}

output "ecr_web_repository_url" {
  description = "ECR repository URL for apps/web"
  value       = module.ecr.web_repository_url
}

output "ecr_worker_repository_url" {
  description = "ECR repository URL for apps/worker"
  value       = module.ecr.worker_repository_url
}

output "artifacts_bucket_name" {
  description = "S3 bucket for UX audit screenshots"
  value       = module.data.artifacts_bucket_name
}

output "app_secret_arn" {
  description = "Secrets Manager ARN for runtime configuration"
  value       = module.secrets.secret_arn
}

output "db_endpoint" {
  description = "RDS Postgres hostname"
  value       = module.data.db_endpoint
}

output "redis_endpoint" {
  description = "ElastiCache Redis hostname"
  value       = module.data.redis_endpoint
}

output "migrate_task_definition_family" {
  description = "Run `aws ecs run-task` with this family to apply Prisma migrations"
  value       = module.ecs.migrate_task_definition_family
}

output "migrate_network_config" {
  description = "Helper values for a one-shot migrate run-task"
  value = {
    subnets         = module.networking.private_subnet_ids
    security_groups = [module.ecs.worker_security_group_id]
  }
}
