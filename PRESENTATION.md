# SentinelGRC AI
## Intelligent Exception & Policy Waiver Governance Platform

---

### The Problem
Large financial institutions struggle with **Exception Debt**—the accumulated risk caused by forgotten, expired, and overlapping policy waivers (e.g., Firewall exceptions, MFA bypasses, Local Admin rights). 

Traditional GRC platforms are just static dashboards. They fail to actively identify when isolated exceptions combine to create critical attack paths.

---

### The Solution: SentinelGRC AI
We built a production-style, banking-grade Governance Risk and Compliance (GRC) platform focused entirely on Policy Exception Management.

It doesn't just store exceptions; it actively analyzes them using Machine Learning and AI to proactively manage risk.

---

### Winning Differentiators & Innovation Features

#### 1. Exception Debt Engine
A completely new enterprise metric that calculates the accumulated risk caused by poor exception hygiene. 

#### 2. Attack Path Simulation (Threat Topology)
Visualizes relationships between exceptions, systems, and departments. Identifies "Critical Attack Paths" where multiple exceptions overlap (e.g., Firewall Bypass + Admin Access = Critical Risk).

#### 3. AI Governance Copilot
An integrated AI assistant that reads exception requests and instantly generates:
- Risk Narratives
- Business & Compliance Impact
- Recommended Actions

#### 4. Smart Justification Analyzer
Automatically evaluates the quality of exception justifications. Flags "Poor" justifications ("Urgent business need") vs "Strong" justifications ("Required for vendor migration ending June 15").

#### 5. Insider Risk Indicator
Proactively flags users accumulating dangerous combinations of privileges across multiple, seemingly unrelated exceptions.

#### 6. Boardroom Mode (Executive Risk Command Center)
A specialized dashboard optimized for CISOs and Board Members, abstracting technical details into Value at Risk (VaR), Compliance Penalty Exposure, and Governance Maturity metrics.

#### 7. Auditor & Compliance Workbench
Generates complete, cross-mapped audit packages in one click. Instantly exports PDF, CSV, and Excel reports mapped against NIST AC-2, GDPR Art 25, and CIS Controls.

#### 8. Governance Intelligence Lab (Live Sandbox)
A dedicated data-ingestion engine that proves the platform's ML capabilities in real-time. Judges can upload their own custom CSV dataset of exceptions, and the backend immediately processes it to generate dynamic Threat Topologies, Executive Summaries, and Financial Exposure metrics based on the uploaded data.

---

### Enterprise Security Architecture
Built to simulate a true Zero-Trust enterprise environment:
- **Authentication**: JWT-based with Role-Based Access Control (RBAC).
- **MFA Simulation**: Enforced Two-Factor Authentication.
- **Immutable Audit Logging**: Every action (Login, Approval, Revocation) is logged and viewable in the Security Command Center.
- **Data Protection**: AES-256 Encryption logic and locked-out account handling.

---

### Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: FastAPI (Python), SQLAlchemy, Pydantic
- **ML / AI**: Scikit-Learn (Isolation Forest for Anomaly Detection)
- **Data**: SQLite (Local Dev) -> PostgreSQL (Production Target)
- **Visualizations**: Plotly, Recharts, React-Force-Graph-2d

---

### Why SentinelGRC AI Wins
SentinelGRC AI moves beyond basic CRUD apps and delivers a commercial-grade, intelligent SaaS product. It proves that AI can transform compliance from a reactive, manual checklist into a proactive, intelligent defense mechanism.
