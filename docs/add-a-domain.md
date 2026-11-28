# Add a custom domain

1. Add the fully qualified hostname to exactly one tenant's `domains` array in `src/tenants/`. Keep entries lowercase, exact, and unique. Do not use wildcard domains or a default tenant.
2. Request an AWS Certificate Manager certificate for the customer-owned hostname in the same AWS region as the Application Load Balancer. Complete ACM DNS validation by publishing the validation CNAME record in the customer's DNS zone. Wait until ACM marks the certificate issued.
3. Add the issued certificate ARN to the ALB listener certificates (`aws_lb_listener_certificate`) so the ALB can select the matching certificate with SNI.
4. Add the hostname to the appropriate `tenants` map entry in `infra/terraform.tfvars`. Keep priorities unique and stable; each rule accepts no more than five host values.
5. Point the hostname to the ALB: use a Route 53 alias record when the zone is in Route 53, or a DNS CNAME to the ALB DNS name with an external DNS provider. Follow the provider's apex-record restrictions.
6. Confirm DNS resolution, TLS certificate selection, and exact tenant resolution. Build and test the static site first. Review `terraform plan` before any independently authorized infrastructure change; this repository task never runs `apply`.

The demo does not create the VPC, instances, ACM certificates, or SSM configuration. One certificate per customer-owned domain is the documented default; SAN certificates are a separate operational choice.
