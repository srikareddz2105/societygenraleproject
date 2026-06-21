import { useNavigate } from "react-router-dom"
import { ShieldCheck, Play, ArrowRight, ShieldAlert, TrendingUp, Lock } from "lucide-react"
import { useDemo } from "../context/DemoContext"

export default function Landing() {
  const navigate = useNavigate()
  const { startDemo } = useDemo()

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-blue-500/30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background pointer-events-none" />
      
      <nav className="relative z-10 px-8 py-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <ShieldCheck className="text-blue-500 w-8 h-8" />
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            SentinelGRC
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/login')}
            className="text-muted-foreground hover:text-foreground font-medium px-4 py-2 transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={startDemo}
            className="flex items-center space-x-2 bg-blue-600/20 text-blue-400 border border-blue-500/50 hover:bg-blue-600/30 hover:border-blue-400 px-5 py-2.5 rounded-lg font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            <Play className="w-4 h-4" />
            <span>Watch Demo</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-8 py-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center space-x-2 bg-secondary/50 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-sm font-medium text-muted-foreground">AI-Powered Governance Platform</span>
        </div>

        <h2 className="text-6xl md:text-7xl font-extrabold tracking-tight mb-8">
          Transform Policy Exceptions <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
            Into Predictable Risk
          </span>
        </h2>

        <p className="text-xl text-muted-foreground max-w-3xl mb-12 leading-relaxed">
          SentinelGRC introduces 'Exception Debt'—the accumulated risk of forgotten, expired, and overlapping exceptions. Our AI Governance Copilot gives the CISO actionable intelligence.
        </p>

        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={startDemo}
            className="flex items-center space-x-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-[0_0_40px_rgba(59,130,246,0.4)] text-lg group"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Launch Automated Demo</span>
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center space-x-2 bg-secondary border border-white/10 hover:bg-secondary/80 text-foreground px-8 py-4 rounded-xl font-semibold transition-all text-lg group"
          >
            <span>Platform Login</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          <div className="bg-secondary/30 glass border border-white/5 p-8 rounded-2xl text-left hover:border-blue-500/30 transition-colors">
            <TrendingUp className="w-10 h-10 text-cyan-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">Exception Debt Scoring</h3>
            <p className="text-muted-foreground leading-relaxed">Quantify the accumulated risk of temporary waivers and forecast security posture up to 90 days out.</p>
          </div>
          <div className="bg-secondary/30 glass border border-white/5 p-8 rounded-2xl text-left hover:border-blue-500/30 transition-colors">
            <ShieldAlert className="w-10 h-10 text-blue-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">AI Governance Copilot</h3>
            <p className="text-muted-foreground leading-relaxed">Instantly generate board-ready risk narratives and compliance impact assessments using our AI engine.</p>
          </div>
          <div className="bg-secondary/30 glass border border-white/5 p-8 rounded-2xl text-left hover:border-blue-500/30 transition-colors">
            <Lock className="w-10 h-10 text-indigo-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">Immutable Audit Log</h3>
            <p className="text-muted-foreground leading-relaxed">Automatically map exceptions to NIST AC-2, GDPR, and CIS Controls with secure, tamper-proof logging.</p>
          </div>
        </div>
      </main>
    </div>
  )
}
