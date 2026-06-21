# SentinelGRC AI

**Intelligent Exception & Policy Waiver Governance Platform**

SentinelGRC AI is a banking-grade Governance, Risk, and Compliance (GRC) platform designed to simulate and manage policy exceptions within a large enterprise or financial institution. It features an advanced ML-driven risk engine, an AI Governance Copilot, and comprehensive zero-trust security controls.

## Key Features
- **Executive Risk Command Center**: Real-time telemetry on exception debt and risk exposure.
- **AI Governance Copilot**: Automated risk narratives, compliance mapping, and executive summaries using LLMs.
- **ML Anomaly Detection**: Scikit-learn based Isolation Forest to detect anomalous waivers (e.g., forgotten, expired, overlapping).
- **Enterprise Security**: JWT Authentication, simulated MFA, Role-Based Access Control, and immutable Audit Logging.
- **Auditor Workbench**: One-click generation of compliance artifacts (NIST, GDPR, CIS).

## Architecture
- **Frontend**: React + TypeScript + Vite + Tailwind CSS + Shadcn UI + Recharts
- **Backend**: FastAPI + SQLAlchemy + Pydantic + Scikit-Learn
- **Database**: SQLite (local) / PostgreSQL (production ready)

## Quick Start (Local Run)

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 data_generator.py # Generates 600+ records and trains ML models
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`.
Login with: `admin@sentinelgrc.com` / `Admin@1234`
