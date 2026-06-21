# Data Dictionary

## Table: `exceptions`
| Column Name | Type | Description |
| ----------- | ---- | ----------- |
| `id` | INTEGER | Primary Key. |
| `policy_name` | VARCHAR | The name of the enterprise policy being exempted. |
| `policy_category` | VARCHAR | Category of the policy (e.g., Security, IT, HR). |
| `requester` | VARCHAR | Email or name of the employee requesting the exception. |
| `department` | VARCHAR | Department of the requester. |
| `business_unit` | VARCHAR | Broader business unit. |
| `risk_owner` | VARCHAR | Executive owner of the risk. |
| `approver` | VARCHAR | Manager or Risk Officer who approved the waiver. |
| `exception_type` | VARCHAR | Nature of exception (e.g., MFA Bypass, Firewall Rule). |
| `justification` | TEXT | Encrypted at rest. Business reason for the waiver. |
| `risk_level` | VARCHAR | Calculated severity (LOW, MEDIUM, HIGH, CRITICAL). |
| `system_impacted` | VARCHAR | System or asset affected by the exception. |
| `request_date` | DATETIME | Timestamp of creation. |
| `approval_date` | DATETIME | Timestamp of approval. |
| `expiry_date` | DATETIME | The date the exception expires and requires renewal. |
| `status` | VARCHAR | Current status (Active, Expired, Revoked, Under Review). |
| `renewal_count` | INTEGER | Number of times the exception has been renewed. |
| `review_date` | DATETIME | Next scheduled review date. |
| `business_criticality` | VARCHAR | Criticality of the system impacted. |
| `compensating_controls` | TEXT | Description of controls mitigating the risk. |
| `audit_flag` | BOOLEAN | Indicates if this record requires an immediate audit. |
| `risk_score` | FLOAT | Calculated numerical risk score (0-100). |
| `ml_anomaly_prob` | FLOAT | Scikit-Learn Isolation Forest anomaly probability (0.0 - 1.0). |

## Table: `users`
| Column Name | Type | Description |
| ----------- | ---- | ----------- |
| `id` | INTEGER | Primary Key. |
| `email` | VARCHAR | Corporate email address (Unique). |
| `hashed_password` | VARCHAR | bcrypt-hashed password. |
| `role` | VARCHAR | RBAC role (Admin, Auditor, CISO, etc.). |
| `mfa_enabled` | BOOLEAN | Whether TOTP MFA is configured. |
| `failed_logins` | INTEGER | Counter for failed login attempts. |
| `locked_until` | DATETIME | Lockout timestamp if brute force detected. |

## Table: `audit_logs`
| Column Name | Type | Description |
| ----------- | ---- | ----------- |
| `id` | INTEGER | Primary Key. |
| `timestamp` | DATETIME | Time the event occurred. |
| `user_id` | INTEGER | Foreign Key to User. |
| `action` | VARCHAR | The action taken (e.g., LOGIN_FAILED, EXCEPTION_APPROVED). |
| `object_id` | VARCHAR | The ID of the affected object. |
| `ip_address` | VARCHAR | Source IP address. |
| `result` | VARCHAR | SUCCESS or FAILURE. |
