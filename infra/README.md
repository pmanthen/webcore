# Terraform — AWS deployment (Phase 2)

Provisions a deployable staging/production footprint for the Autonomous UX
Evaluation platform: VPC, ECR, RDS Postgres, ElastiCache Redis, S3 artifacts,
Secrets Manager, ALB, and ECS/Fargate services for `apps/web` and `apps/worker`.

## Layout

```
infra/
├── versions.tf / providers.tf / variables.tf / main.tf / outputs.tf
├── terraform.tfvars.example
└── modules/
    ├── networking/   # VPC, public/private subnets, IGW, single NAT (optional)
    ├── ecr/          # web + worker repositories + lifecycle policies
    ├── data/         # RDS Postgres, ElastiCache Redis, S3 artifacts, S3 gateway endpoint
    ├── secrets/      # Secrets Manager JSON for runtime env
    ├── alb/          # Internet-facing ALB + target group (+ optional HTTPS)
    └── ecs/          # Cluster, IAM, task defs, services, migrate task
```

## Prerequisites

- Terraform `>= 1.5`
- AWS credentials that can manage VPC, ECS, ECR, RDS, ElastiCache, S3, IAM,
  Secrets Manager, ELB, and CloudWatch Logs
- Docker (to build/push images) or GitHub Actions `Deploy images` workflow
- Optional: remote state backend (S3 + DynamoDB) — commented in `versions.tf`

## Usage

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars
# edit terraform.tfvars — set enable_nat_gateway=true for private Fargate egress
terraform init
terraform plan
terraform apply
```

Defaults keep `web_desired_count` / `worker_desired_count` at **0** so the first
apply creates the data plane without failing on missing container images.

### Deploy application images

```bash
# After terraform apply — capture ECR URLs from outputs
aws ecr get-login-password --region us-east-1 \
  | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com

docker build -f apps/web/Dockerfile -t "$(terraform -chdir=infra output -raw ecr_web_repository_url):latest" .
docker push "$(terraform -chdir=infra output -raw ecr_web_repository_url):latest"

docker build -f apps/worker/Dockerfile -t "$(terraform -chdir=infra output -raw ecr_worker_repository_url):latest" .
docker push "$(terraform -chdir=infra output -raw ecr_worker_repository_url):latest"
```

Or push via GitHub Actions (`.github/workflows/deploy-images.yml`) using an OIDC
role / access keys stored as repository secrets.

### Run database migrations

```bash
CLUSTER=$(terraform -chdir=infra output -raw ecs_cluster_name)
FAMILY=$(terraform -chdir=infra output -raw migrate_task_definition_family)
SUBNETS=$(terraform -chdir=infra output -json migrate_network_config | jq -r '.subnets | join(",")')
SGS=$(terraform -chdir=infra output -json migrate_network_config | jq -r '.security_groups | join(",")')

aws ecs run-task \
  --cluster "$CLUSTER" \
  --task-definition "$FAMILY" \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[$SUBNETS],securityGroups=[$SGS],assignPublicIp=DISABLED}"
```

### Scale services up

Set in `terraform.tfvars`:

```hcl
web_desired_count    = 1
worker_desired_count = 1
```

Then `terraform apply`, **or** update the ECS service desired count in the console /
CLI (Terraform ignores subsequent desired_count drift so CI can manage rollouts).

Open the ALB DNS from `terraform output web_url`.

## What each module owns

| Module | Resources |
|--------|-----------|
| networking | VPC, subnets, IGW, route tables, **single** NAT (when enabled) |
| ecr | `…-web` and `…-worker` repositories |
| data | RDS Postgres 16, ElastiCache Redis 7, private S3 artifacts bucket, S3 gateway endpoint |
| secrets | Secrets Manager secret with `DATABASE_URL`, `REDIS_URL`, Auth, MinIO/S3 keys, optional LLM keys |
| alb | ALB, HTTP(:80) listener, optional HTTPS, target group on `:3000` |
| ecs | Cluster, execution/task roles, web + worker services, one-shot migrate task |

## Cost notes

- NAT gateway dominates staging cost when `enable_nat_gateway = true` (required for
  private Fargate to pull ECR images and call external APIs).
- Defaults use `db.t4g.micro` and `cache.t4g.micro`.
- Keep desired counts at 0 until images exist.

## Follow-ons

1. Wire a custom domain + ACM certificate (`acm_certificate_arn`)
2. Remote Terraform state (uncomment the S3 backend)
3. Fill GitHub OAuth + OpenAI / Browserbase secrets in Secrets Manager
4. Promote `ux_evaluation_mode = "live"` once Browserbase credentials are set
