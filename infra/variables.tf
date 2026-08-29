variable "aws_region" {
  description = "AWS region for all resources"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Short project name used for resource naming"
  type        = string
  default     = "ux-eval"
}

variable "environment" {
  description = "Deployment environment (e.g. staging, production)"
  type        = string
  default     = "staging"
}

variable "vpc_cidr" {
  description = "CIDR block for the application VPC"
  type        = string
  default     = "10.20.0.0/16"
}

variable "availability_zones" {
  description = "AZs used for public/private subnet pairs"
  type        = list(string)
  default     = ["us-east-1a", "us-east-1b"]
}

variable "enable_nat_gateway" {
  description = "Provision a single NAT gateway so private Fargate tasks can pull ECR images and reach external APIs"
  type        = bool
  default     = true
}

variable "web_desired_count" {
  description = "Desired Fargate tasks for the Next.js web service (0 until an image is pushed)"
  type        = number
  default     = 0
}

variable "worker_desired_count" {
  description = "Desired Fargate tasks for the BullMQ worker service (0 until an image is pushed)"
  type        = number
  default     = 0
}

variable "web_image_tag" {
  description = "Tag to deploy for the web ECR image"
  type        = string
  default     = "latest"
}

variable "worker_image_tag" {
  description = "Tag to deploy for the worker ECR image"
  type        = string
  default     = "latest"
}

variable "db_instance_class" {
  type    = string
  default = "db.t4g.micro"
}

variable "db_allocated_storage" {
  type    = number
  default = 20
}

variable "redis_node_type" {
  type    = string
  default = "cache.t4g.micro"
}

variable "acm_certificate_arn" {
  description = "Optional ACM certificate ARN. Empty = HTTP only on the ALB."
  type        = string
  default     = ""
}

variable "auth_github_id" {
  description = "GitHub OAuth app client id (stored in Secrets Manager)"
  type        = string
  default     = ""
  sensitive   = true
}

variable "auth_github_secret" {
  description = "GitHub OAuth app client secret (stored in Secrets Manager)"
  type        = string
  default     = ""
  sensitive   = true
}

variable "openai_api_key" {
  description = "Optional OpenAI API key for live Stagehand audits"
  type        = string
  default     = ""
  sensitive   = true
}

variable "ux_evaluation_mode" {
  description = "Worker mode: mock (safe default) or live"
  type        = string
  default     = "mock"
}

variable "stagehand_env" {
  description = "LOCAL or BROWSERBASE — prefer BROWSERBASE on Fargate"
  type        = string
  default     = "BROWSERBASE"
}

variable "artifacts_force_destroy" {
  description = "Allow destroying a non-empty artifacts bucket (non-prod)"
  type        = bool
  default     = true
}
