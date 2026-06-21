import { useEffect, useState } from "react"
import axios from "axios"
import { ShieldAlert, ShieldCheck, Activity, AlertTriangle } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useDemo } from "../context/DemoContext"
import ThreatTopology from "../components/ThreatTopology"

export default function Dashboard() {
  const [summary, setSummary] = useState<any>(null)
  const { isDemoActive, currentStep, nextStep } = useDemo()
  
  const [trendData, setTrendData] = useState([
    { name: 'Jan', debt: 45, risk: 30 },
    { name: 'Feb', debt: 50, risk: 35 },
    { name: 'Mar', debt: 55, risk: 40 },
    { name: 'Apr', debt: 40, risk: 32 },
    { name: 'May', debt: 65, risk: 50 },
    { name: 'Jun', debt: 82, risk: 68 }, // Exception Debt spiked!
  ])

  useEffect(() => {
    if (isDemoActive && (currentStep?.id === 'dashboard' || currentStep?.id === 'closing')) {
      const timer = setTimeout(() => {
        nextStep()
      }, currentStep.duration || 4000)
      return () => clearTimeout(timer)
    }
  }, [isDemoActive, currentStep, nextStep])

  useEffect(() => {
    if (!summary) return;
    const interval = setInterval(() => {
      setSummary((prev: any) => {
        if (!prev) return prev;
        return {
          ...prev,
          exception_debt_score: Math.max(0, Math.min(100, prev.exception_debt_score + (Math.floor(Math.random() * 3) - 1))),
          total_exceptions: prev.total_exceptions + (Math.random() > 0.8 ? 1 : 0),
        }
      });

      setTrendData((prev) => {
        const last = prev[prev.length - 1];
        const newDebt = Math.max(0, Math.min(100, last.debt + (Math.floor(Math.random() * 5) - 2)));
        const newRisk = Math.max(0, Math.min(100, last.risk + (Math.floor(Math.random() * 5) - 2)));
        const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        return [...prev.slice(1), { name: nextTime, debt: newDebt, risk: newRisk }];
      });
    }, 2500);
    return () => clearInterval(interval);
  }, [summary ? true : false]);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token === 'demo-token') {
          setSummary({
            total_exceptions: 124,
            high_risk_exceptions: 12,
            expired_exceptions: 8,
            exception_debt_score: 82
          })
          return
        }
        const res = await axios.get("http://localhost:8000/api/dashboard/summary", {
          headers: { Authorization: `Bearer ${token}` }
        })
        setSummary(res.data)
      } catch (e) {
        console.error(e)
      }
    }
    fetchSummary()
  }, [])

  if (!summary) return <div className="p-10 text-muted-foreground">Loading Risk Telemetry...</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Executive Risk Command Center</h1>
          <p className="text-muted-foreground mt-1">Real-time governance telemetry and risk forecasting.</p>
        </div>
        <div className="bg-destructive/10 text-destructive border border-destructive/30 px-4 py-2 rounded-full text-sm font-medium flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Exception Debt has increased by 23%
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Exceptions</p>
              <h2 className="text-3xl font-bold text-white mt-1">{summary.total_exceptions}</h2>
            </div>
            <div className="p-3 rounded-md bg-blue-500/20 text-blue-400">
              <Activity className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">High Risk Exceptions</p>
              <h2 className="text-3xl font-bold text-destructive mt-1">{summary.high_risk_exceptions}</h2>
            </div>
            <div className="p-3 rounded-md bg-destructive/20 text-destructive">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Expired Exceptions</p>
              <h2 className="text-3xl font-bold text-orange-400 mt-1">{summary.expired_exceptions}</h2>
            </div>
            <div className="p-3 rounded-md bg-orange-500/20 text-orange-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Exception Debt Score</p>
              <h2 className="text-3xl font-bold text-purple-400 mt-1">{summary.exception_debt_score}/100</h2>
            </div>
            <div className="p-3 rounded-md bg-purple-500/20 text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Chart */}
        <div className="glass-card col-span-2">
          <h3 className="text-lg font-medium text-white mb-6">Risk & Debt Forecast (90 Days)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorDebt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c084fc" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f87171" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="debt" stroke="#c084fc" fillOpacity={1} fill="url(#colorDebt)" name="Exception Debt" />
                <Area type="monotone" dataKey="risk" stroke="#f87171" fillOpacity={1} fill="url(#colorRisk)" name="Risk Exposure" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Boardroom Insights / AI Copilot Summary */}
        <div className="glass-card flex flex-col">
          <h3 className="text-lg font-medium text-white mb-4">AI Governance Insights</h3>
          <div className="space-y-4 flex-1">
            <div className="bg-secondary/40 border border-border p-4 rounded-md">
              <h4 className="text-sm font-semibold text-purple-400 mb-1">Debt Acceleration</h4>
              <p className="text-sm text-muted-foreground">
                Exception debt has increased primarily due to 12 overlapping network firewall waivers in the Retail Banking unit expiring this week without review.
              </p>
            </div>
            <div className="bg-secondary/40 border border-border p-4 rounded-md">
              <h4 className="text-sm font-semibold text-red-400 mb-1">Attack Path Detected</h4>
              <p className="text-sm text-muted-foreground">
                A combination of POL-004 (Local Admin) and POL-001 (Firewall) exceptions on 'Prod-DB-01' creates a potential lateral movement risk path.
              </p>
            </div>
            <div className="bg-secondary/40 border border-border p-4 rounded-md">
              <h4 className="text-sm font-semibold text-blue-400 mb-1">Executive Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                Mandate a 15-day SLA for risk owners to resolve the 42 long-running critical exceptions to reduce enterprise exposure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Threat Topology Map */}
      <div className="glass-card mt-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-medium text-white flex items-center">
              <ShieldAlert className="w-5 h-5 mr-2 text-red-400" />
              Live Threat Topology & Attack Paths
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Physics-simulated network graph showing how policy exceptions (Purple) create lateral movement paths from External Attackers (Red) to critical systems (Amber/Green).
            </p>
          </div>
        </div>
        <div className="h-[500px] w-full">
          <ThreatTopology />
        </div>
      </div>
    </div>
  )
}
