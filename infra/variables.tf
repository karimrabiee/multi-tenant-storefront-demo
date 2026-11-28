variable "region" {
  description = "AWS region to deploy into."
  type        = string
}

variable "name" {
  description = "Name prefix for all resources."
  type        = string
  default     = "storefront"
}

variable "vpc_id" {
  description = "VPC that hosts the load balancer and the app instances."
  type        = string
}

variable "public_subnet_ids" {
  description = "At least two public subnets in different Availability Zones (ALB requirement)."
  type        = list(string)

  validation {
    condition     = length(var.public_subnet_ids) >= 2
    error_message = "An Application Load Balancer needs subnets in at least two Availability Zones."
  }
}

variable "instance_ids" {
  description = "EC2 instances that serve the storefront. Leave empty to create the ALB first."
  type        = list(string)
  default     = []
}

variable "app_port" {
  description = "Port the web server listens on inside the instances."
  type        = number
  default     = 80
}

variable "health_check_path" {
  description = "HTTP path the ALB requests to decide whether an instance is healthy."
  type        = string
  default     = "/"
}

variable "certificate_arn" {
  description = "ACM certificate (same region as the ALB) for the default HTTPS listener."
  type        = string
}

variable "additional_certificate_arns" {
  description = "Extra ACM certificates, e.g. one per customer-owned domain. The ALB picks the right one via SNI."
  type        = list(string)
  default     = []
}

variable "tenants" {
  description = <<-EOT
    Storefronts served by this ALB. `priority` must be unique per tenant and is kept
    stable so adding a store never reshuffles existing rules. Keep each tenant to five
    domains or fewer (ALB limit on host-header values per rule).
  EOT
  type = map(object({
    priority = number
    domains  = list(string)
  }))

  validation {
    condition     = length(distinct([for t in values(var.tenants) : t.priority])) == length(var.tenants)
    error_message = "Each tenant needs a unique listener rule priority."
  }

  validation {
    condition     = alltrue([for t in values(var.tenants) : length(t.domains) >= 1 && length(t.domains) <= 5])
    error_message = "Each tenant needs between 1 and 5 domains."
  }
}

variable "dns_records" {
  description = "Optional Route 53 alias records to create: domain name => hosted zone id."
  type        = map(string)
  default     = {}
}
