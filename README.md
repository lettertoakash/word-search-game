# 🚀 AWS Word Search Game – DevOps Project

[![Deploy Word Search Game](https://github.com/lettertoakash/word-search-game/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/lettertoakash/word-search-game/actions/workflows/deploy.yml)

## 📌 Project Overview

This project demonstrates the deployment of a family-friendly Word Search Game on AWS EC2 using Infrastructure as Code (Terraform) and an automated CI/CD pipeline with GitHub Actions.

The objective is to implement practical DevOps practices, including cloud infrastructure provisioning, automated application deployment, release management, and infrastructure monitoring.

## 🏗️ Architecture
### Architecture Diagrams

1. [View Application Deployment Architecture](architecture/deployment-architecture.md)

2. [View Infrastructure Monitoring Architecture](architecture/monitoring-architecture.md)

### Application and Deployment Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions CI/CD
    |
    v
Application Packaging
    |
    v
Amazon S3
    |
    v
AWS Systems Manager (SSM)
    |
    v
Amazon EC2
    |
    v
NGINX Web Server
    |
    v
Word Search Game
```

### Monitoring Architecture

```text
Amazon EC2
    |
    v
Node Exporter
    |
    v
Prometheus
    |
    v
Grafana Dashboard
    |
    v
CPU and Memory Monitoring
    |
    v
Email Alerting
```

*Note: The monitoring stack was configured directly on the EC2 instance. Its installation and configuration files are not yet maintained in this repository.*

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Cloud Platform | AWS |
| Compute | Amazon EC2 |
| Networking | VPC, Subnet, Internet Gateway |
| Infrastructure as Code | Terraform |
| CI/CD | GitHub Actions |
| Deployment | AWS Systems Manager |
| Artifact Storage | Amazon S3 |
| Web Server | NGINX |
| Application | HTML, CSS, JavaScript |
| Monitoring | Node Exporter, Prometheus, Grafana |
| Alerting | Grafana Email Notifications |

## 📂 Repository Structure

```text
word-search-game/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── audio/
│   └── relaxing-piano.mp3
│
├── terraform/
│   ├── main.tf
│   ├── provider.tf
│   ├── ec2.tf
│   ├── networking.tf
│   ├── security_groups.tf
│   ├── iam.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── .terraform.lock.hcl
│
├── index.html
├── script.js
├── style.css
├── .gitignore
└── README.md
```

## ☁️ AWS Infrastructure Provisioning

Terraform is used to provision the AWS infrastructure.

The current Terraform configuration includes:

- VPC creation.
- Public subnet creation.
- Internet Gateway.
- Public route table and internet route.
- EC2 instance provisioning.
- Security group configuration.
- IAM role and instance profile for EC2.
- AWS Systems Manager permissions.

The EC2 instance is configured to use the AWS Systems Manager Agent.

## 🔄 CI/CD Pipeline – GitHub Actions

The project uses GitHub Actions to automate application deployment.

### Deployment Workflow

1. Developer pushes application changes to the main branch.
2. GitHub Actions workflow is triggered.
3. Application files are validated.
4. AWS credentials are configured.
5. Application files are packaged into a ZIP archive.
6. Versioned release package is uploaded to Amazon S3.
7. AWS Systems Manager sends a deployment command to EC2.
8. EC2 downloads the release package from S3.
9. Application files are extracted into a versioned release directory.
10. NGINX is configured to serve the new release
