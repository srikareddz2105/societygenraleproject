import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { ShieldCheck, Lock, Mail, Key } from "lucide-react"
import { useDemo } from "../context/DemoContext"

export default function Login() {
  const navigate = useNavigate()
  const { isDemoActive, currentStep, nextStep } = useDemo()
  const [email, setEmail] = useState("admin@sentinelgrc.com")
  const [password, setPassword] = useState("Admin@1234")
  const [error, setError] = useState("")
  const [step, setStep] = useState(1) // 1 = Login, 2 = MFA
  const [mfaCode, setMfaCode] = useState("")
  const [expectedMfa, setExpectedMfa] = useState("123456")

  useEffect(() => {
    if (isDemoActive && currentStep?.id === 'login') {
      const timer1 = setTimeout(() => {
        setStep(2)
        setMfaCode("123456")
        setExpectedMfa("123456")
      }, 1500)
      
      const timer2 = setTimeout(() => {
        localStorage.setItem("token", "demo-token")
        nextStep()
      }, 3000)

      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
      }
    }
  }, [isDemoActive, currentStep, nextStep])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Mocking MFA transition for demo
      const generatedCode = Math.floor(100000 + Math.random() * 900000).toString()
      setExpectedMfa(generatedCode)
      setStep(2)
      setError("")
    } catch (err) {
      setError("Invalid credentials")
    }
  }

  const handleMFA = async (e: React.FormEvent) => {
    e.preventDefault()
    if (mfaCode !== expectedMfa && !isDemoActive) {
      setError("Invalid Authenticator Code. Please check the simulated SMS message.")
      return
    }

    try {
      const res = await axios.post("http://localhost:8000/api/auth/login", { email, password })
      localStorage.setItem("token", res.data.access_token)
      navigate("/dashboard")
    } catch (err: any) {
      setError(err.response?.data?.detail || "Authentication Failed")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] bottom-[-50px] right-[-50px]" />

      <div className="z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <ShieldCheck className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            SentinelGRC AI
          </h1>
          <p className="text-muted-foreground mt-2">Enterprise Governance & Risk</p>
        </div>

        <div className="glass-card p-8 relative">
          {error && (
            <div className="bg-destructive/20 border border-destructive/50 text-destructive-foreground p-3 rounded-md mb-6 text-sm text-center">
              {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Corporate Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-secondary/50 border border-border rounded-md py-2.5 pl-10 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Password</label>
                <div className="relative">
                  <Key className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-secondary/50 border border-border rounded-md py-2.5 pl-10 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-md transition-colors"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleMFA} className="space-y-6 text-center">
              <Lock className="w-12 h-12 text-blue-400 mx-auto mb-2" />
              <h2 className="text-xl font-semibold">Two-Factor Authentication</h2>
              <p className="text-sm text-muted-foreground">
                Enter the 6-digit code from your authenticator app.
              </p>
              
              {!isDemoActive && (
                <div className="bg-blue-500/10 border border-blue-500/30 p-3 rounded-md text-sm text-blue-400 text-left flex flex-col items-center">
                  <span className="font-medium text-muted-foreground text-xs uppercase tracking-widest mb-1">Simulated SMS Message</span>
                  <span className="font-mono text-lg font-bold tracking-widest">{expectedMfa}</span>
                </div>
              )}

              <div>
                <input
                  type="text"
                  placeholder="000000"
                  maxLength={6}
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  className="w-32 text-center text-2xl tracking-widest bg-secondary/50 border border-border rounded-md py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 mx-auto"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-md transition-colors"
              >
                Verify & Login
              </button>
            </form>
          )}
        </div>
        <p className="text-center text-muted-foreground text-xs mt-8">
          Secured by RSA-2048 & AES-256 Encryption at Rest
        </p>
      </div>
    </div>
  )
}
