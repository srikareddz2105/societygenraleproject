import { useEffect, useState } from "react"
import { Lock, Fingerprint, History, Activity } from "lucide-react"
import { useDemo } from "../context/DemoContext"

export default function SecurityCenter() {
  const { isDemoActive, currentStep, nextStep } = useDemo()
  const [failedLogins, setFailedLogins] = useState(128)
  const [auditLogs, setAuditLogs] = useState([
    { time: '2026-06-21 09:12:44', action: 'Failed Login', object: 'User Account (ID: 42)', ip: '192.168.1.104', result: 'Failure', resultColor: 'text-red-400' },
    { time: '2026-06-21 09:10:12', action: 'User Login', object: 'System', ip: '10.0.4.55', result: 'Success', resultColor: 'text-green-400' },
    { time: '2026-06-21 08:45:01', action: 'Approve Exception', object: 'Exception (ID: 592)', ip: '10.0.2.11', result: 'Success', resultColor: 'text-green-400' },
  ])

  useEffect(() => {
    if (isDemoActive && currentStep?.id === 'security') {
      const timer = setTimeout(() => {
        nextStep()
      }, currentStep.duration || 5000)
      return () => clearTimeout(timer)
    }
  }, [isDemoActive, currentStep, nextStep])

  useEffect(() => {
    const actions = ['Failed Login', 'Policy Violation', 'API Access', 'Token Refreshed', 'Port Scan Blocked', 'Data Export']
    const objects = ['User Account', 'Firewall Config', 'S3 Bucket', 'IAM Role', 'Database Instance', 'Admin Dashboard']
    
    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        const isFail = Math.random() > 0.8
        if (isFail) setFailedLogins(prev => prev + 1)
        
        const newLog = {
          time: new Date().toISOString().replace('T', ' ').substring(0, 19),
          action: actions[Math.floor(Math.random() * actions.length)],
          object: objects[Math.floor(Math.random() * objects.length)],
          ip: `10.0.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
          result: isFail ? 'Failure' : 'Success',
          resultColor: isFail ? 'text-red-400' : 'text-green-400'
        }
        
        setAuditLogs(prev => [newLog, ...prev].slice(0, 6))
      }
    }, 2000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Security Command Center</h1>
        <p className="text-muted-foreground mt-1">Platform security telemetry, identity management, and audit logs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card">
          <div className="flex items-center space-x-3 mb-2">
            <Fingerprint className="text-blue-400" />
            <h3 className="font-medium text-white">MFA Adoption</h3>
          </div>
          <p className="text-3xl font-bold text-white">92%</p>
          <p className="text-xs text-green-400 mt-1">↑ 4% from last month</p>
        </div>
        <div className="glass-card">
          <div className="flex items-center space-x-3 mb-2">
            <Lock className="text-red-400" />
            <h3 className="font-medium text-white">Account Lockouts</h3>
          </div>
          <p className="text-3xl font-bold text-white">14</p>
          <p className="text-xs text-muted-foreground mt-1">Past 24 hours</p>
        </div>
        <div className="glass-card">
          <div className="flex items-center space-x-3 mb-2">
            <History className="text-purple-400" />
            <h3 className="font-medium text-white">Encryption Status</h3>
          </div>
          <p className="text-xl font-bold text-white mt-2">AES-256 Active</p>
          <p className="text-xs text-muted-foreground mt-1">Data at rest</p>
        </div>
        <div className="glass-card bg-destructive/5 border-destructive/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-red-500/5 animate-pulse" />
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-2">
              <Activity className="text-orange-400 animate-bounce" />
              <h3 className="font-medium text-white">Failed Logins</h3>
            </div>
            <p className="text-3xl font-bold text-white">{failedLogins}</p>
            <p className="text-xs text-orange-400 mt-1">Live monitoring active</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 glass-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-white">Live Immutable Audit Log</h3>
            <div className="flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-xs text-green-400">Live Connection</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground bg-secondary/20 uppercase border-b border-border">
                <tr>
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">Action</th>
                  <th className="px-6 py-3">Affected Object</th>
                  <th className="px-6 py-3">IP Address</th>
                  <th className="px-6 py-3">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {auditLogs.map((log, i) => (
                  <tr key={i} className="hover:bg-secondary/40 transition-colors animate-in fade-in slide-in-from-top-2 duration-300">
                    <td className="px-6 py-3 text-muted-foreground font-mono">{log.time}</td>
                    <td className="px-6 py-3 font-medium text-white">{log.action}</td>
                    <td className="px-6 py-3">{log.object}</td>
                    <td className="px-6 py-3 font-mono text-xs">{log.ip}</td>
                    <td className={`px-6 py-3 ${log.resultColor}`}>{log.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="glass-card">
          <h3 className="text-lg font-medium text-white mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-red-400" />
            Insider Risk Indicator
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Identifies users with critical privilege accumulation across multiple exceptions.</p>
          <div className="space-y-4">
             <div className="p-3 border border-red-500/30 bg-red-500/10 rounded-md">
                <div className="flex justify-between items-center mb-1">
                   <h4 className="font-semibold text-white">James Doe (DevOps)</h4>
                   <span className="text-red-400 font-bold">92 Risk</span>
                </div>
                <p className="text-xs text-muted-foreground">4 Active Exceptions (Admin + DB + Network)</p>
             </div>
             <div className="p-3 border border-orange-500/30 bg-orange-500/10 rounded-md">
                <div className="flex justify-between items-center mb-1">
                   <h4 className="font-semibold text-white">Sarah Smith (Engineering)</h4>
                   <span className="text-orange-400 font-bold">85 Risk</span>
                </div>
                <p className="text-xs text-muted-foreground">3 Active Exceptions (Root access + MFA Bypass)</p>
             </div>
             <div className="p-3 border border-yellow-500/30 bg-yellow-500/10 rounded-md">
                <div className="flex justify-between items-center mb-1">
                   <h4 className="font-semibold text-white">Michael Chang (Vendor)</h4>
                   <span className="text-yellow-400 font-bold">78 Risk</span>
                </div>
                <p className="text-xs text-muted-foreground">2 Active Exceptions (VPN + Local Admin)</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
