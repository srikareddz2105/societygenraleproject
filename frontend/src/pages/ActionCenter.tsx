import { useEffect, useState } from "react"
import axios from "axios"
import { ListTodo, CheckCircle, ArrowRight, ShieldCheck, Activity } from "lucide-react"

export default function ActionCenter() {
  const [roadmap, setRoadmap] = useState<any[]>([])
  const [simulation, setSimulation] = useState<any>(null)
  const [selectedControl, setSelectedControl] = useState<string>("Quarterly Reviews")
  
  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token === 'demo-token') {
          setRoadmap([
            {
              priority: 1,
              action: "Revoke Legacy System Access Waivers",
              owner: "CISO",
              due_date: "2026-06-30",
              risk_reduction_potential: "22%",
              business_impact: "Medium",
              compliance_impact: "High (NIST AC-2)"
            },
            {
              priority: 2,
              action: "Enforce MFA on Privileged Users",
              owner: "IAM Team",
              due_date: "2026-07-15",
              risk_reduction_potential: "18%",
              business_impact: "High",
              compliance_impact: "Critical (PCI-DSS)"
            },
            {
              priority: 3,
              action: "Remediate S3 Bucket Public Access",
              owner: "Cloud Ops",
              due_date: "2026-06-25",
              risk_reduction_potential: "15%",
              business_impact: "Low",
              compliance_impact: "High (GDPR)"
            }
          ])
          return
        }
        const res = await axios.get("http://localhost:8000/api/analytics/remediation-roadmap", {
          headers: { Authorization: `Bearer ${token}` }
        })
        setRoadmap(res.data)
      } catch (e) {
        console.error(e)
      }
    }
    fetchRoadmap()
  }, [])

  const handleSimulateControl = async () => {
    try {
      const token = localStorage.getItem('token')
      if (token === 'demo-token') {
        setTimeout(() => {
          let delta = 0;
          if (selectedControl === 'Quarterly Reviews') delta = 8;
          else if (selectedControl === 'Mandatory MFA') delta = 15;
          else delta = 12;

          setSimulation({
            current_score: 64,
            projected_score: 64 + delta,
            delta: delta
          })
        }, 800)
        return
      }
      const res = await axios.post("http://localhost:8000/api/analytics/control-simulator", 
        { control: selectedControl },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setSimulation(res.data)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="space-y-6">
      <div className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center">
          <ListTodo className="w-8 h-8 mr-3 text-orange-400" />
          Executive Action Center
        </h1>
        <p className="text-muted-foreground mt-1">Prioritized remediation backlog and control effectiveness simulator.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Remediation Roadmap */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold text-white flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            Remediation Roadmap
          </h2>
          <div className="space-y-4">
            {roadmap.map((item, index) => (
              <div key={index} className="glass-card border-l-4 border-orange-500 hover:bg-secondary/40 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1 block">Priority {item.priority}</span>
                    <h3 className="text-lg font-medium text-white">{item.action}</h3>
                  </div>
                  <div className="text-right">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium border border-green-500/30">
                      -{item.risk_reduction_potential} Risk
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Owner</p>
                    <p className="font-medium text-white">{item.owner}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Due Date</p>
                    <p className="font-medium text-white">{item.due_date}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Business Impact</p>
                    <p className="font-medium text-white">{item.business_impact}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Compliance Impact</p>
                    <p className="font-medium text-white">{item.compliance_impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Control Effectiveness Simulator */}
        <div>
          <div className="glass-card sticky top-24">
            <h2 className="text-xl font-semibold text-white flex items-center mb-6">
              <ShieldCheck className="w-5 h-5 mr-2 text-blue-400" />
              Control Simulator
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Simulate the ROI of security investments to see how applying new controls impacts your Governance Score.
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Select Control to Apply</label>
                <select 
                  value={selectedControl}
                  onChange={(e) => setSelectedControl(e.target.value)}
                  className="w-full bg-secondary/50 border border-border rounded-md py-2.5 px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Quarterly Reviews">Quarterly Reviews</option>
                  <option value="Mandatory MFA">Mandatory MFA</option>
                  <option value="Automated Revocation">Automated Revocation</option>
                </select>
              </div>
              
              <button 
                onClick={handleSimulateControl}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-md transition-colors flex items-center justify-center"
              >
                <Activity className="w-4 h-4 mr-2" />
                Simulate Control ROI
              </button>
            </div>

            {simulation && (
              <div className="mt-8 pt-6 border-t border-border animate-in fade-in slide-in-from-top-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider text-center">Simulation Results</h3>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1">Current</p>
                    <p className="text-3xl font-bold text-white">{simulation.current_score}</p>
                  </div>
                  <ArrowRight className="text-muted-foreground w-6 h-6" />
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1">Projected</p>
                    <p className="text-3xl font-bold text-green-400">{simulation.projected_score}</p>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm border border-green-500/20">
                    +{simulation.delta} Governance Score
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
