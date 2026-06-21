import { useEffect, useState } from "react"
import axios from "axios"
import { Briefcase, DollarSign, PieChart as PieChartIcon, TrendingDown, ShieldCheck } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts"

const COLORS = ['#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#64748b']

export default function Boardroom() {
  const [financial, setFinancial] = useState<any>(null)
  const [rootCauses, setRootCauses] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token === 'demo-token') {
          setFinancial({
            value_at_risk: 1250000,
            total_compliance_penalty: 500000
          })
          setRootCauses([
            { name: "Legacy Systems", value: 45 },
            { name: "Vendor Integrations", value: 25 },
            { name: "M&A Debt", value: 15 },
            { name: "Local Dev Configs", value: 15 }
          ])
          return
        }
        const headers = { Authorization: `Bearer ${token}` }
        
        const [finRes, rcRes] = await Promise.all([
          axios.get("http://localhost:8000/api/analytics/financial-exposure", { headers }),
          axios.get("http://localhost:8000/api/analytics/root-cause", { headers })
        ])
        
        setFinancial(finRes.data)
        setRootCauses(rcRes.data.distribution)
      } catch (e) {
        console.error(e)
      }
    }
    fetchData()
  }, [])

  if (!financial || !rootCauses) return <div className="p-10 text-muted-foreground">Compiling Executive Report...</div>

  return (
    <div className="space-y-6">
      <div className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center">
          <Briefcase className="w-8 h-8 mr-3 text-purple-400" />
          Boardroom Decision Center
        </h1>
        <p className="text-muted-foreground mt-1">Enterprise Risk Exposure & Governance Analytics (Confidential)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card bg-gradient-to-br from-red-900/20 to-transparent border-red-500/20">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="text-red-400" />
            <h3 className="font-medium text-white">Value at Risk (VaR)</h3>
          </div>
          <p className="text-4xl font-bold text-red-400">
            ${(financial.value_at_risk / 1000000).toFixed(2)}M
          </p>
          <p className="text-xs text-muted-foreground mt-1">Total projected financial exposure</p>
        </div>

        <div className="glass-card">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingDown className="text-orange-400" />
            <h3 className="font-medium text-white">Compliance Penalty</h3>
          </div>
          <p className="text-3xl font-bold text-white">
            ${(financial.total_compliance_penalty / 1000000).toFixed(2)}M
          </p>
          <p className="text-xs text-orange-400 mt-1">NIST/GDPR Regulatory fines</p>
        </div>

        <div className="glass-card">
          <div className="flex items-center space-x-3 mb-2">
            <Briefcase className="text-blue-400" />
            <h3 className="font-medium text-white">Governance Maturity</h3>
          </div>
          <p className="text-3xl font-bold text-white">42<span className="text-sm text-muted-foreground">/100</span></p>
          <div className="mt-2 w-full bg-secondary/50 rounded-full h-1.5">
             <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '42%' }}></div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Level 2: Reactive (Industry: 65)</p>
        </div>

        <div className="glass-card">
          <div className="flex items-center space-x-3 mb-2">
            <ShieldCheck className="text-green-400" />
            <h3 className="font-medium text-white">Zero Trust Index</h3>
          </div>
          <p className="text-3xl font-bold text-white">68%</p>
          <div className="mt-2 w-full bg-secondary/50 rounded-full h-1.5">
             <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '68%' }}></div>
          </div>
          <p className="text-xs text-green-400 mt-2">Identities & Need Verified</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="glass-card flex flex-col">
          <h3 className="text-lg font-medium text-white mb-6 flex items-center">
            <PieChartIcon className="w-5 h-5 mr-2 text-blue-400" />
            Root Cause Intelligence Engine
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={rootCauses}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {rootCauses.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card flex flex-col">
          <h3 className="text-lg font-medium text-white mb-4">AI Executive Insights Engine</h3>
          <div className="space-y-4 flex-1">
            <div className="bg-secondary/40 border-l-4 border-red-500 p-4 rounded-md">
              <h4 className="text-sm font-semibold text-white mb-1">Critical Insight: Legacy Systems</h4>
              <p className="text-sm text-muted-foreground">
                "Legacy Systems" account for the highest proportion of exception requests, driving $1.2M in Value at Risk. A modernization initiative in Retail Banking is highly recommended to reduce this technical debt.
              </p>
            </div>
            <div className="bg-secondary/40 border-l-4 border-orange-500 p-4 rounded-md">
              <h4 className="text-sm font-semibold text-white mb-1">Compliance Degradation</h4>
              <p className="text-sm text-muted-foreground">
                Over the past 90 days, overlapping firewall waivers have exposed the organization to an estimated $500k in potential GDPR/NIST compliance penalties.
              </p>
            </div>
            <div className="bg-secondary/40 border-l-4 border-blue-500 p-4 rounded-md">
              <h4 className="text-sm font-semibold text-white mb-1">Predictive Analytics (30 Days)</h4>
              <p className="text-sm text-muted-foreground">
                If current renewal trends persist, Exception Debt is forecast to increase by 18%, pushing the Governance Effectiveness Score into the "Poor" quadrant.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
