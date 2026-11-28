terraform {
  required_version = ">= 1.10.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # Remote state: create the bucket first, then uncomment and run `terraform init`.
  # Locking: `use_lockfile` needs Terraform 1.10+; older versions need a DynamoDB table.
  #
  # backend "s3" {
  #   bucket       = "your-org-terraform-state"
  #   key          = "storefront/alb.tfstate"
  #   region       = "eu-central-1"
  #   encrypt      = true
  #   use_lockfile = true
  # }
}

provider "aws" {
  region = var.region

  default_tags {
    tags = {
      Project   = var.name
      ManagedBy = "terraform"
    }
  }
}
