output "ecs_cluster_name" {
  value = aws_ecs_cluster.main.name
}

output "api_ecr_repository_url" {
  value = aws_ecr_repository.api.repository_url
}

output "web_ecr_repository_url" {
  value = aws_ecr_repository.web.repository_url
}

output "asset_bucket_name" {
  value = aws_s3_bucket.assets.bucket
}
