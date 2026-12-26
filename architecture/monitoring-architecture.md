
# AWS Word Search Game – Monitoring Architecture

This diagram illustrates the EC2 infrastructure monitoring setup.

```mermaid
flowchart TD
    A[AWS EC2 Instance] --> B[Node Exporter]
    B -->|System Metrics| C[Prometheus]
    C -->|PromQL Queries| D[Grafana]
    D --> E[Monitoring Dashboards]
    D --> F[Alert Rules]
    F --> G[Email Notifications]

    E --> H[CPU Utilization]
    E --> I[Memory Utilization]
    E --> J[Disk Utilization]
    E --> K[Network Metrics]
```

## Monitoring Components

### Node Exporter
Collects infrastructure metrics from the EC2 instance, including CPU, memory, disk and network statistics.

### Prometheus
Scrapes and stores time-series metrics collected by Node Exporter.

### Grafana
Uses Prometheus as a data source to visualize infrastructure metrics and configure alert rules.

### Email Notifications
Grafana SMTP is configured for email notifications. Threshold-based alert delivery is subject to end-to-end verification.

## Alert Thresholds

| Metric | Configured Threshold |
|---|---:|
| CPU Utilization | 70% |
| Memory Utilization | 80% |
