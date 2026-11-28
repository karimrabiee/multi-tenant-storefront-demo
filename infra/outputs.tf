output "alb_dns_name" {
  description = "Point CNAME records for domains outside Route 53 at this name."
  value       = aws_lb.this.dns_name
}

output "alb_zone_id" {
  description = "Hosted zone id of the ALB, used for Route 53 alias records."
  value       = aws_lb.this.zone_id
}

output "target_group_arn" {
  value = aws_lb_target_group.storefront.arn
}

output "app_security_group_id" {
  description = "Attach this to the EC2 instances."
  value       = aws_security_group.app.id
}
