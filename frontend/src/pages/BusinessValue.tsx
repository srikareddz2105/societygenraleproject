import { TrendingUp, Clock, CheckCircle, Percent, BarChart } from "lucide-react"

export default function BusinessValue() {
  return (
    <div className="space-y-6">
      <div className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center">
          <TrendingUp className="w-8 h-8 mr-3 text-green-400" />
          Business Value Realization
        </h1>
        <p className="text-muted-foreground mt-1">Measurable organizational improvement and operational efficiency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card flex flex-col justify-between">
          <div className="flex items-center space-x-3 mb-4">
            <Clock className="text-blue-400 w-6 h-6" />
            <h3 className="font-medium text-white">Audit Prep Time</h3>
          </div>
          <div>
            <p className="text-sm text-muted-foreground line-through">3 Weeks</p>
            <p className="text-3xl font-bold text-blue-400">1 Hour</p>
            <p className="text-xs text-muted-foreground mt-2">Automated evidence gathering & mapping</p>
          </div>
        </div>

        <div className="glass-card flex flex-col justify-between">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="text-green-400 w-6 h-6" />
            <h3 className="font-medium text-white">Exception Visibility</h3>
          </div>
          <div>
            <p className="text-sm text-muted-foreground line-through">Siloed Spreadsheets</p>
            <p className="text-3xl font-bold text-green-400">100%</p>
            <p className="text-xs text-muted-foreground mt-2">Centralized immutable record</p>
          </div>
        </div>

        <div className="glass-card flex flex-col justify-between">
          <div className="flex items-center space-x-3 mb-4">
            <BarChart className="text-purple-400 w-6 h-6" />
            <h3 className="font-medium text-white">Governance Maturity</h3>
          </div>
          <div>
            <p className="text-sm text-muted-foreground line-through">Reactive (Score: 28)</p>
            <p className="text-3xl font-bold text-purple-400">+35%</p>
            <p className="text-xs text-muted-foreground mt-2">Proactive intelligence & ML anomaly detection</p>
          </div>
        </div>

        <div className="glass-card flex flex-col justify-between">
          <div className="flex items-center space-x-3 mb-4">
            <Percent className="text-orange-400 w-6 h-6" />
            <h3 className="font-medium text-white">Compliance Readiness</h3>
          </div>
          <div>
            <p className="text-sm text-muted-foreground line-through">Point-in-time checks</p>
            <p className="text-3xl font-bold text-orange-400">+42%</p>
            <p className="text-xs text-muted-foreground mt-2">Continuous cross-framework mapping</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="glass-card bg-secondary/20">
          <h3 className="text-lg font-medium text-white mb-4">ROI & Financial Impact</h3>
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="bg-green-500/20 p-2 rounded-full mr-4">
                <TrendingUp className="text-green-400 w-4 h-4" />
              </div>
              <div>
                <h4 className="text-white font-medium">Reduced Compliance Penalties</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  By tracking GDPR Art 25 and NIST AC-2 mapped waivers in real-time, potential regulatory fines due to forgotten exceptions have been eliminated.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-blue-500/20 p-2 rounded-full mr-4">
                <Clock className="text-blue-400 w-4 h-4" />
              </div>
              <div>
                <h4 className="text-white font-medium">SLA Resolution Speed</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Manager approval cycles for high-risk exceptions dropped from 14 days to 48 hours thanks to AI Copilot narratives simplifying technical jargon.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-purple-500/20 p-2 rounded-full mr-4">
                <BarChart className="text-purple-400 w-4 h-4" />
              </div>
              <div>
                <h4 className="text-white font-medium">Attack Surface Minimization</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  The Risk Acceptance Simulator resulted in a 40% increase in managers actively "Revoking" unnecessary privileges instead of blanket "Renewals".
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
