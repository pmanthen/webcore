locals {
  name_prefix = "${var.project_name}-${var.environment}"

  # MinIO JS client talks to the regional S3 endpoint over TLS.
  minio_endpoint = var.aws_region == "us-east-1" ? "s3.amazonaws.com" : "s3.${var.aws_region}.amazonaws.com"

  secret_payload = {
    DATABASE_URL       = var.database_url
    REDIS_URL          = var.redis_url
    AUTH_SECRET        = var.auth_secret
    AUTH_GITHUB_ID     = var.auth_github_id
    AUTH_GITHUB_SECRET = var.auth_github_secret
    OPENAI_API_KEY     = var.openai_api_key
    MINIO_ENDPOINT     = local.minio_endpoint
    MINIO_PORT         = "443"
    MINIO_USE_SSL      = "true"
    MINIO_ACCESS_KEY   = var.minio_access_key
    MINIO_SECRET_KEY   = var.minio_secret_key
    MINIO_BUCKET       = var.artifacts_bucket
    MINIO_PUBLIC_URL   = "https://${local.minio_endpoint}"
  }
}

resource "aws_secretsmanager_secret" "app" {
  name                    = "${local.name_prefix}/app"
  description             = "Runtime secrets for ${local.name_prefix} web and worker tasks"
  recovery_window_in_days = var.environment == "production" ? 30 : 0

  tags = {
    Name = "${local.name_prefix}-app-secrets"
  }
}

resource "aws_secretsmanager_secret_version" "app" {
  secret_id     = aws_secretsmanager_secret.app.id
  secret_string = jsonencode(local.secret_payload)
}
