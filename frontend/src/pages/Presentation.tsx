import { ShieldCheck, Target, AlertTriangle, ArrowRight, Zap, Database, Presentation as PresentationIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Presentation() {
  const navigate = useNavigate()

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="text-center py-10">
        <div className="inline-block p-4 bg-blue-500/10 rounded-full mb-4 border border-blue-500/20">
          <ShieldCheck className="w-16 h-16 text-blue-400" />
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 mb-4">
          SentinelGRC AI
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Transforming policy exceptions from a blind spot into a managed, quantifiable, and predictive risk capability.
        </p>
      </div>

      {/* Problem Statement */}
      <div className="glass-card bg-red-900/10 border-red-500/20 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center">
          <AlertTriangle className="w-6 h-6 mr-3" />
          The Industry Challenge
        </h2>
        <div className="space-y-4 text-muted-foreground text-lg">
          <p>Large financial institutions manage thousands of policy waivers (e.g., firewall bypasses, local admin rights).</p>
          <p>Currently, these are tracked in <strong>siloed spreadsheets</strong> or rigid ticketing systems.</p>
          <p className="text-white font-medium">The Result: <span className="text-red-400">Exception Debt</span></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Exceptions expire but remain active in production.</li>
            <li>Overlapping exceptions create hidden lateral-movement attack paths.</li>
            <li>Auditors spend weeks manually mapping exceptions to NIST/GDPR controls.</li>
          </ul>
        </div>
      </div>

      {/* Solution */}
      <div className="glass-card bg-green-900/10 border-green-500/20 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-green-400 mb-4 flex items-center">
          <Target className="w-6 h-6 mr-3" />
          The Solution: Predictive Governance Intelligence
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-secondary/40 p-5 rounded-lg border border-border">
            <Zap className="w-8 h-8 text-yellow-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">AI Governance Copilot</h3>
            <p className="text-sm text-muted-foreground">Translates technical jargon into board-ready risk narratives and compliance impact statements instantly.</p>
          </div>
          <div className="bg-secondary/40 p-5 rounded-lg border border-border">
            <Database className="w-8 h-8 text-blue-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Exception Debt Engine</h3>
            <p className="text-sm text-muted-foreground">Quantifies the accumulated risk of long-running, critical exceptions into a single "Value at Risk" dollar amount.</p>
          </div>
          <div className="bg-secondary/40 p-5 rounded-lg border border-border">
            <ShieldCheck className="w-8 h-8 text-purple-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Risk Simulator</h3>
            <p className="text-sm text-muted-foreground">Allows managers to simulate the risk delta of approving or revoking an exception before making a decision.</p>
          </div>
          <div className="bg-secondary/40 p-5 rounded-lg border border-border">
            <PresentationIcon className="w-8 h-8 text-orange-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Boardroom Mode</h3>
            <p className="text-sm text-muted-foreground">A dedicated executive view showing financial exposure, root cause distribution, and predictive analytics.</p>
          </div>
        </div>
      </div>

      {/* Call to Action for Demo */}
      <div className="text-center mt-12">
        <h3 className="text-2xl font-bold text-white mb-6">Experience the Platform</h3>
        <div className="flex justify-center space-x-4">
          <button onClick={() => navigate('/boardroom')} className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-md font-medium transition-colors flex items-center">
            View Boardroom Center <ArrowRight className="w-4 h-4 ml-2" />
          </button>
          <button onClick={() => navigate('/exceptions')} className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-md font-medium transition-colors flex items-center">
            Try AI Copilot & Simulator <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  )
}
