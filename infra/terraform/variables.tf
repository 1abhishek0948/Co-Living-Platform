variable "aws_region" {
  description = "AWS region for the platform."
  type        = string
  default     = "ap-south-1"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "staging"
}

variable "asset_bucket_name" {
  description = "Globally unique S3 bucket for listing media."
  type        = string
  default     = "replace-me-coliving-assets"
}
