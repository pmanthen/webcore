variable "project_name" {
  type = string
}

variable "environment" {
  type = string
}

variable "vpc_id" {
  type = string
}

variable "private_subnet_ids" {
  type = list(string)
}

variable "web_image" {
  description = "Container image for the Next.js web service (ECR URL + tag)"
  type        = string
}

variable "worker_image" {
  description = "Container image for the BullMQ worker service (ECR URL + tag)"
  type        = string
}

variable "web_desired_count" {
  type    = number
  default = 0
}

variable "worker_desired_count" {
  type    = number
  default = 0
}

variable "web_cpu" {
  type    = number
  default = 512
}

variable "web_memory" {
  type    = number
  default = 1024
}

variable "worker_cpu" {
  type    = number
  default = 1024
}

variable "worker_memory" {
  type    = number
  default = 2048
}

variable "app_secret_arn" {
  description = "Secrets Manager ARN holding JSON keys for runtime env"
  type        = string
}

variable "artifacts_bucket_arn" {
  type = string
}

variable "artifacts_bucket_name" {
  type = string
}

variable "web_target_group_arn" {
  description = "ALB target group ARN for the web service"
  type        = string
}

variable "alb_security_group_id" {
  type = string
}

variable "aws_region" {
  type = string
}

variable "ux_evaluation_mode" {
  type    = string
  default = "mock"
}

variable "stagehand_env" {
  type    = string
  default = "BROWSERBASE"
}

variable "auth_url" {
  description = "Public AUTH_URL / canonical site URL (usually the ALB DNS or custom domain)"
  type        = string
  default     = ""
}
