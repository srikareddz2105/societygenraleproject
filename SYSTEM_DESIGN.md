# System Design

## Core Components

1. **Risk Engine Formula**
   - **Policy Criticality (20%)**: Severity of the bypassed policy.
   - **Duration Factor (15%)**: Exponential risk penalty for long-lived exceptions.
   - **Renewal Factor (15%)**: Penalty for exceptions renewed instead of resolved.
   - **Business Impact (20%)**: Sensitivity of the underlying system/data.
   - **Compliance Impact (20%)**: Regulatory exposure.
   - **Exception Frequency (10%)**: Penalty for users/departments with high waiver volume.

2. **Machine Learning Module**
   - `Isolation Forest`: Detects systemic anomalies (e.g., active status on expired waivers, stalled reviews).
   - `Random Forest Classifier`: Predicts risk category based on historical governance decisions.

3. **AI Governance Copilot**
   - Utilizes LLMs to translate raw data points into actionable insights for the Board.
   - Generates 'Risk Narrative', 'Business Impact', and 'Recommended Actions'.

## Entity Relationship Diagram
```mermaid
erDiagram
    DEPARTMENT ||--o{ USER : contains
    DEPARTMENT ||--o{ EXCEPTION_REQUEST : "has"
    USER ||--o{ EXCEPTION_REQUEST : requests
    USER ||--o{ EXCEPTION_REQUEST : approves
    POLICY ||--o{ EXCEPTION_REQUEST : applies_to
    USER ||--o{ AUDIT_LOG : generates
```
