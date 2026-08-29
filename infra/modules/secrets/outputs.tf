output "secret_arn" {
  value = aws_secretsmanager_secret.app.arn
}

output "secret_name" {
  value = aws_secretsmanager_secret.app.name
}

output "secret_id" {
  value = aws_secretsmanager_secret.app.id
}

output "minio_endpoint" {
  value = local.minio_endpoint
}
