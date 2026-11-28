# Optional: point tenant domains at the ALB. Domains hosted outside Route 53
# (Cloudflare, registrar DNS) get a CNAME to the ALB DNS name instead.
resource "aws_route53_record" "tenant" {
  for_each = var.dns_records

  zone_id = each.value
  name    = each.key
  type    = "A"

  alias {
    name                   = aws_lb.this.dns_name
    zone_id                = aws_lb.this.zone_id
    evaluate_target_health = true
  }
}
