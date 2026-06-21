import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

type DemoStep = {
  id: string;
  route: string;
  message: string;
  duration?: number; // How long to stay on this step before auto-advancing, if applicable
};

export const DEMO_STEPS: DemoStep[] = [
  {
    id: 'login',
    route: '/login',
    message: 'Welcome to SentinelGRC AI. Notice our enterprise banking-grade authentication. We enforce strong passwords and MFA. All traffic is TLS encrypted.',
    duration: 3000,
  },
  {
    id: 'dashboard',
    route: '/dashboard',
    message: "Most GRC platforms just show lists. SentinelGRC introduces 'Exception Debt'—the accumulated risk of forgotten, expired, and overlapping exceptions. Our forecast chart predicts risk 90 days out, giving the CISO actionable intelligence.",
    duration: 6000,
  },
  {
    id: 'exceptions',
    route: '/exceptions',
    message: 'Here is our waiver workflow. You can see the ML anomaly detection flagged this. But interpreting raw data is hard.',
    duration: 3000,
  },
  {
    id: 'exceptions_ai',
    route: '/exceptions',
    message: 'We integrated an AI Governance Copilot. It reads the justification, cross-references duration and system impact, and generates a board-ready risk narrative and compliance impact assessment instantly.',
    duration: 5000,
  },
  {
    id: 'auditor',
    route: '/auditor',
    message: 'For compliance, we automatically map exceptions to NIST AC-2, GDPR, and CIS Controls. Finding overlaps is automated.',
    duration: 4000,
  },
  {
    id: 'security',
    route: '/security',
    message: 'Finally, our immutable audit log tracks every login, approval, and rejection. The platform itself is secure by design.',
    duration: 5000,
  },
  {
    id: 'closing',
    route: '/dashboard',
    message: 'SentinelGRC AI transforms policy exceptions from a blind spot into a managed, quantifiable, and predictable risk.',
    duration: 4000,
  }
];

interface DemoContextType {
  isDemoActive: boolean;
  currentStepIndex: number;
  currentStep: DemoStep | null;
  startDemo: () => void;
  nextStep: () => void;
  endDemo: () => void;
  triggerAction: string | null;
  setTriggerAction: (action: string | null) => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [isDemoActive, setIsDemoActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [triggerAction, setTriggerAction] = useState<string | null>(null);
  const navigate = useNavigate();

  const startDemo = () => {
    localStorage.removeItem('token'); // Clear auth to simulate full flow
    setIsDemoActive(true);
    setCurrentStepIndex(0);
    setTriggerAction(null);
    navigate('/login');
  };

  const endDemo = () => {
    setIsDemoActive(false);
    setCurrentStepIndex(0);
    setTriggerAction(null);
  };

  const nextStep = () => {
    if (!isDemoActive) return;
    
    if (currentStepIndex < DEMO_STEPS.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      if (DEMO_STEPS[nextIndex].route !== DEMO_STEPS[currentStepIndex].route) {
        navigate(DEMO_STEPS[nextIndex].route);
      }
    } else {
      endDemo();
    }
  };

  return (
    <DemoContext.Provider
      value={{
        isDemoActive,
        currentStepIndex,
        currentStep: isDemoActive ? DEMO_STEPS[currentStepIndex] : null,
        startDemo,
        nextStep,
        endDemo,
        triggerAction,
        setTriggerAction,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
}
