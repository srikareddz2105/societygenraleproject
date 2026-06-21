# API Documentation

The backend utilizes FastAPI, which provides auto-generated OpenAPI documentation. 
When the backend is running, you can access the interactive Swagger UI at:
`http://localhost:8000/docs`

## Core Endpoints

### Authentication
- `POST /api/auth/login`
  - Accepts standard OAuth2 `username` and `password`. Returns a JWT `access_token`.
- `POST /api/auth/mfa/verify`
  - Validates a 6-digit TOTP code.

### Exceptions Lifecycle
- `GET /api/exceptions`
  - Returns a list of all exceptions the user has RBAC permissions to view.
- `GET /api/exceptions/{id}`
  - Retrieves detailed data for a specific exception.
- `POST /api/exceptions`
  - Creates a new exception request.
- `POST /api/exceptions/{id}/approve`
  - Approves a pending exception. Writes to the audit log.
- `POST /api/exceptions/{id}/revoke`
  - Revokes an active exception. Writes to the audit log.

### AI & Intelligence
- `POST /api/exceptions/{id}/ai-explain`
  - Invokes the AI Governance Copilot to generate a natural language risk narrative, business impact, and compliance impact analysis for the exception.
- `GET /api/exceptions/{id}/justification-score`
  - Returns a Smart Justification Score (Poor/Acceptable/Strong).

### Analytics & Reporting
- `GET /api/analytics/dashboard`
  - Returns aggregated KPIs (Total Exceptions, High Risk, Compliance Score, Active Anomalies).
- `GET /api/analytics/financial-exposure`
  - Returns Value at Risk (VaR) and Compliance Penalty estimates for the Boardroom dashboard.
- `GET /api/analytics/root-cause`
  - Returns the distribution of root causes for current active exceptions.
- `GET /api/analytics/remediation-roadmap`
  - Returns a prioritized list of actions to reduce enterprise risk exposure.
- `POST /api/analytics/control-simulator`
  - Simulates the ROI of applying a specific compensating control.
- `POST /api/analytics/intelligence-lab`
  - Accepts a multipart/form-data CSV file upload. Parses the dataset, executes ML anomaly algorithms, and calculates real-time Executive Risk Summaries, Exception Debt, and Audit Readiness based on the custom data.

### Security
- `GET /api/security/audit-logs`
  - Returns the latest immutable audit logs for the Security Command Center.
