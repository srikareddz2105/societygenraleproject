# Architecture Document

## System Architecture Overview

SentinelGRC AI uses a modern, decoupled architecture designed for scale, security, and high performance.

```mermaid
graph TD
    Client[React + TypeScript SPA] -->|HTTPS / JWT| API[FastAPI Backend]
    API -->|Read/Write| DB[(PostgreSQL / SQLite)]
    API --> ML[Risk & Anomaly Engine]
    API --> Audit[Immutable Audit Logger]
    API --> Reports[PDF/Excel Reporting Engine]
```

### 1. Frontend (Presentation Layer)
- **Framework**: React 18 with TypeScript.
- **Styling**: Tailwind CSS and Shadcn UI.
- **Visualizations**: Recharts (Dashboards) and react-force-graph-2d (Threat Topology).
- **Routing**: React Router.
- **State Management**: React Context (DemoMode).

### 2. Backend (Application Layer)
- **Framework**: FastAPI (Python 3.10+).
- **Authentication**: OAuth2 with JWT tokens and simulated MFA.
- **ORM**: SQLAlchemy.
- **Migrations**: Alembic.
- **API Documentation**: Auto-generated Swagger UI (/docs) and ReDoc (/redoc).

### 3. Machine Learning & Analytics (Intelligence Layer)
- **Library**: Scikit-Learn.
- **Anomaly Detection**: `IsolationForest` model trains on `duration_days`, `renewal_count`, and `criticality` to flag outlier exceptions.
- **Governance Copilot**: Generates AI insights, risk narratives, and justification quality scores on the fly based on exception properties.
- **Data Ingestion Engine**: The Governance Intelligence Lab features a dedicated pipeline that accepts raw CSV datasets, parses them, applies real-time synthetic ML scoring, and automatically generates Threat Topologies and Financial Exposure summaries.

### 4. Database (Data Layer)
- **Development**: SQLite (`sentinelgrc.db`).
- **Production Target**: Neon PostgreSQL (Free Tier).

## Security Architecture

- **Zero Trust Model**: Every API request is authenticated via JWT. The user's role and identity are verified at every layer.
- **Encryption in Transit**: Standard HTTPS/TLS enforcement.
- **Encryption at Rest**: Sensitive fields (like justifications) are mapped for AES-256 encryption.
- **Audit Logging**: Immutable, append-only logs for all sensitive actions (Login, Approve, Revoke).
- **Rate Limiting & Lockouts**: Account locking after 5 failed login attempts to prevent brute force attacks.
