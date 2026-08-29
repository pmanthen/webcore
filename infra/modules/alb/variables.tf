variable "project_name" {
  type = string
}

variable "environment" {
  type = string
}

variable "vpc_id" {
  type = string
}

variable "public_subnet_ids" {
  type = list(string)
}

variable "acm_certificate_arn" {
  description = "Optional ACM certificate ARN for HTTPS. When empty, only HTTP :80 is created."
  type        = string
  default     = ""
}
