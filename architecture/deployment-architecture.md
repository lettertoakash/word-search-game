
# AWS Word Search Game – Deployment Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions CI/CD]
    C --> D[Validate Application Files]
    D --> E[Package Application ZIP]
    E --> F[Amazon S3]
    F --> G[AWS Systems Manager]
    G --> H[Amazon EC2]
    H --> I[Download and Extract Release]
    I --> J[NGINX Web Server]
    J --> K[Word Search Game]
    H --> L[Deployment Health Check]
    L --> M{Deployment Successful?}
    M -->|Yes| N[Release Completed]
    M -->|No| O[Rollback Previous Release]
```
