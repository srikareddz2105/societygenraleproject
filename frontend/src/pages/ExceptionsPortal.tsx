import { useEffect, useState } from "react"
import axios from "axios"
import { Bot, FileText, AlertOctagon, CheckCircle2, Activity } from "lucide-react"
import { useDemo } from "../context/DemoContext"

export default function ExceptionsPortal() {
  const [exceptions, setExceptions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedExc, setSelectedExc] = useState<any>(null)
  const [aiGenerating, setAiGenerating] = useState(false)
  const [simulation, setSimulation] = useState<any>(null)
  const [simulatingAction, setSimulatingAction] = useState<string | null>(null)
  const { isDemoActive, currentStep, nextStep } = useDemo()

  useEffect(() => {
    if (isDemoActive && currentStep?.id === 'exceptions') {
      const timer = setTimeout(() => {
        if (exceptions.length > 0 && !selectedExc) {
           setSelectedExc(exceptions.find(e => e.risk_level === 'CRITICAL' || e.risk_level === 'HIGH') || exceptions[0])
        }
      }, 1000)
      
      const timerNext = setTimeout(() => {
        nextStep()
      }, currentStep.duration || 3000)

      return () => { clearTimeout(timer); clearTimeout(timerNext); }
    }
  }, [isDemoActive, currentStep, nextStep, exceptions, selectedExc])

  useEffect(() => {
    if (isDemoActive && currentStep?.id === 'exceptions_ai') {
      const timer = setTimeout(() => {
        if (selectedExc && !selectedExc.ai_risk_narrative) {
           handleExplainAI(selectedExc.id)
        }
      }, 1000)

      const timerNext = setTimeout(() => {
        nextStep()
      }, currentStep.duration || 5000)

      return () => { clearTimeout(timer); clearTimeout(timerNext); }
    }
  }, [isDemoActive, currentStep, nextStep, selectedExc])

  useEffect(() => {
    const fetchExceptions = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token === 'demo-token') {
          const mockExceptions = Array.from({ length: 600 }, (_, i) => {
            const riskLevels = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
            const statuses = ['Active', 'Under Review', 'Expired'];
            const systems = ['Core Banking DB', 'Service Account', 'Vendor Laptop', 'Developer Workstation', 'CRM App', 'HR Portal'];
            const types = ['Firewall Rule Exception', 'MFA Bypass', 'USB Storage Allowed', 'Local Admin Rights', 'API Rate Limit Bypass'];
            
            return { 
              id: 1042 + i, 
              exception_type: types[i % types.length], 
              risk_level: riskLevels[i % riskLevels.length], 
              status: statuses[i % statuses.length], 
              ml_anomaly_prob: Math.random(), 
              system_impacted: systems[i % systems.length], 
              justification: 'Auto-generated justification for load testing.' 
            };
          });
          
          // Ensure the first one matches the specific demo expectations perfectly
          mockExceptions[0] = { id: 1042, exception_type: 'Firewall Rule Exception', risk_level: 'CRITICAL', status: 'Under Review', ml_anomaly_prob: 0.85, system_impacted: 'Core Banking DB', justification: 'Requires port 1433 open for legacy sync.' };
          
          setExceptions(mockExceptions)
          setLoading(false)
          return
        }
        const res = await axios.get("http://localhost:8000/api/exceptions", {
          headers: { Authorization: `Bearer ${token}` }
        })
        setExceptions(res.data)
        setLoading(false)
      } catch (e) {
        console.error(e)
        setLoading(false)
      }
    }
    fetchExceptions()
  }, [])

  const handleExplainAI = async (id: number) => {
    setAiGenerating(true)
    try {
      const token = localStorage.getItem('token')
      if (token === 'demo-token') {
        const updated = { ...selectedExc, ...{
          ai_risk_narrative: "This exception significantly elevates lateral movement risk by bypassing standard network perimeter controls on a tier-1 system.",
          ai_business_impact: "Potential data exfiltration pathway; non-compliance with PCI-DSS.",
          ai_compliance_impact: "Violates NIST 800-53 SC-7 (Boundary Protection).",
          ai_recommended_action: "Reject waiver. Implement secure API gateway instead."
        }}
        setTimeout(() => {
          setSelectedExc(updated)
          setAiGenerating(false)
        }, 1500)
        return
      }

      const res = await axios.post(`http://localhost:8000/api/exceptions/${id}/ai-explain`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const updated = { ...selectedExc, ...{
        ai_risk_narrative: res.data.risk_narrative,
        ai_business_impact: res.data.business_impact,
        ai_compliance_impact: res.data.compliance_impact,
        ai_recommended_action: res.data.recommended_action
      }}
      setSelectedExc(updated)
    } catch (e) {
      console.error(e)
    } finally {
      if (localStorage.getItem('token') !== 'demo-token') {
        setAiGenerating(false)
      }
    }
  }

  const handleSimulate = async (action: string) => {
    setSimulatingAction(action)
    try {
      const token = localStorage.getItem('token')
      if (token === 'demo-token') {
        setTimeout(() => {
          setSimulation({
            current_risk: 7.5,
            projected_risk: action === 'Approve' ? 8.2 : 6.0,
            risk_delta: action === 'Approve' ? 0.7 : -1.5,
            recommendation: action === 'Approve' ? 'Increases overall risk exposure.' : 'Reduces attack surface.'
          })
          setSimulatingAction(null)
        }, 1000)
        return
      }
      const res = await axios.post(`http://localhost:8000/api/analytics/simulate-decision`, 
        { exc_id: selectedExc.id, action },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setSimulation(res.data)
    } catch (e) {
      console.error(e)
    } finally {
      if (localStorage.getItem('token') !== 'demo-token') {
        setSimulatingAction(null)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Exception Lifecycle Management</h1>
          <p className="text-muted-foreground mt-1">Review, approve, and analyze policy waivers.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-2/3 glass-card overflow-hidden flex flex-col h-[70vh]">
          <div className="p-4 border-b border-border bg-secondary/40">
            <h2 className="font-semibold text-white">Active Waivers ({exceptions.length})</h2>
          </div>
          <div className="flex-1 overflow-auto p-0">
            {loading ? (
              <div className="p-8 text-center text-muted-foreground">Loading exceptions...</div>
            ) : (
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground bg-secondary/20 sticky top-0 uppercase">
                  <tr>
                    <th className="px-6 py-4">ID / Type</th>
                    <th className="px-6 py-4">Risk Level</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">ML Anomaly</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {exceptions.map((exc) => (
                    <tr 
                      key={exc.id} 
                      className={`hover:bg-secondary/40 cursor-pointer transition-colors ${selectedExc?.id === exc.id ? 'bg-secondary/60' : ''}`}
                      onClick={() => setSelectedExc(exc)}
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">EXT-{exc.id}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{exc.exception_type}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                          exc.risk_level === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                          exc.risk_level === 'HIGH' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                          exc.risk_level === 'MEDIUM' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                          'bg-green-500/10 text-green-400 border-green-500/20'
                        }`}>
                          {exc.risk_level}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{exc.status}</td>
                      <td className="px-6 py-4">
                        {exc.ml_anomaly_prob > 0.7 ? (
                          <span className="flex items-center text-red-400"><AlertOctagon className="w-4 h-4 mr-1"/> High</span>
                        ) : (
                          <span className="flex items-center text-green-400"><CheckCircle2 className="w-4 h-4 mr-1"/> Normal</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="w-full lg:w-1/3">
          {selectedExc ? (
            <div className="glass-card flex flex-col h-full space-y-6">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-white">EXT-{selectedExc.id}</h3>
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded border border-blue-500/30">
                    System: {selectedExc.system_impacted}
                  </span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-end mb-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Justification</p>
                      <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border ${
                        selectedExc.justification.length < 50 ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'
                      }`}>
                        Analyzer Score: {selectedExc.justification.length < 50 ? 'Poor' : 'Strong'}
                      </span>
                    </div>
                    <p className="text-sm bg-secondary/30 p-3 rounded-md border border-border">{selectedExc.justification}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Risk Score</p>
                      <p className="text-lg font-medium">{selectedExc.risk_score?.toFixed(1) || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Expiry</p>
                      <p className="text-sm">{new Date(selectedExc.expiry_date).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 bg-gradient-to-br from-blue-900/10 to-purple-900/10 border border-blue-500/20 rounded-lg p-5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                <div className="flex items-center space-x-2 mb-4">
                  <Bot className="w-5 h-5 text-blue-400" />
                  <h4 className="font-semibold text-white">AI Governance Copilot</h4>
                </div>
                
                {selectedExc.ai_risk_narrative ? (
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-blue-300 mb-1 font-medium">Risk Narrative</p>
                      <p className="text-muted-foreground">{selectedExc.ai_risk_narrative}</p>
                    </div>
                    <div>
                      <p className="text-purple-300 mb-1 font-medium">Compliance Impact</p>
                      <p className="text-muted-foreground">{selectedExc.ai_compliance_impact}</p>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-md">
                      <p className="text-blue-400 font-medium mb-1">Recommended Action</p>
                      <p className="text-white">{selectedExc.ai_recommended_action}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-sm text-muted-foreground mb-4">Analyze this exception using the Enterprise AI Risk Engine.</p>
                    <button 
                      onClick={() => handleExplainAI(selectedExc.id)}
                      disabled={aiGenerating}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-sm transition-colors flex items-center mx-auto"
                    >
                      {aiGenerating ? 'Analyzing...' : 'Generate AI Insight'}
                    </button>
                  </div>
                )}
              </div>

              {/* Risk Acceptance Simulator */}
              <div className="bg-secondary/20 border border-border rounded-lg p-5">
                <div className="flex items-center space-x-2 mb-4">
                  <Activity className="w-5 h-5 text-purple-400" />
                  <h4 className="font-semibold text-white">Risk Acceptance Simulator</h4>
                </div>
                
                <div className="flex space-x-2 mb-4">
                  <button onClick={() => handleSimulate("Approve")} disabled={simulatingAction !== null} className="flex-1 bg-green-500/20 text-green-400 hover:bg-green-500/30 py-1.5 rounded text-sm border border-green-500/30 transition-colors">Approve</button>
                  <button onClick={() => handleSimulate("Reject")} disabled={simulatingAction !== null} className="flex-1 bg-red-500/20 text-red-400 hover:bg-red-500/30 py-1.5 rounded text-sm border border-red-500/30 transition-colors">Reject</button>
                  <button onClick={() => handleSimulate("Renew")} disabled={simulatingAction !== null} className="flex-1 bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 py-1.5 rounded text-sm border border-yellow-500/30 transition-colors">Renew</button>
                  <button onClick={() => handleSimulate("Revoke")} disabled={simulatingAction !== null} className="flex-1 bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 py-1.5 rounded text-sm border border-orange-500/30 transition-colors">Revoke</button>
                </div>

                {simulation && (
                  <div className="bg-background border border-border rounded-md p-4 animate-in fade-in slide-in-from-top-2">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Current Risk</span>
                      <span className="font-medium text-white">{simulation.current_risk.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm text-muted-foreground">Projected Risk</span>
                      <span className={`font-medium ${simulation.risk_delta > 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {simulation.projected_risk.toFixed(1)} ({simulation.risk_delta > 0 ? '+' : ''}{simulation.risk_delta.toFixed(1)})
                      </span>
                    </div>
                    <div className="bg-secondary/50 p-2 rounded text-xs text-muted-foreground">
                      <span className="font-semibold text-white block mb-1">Impact:</span>
                      {simulation.recommendation}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="glass-card h-[70vh] flex flex-col items-center justify-center text-muted-foreground text-center p-8">
              <FileText className="w-16 h-16 mb-4 opacity-20" />
              <p>Select an exception from the list to view details, ML scoring, and AI insights.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
