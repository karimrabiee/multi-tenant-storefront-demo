resource "aws_lb" "this" {
  name               = "${var.name}-alb"
  load_balancer_type = "application"
  subnets            = var.public_subnet_ids
  security_groups    = [aws_security_group.alb.id]

  drop_invalid_header_fields = true
}

# One target group is enough while every storefront runs the same application.
# Split it per tenant only when a tenant needs its own deployment.
resource "aws_lb_target_group" "storefront" {
  name_prefix = "sf-"
  vpc_id      = var.vpc_id
  protocol    = "HTTP"
  port        = var.app_port

  health_check {
    path                = var.health_check_path
    matcher             = "200-399"
    interval            = 30
    timeout             = 5
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_lb_target_group_attachment" "instances" {
  for_each = toset(var.instance_ids)

  target_group_arn = aws_lb_target_group.storefront.arn
  target_id        = each.value
  port             = var.app_port
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.this.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type = "redirect"

    redirect {
      port        = "443"
      protocol    = "HTTPS"
      status_code = "HTTP_301"
    }
  }
}

resource "aws_lb_listener" "https" {
  load_balancer_arn = aws_lb.this.arn
  port              = 443
  protocol          = "HTTPS"
  ssl_policy        = "ELBSecurityPolicy-TLS13-1-2-2021-06"
  certificate_arn   = var.certificate_arn

  # Hostnames that match no tenant rule are refused instead of served.
  default_action {
    type = "fixed-response"

    fixed_response {
      content_type = "text/plain"
      message_body = "No storefront is configured for this domain."
      status_code  = "404"
    }
  }
}

resource "aws_lb_listener_certificate" "additional" {
  for_each = toset(var.additional_certificate_arns)

  listener_arn    = aws_lb_listener.https.arn
  certificate_arn = each.value
}

# Host-based routing: one rule per tenant, matching on the Host header.
resource "aws_lb_listener_rule" "tenant" {
  for_each = var.tenants

  listener_arn = aws_lb_listener.https.arn
  priority     = each.value.priority

  condition {
    host_header {
      values = each.value.domains
    }
  }

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.storefront.arn
  }

  tags = {
    Tenant = each.key
  }
}
