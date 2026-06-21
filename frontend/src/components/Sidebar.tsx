import { Link, useLocation } from "react-router-dom"
import { LayoutDashboard, ShieldAlert, ShieldCheck, Lock, LogOut, Briefcase, Presentation as PresentationIcon, TrendingUp, ListTodo, Cpu } from "lucide-react"

export function Sidebar() {
  const location = useLocation()

  const links = [
    { name: "Executive Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Boardroom Center", path: "/boardroom", icon: Briefcase },
    { name: "Governance Intelligence Lab", path: "/intelligence-lab", icon: Cpu },
    { name: "Executive Action Center", path: "/action-center", icon: ListTodo },
    { name: "Exception Portal", path: "/exceptions", icon: ShieldAlert },
    { name: "Business Value", path: "/value", icon: TrendingUp },
    { name: "Auditor Workbench", path: "/auditor", icon: ShieldCheck },
    { name: "Security Center", path: "/security", icon: Lock },
    { name: "Judge Presentation", path: "/presentation", icon: PresentationIcon },
  ]

  return (
    <div className="w-64 h-screen border-r border-border bg-secondary/20 flex flex-col glass backdrop-blur-xl sticky top-0">
      <div className="p-6 border-b border-border flex items-center space-x-3">
        <ShieldCheck className="text-blue-500 w-8 h-8" />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
          SentinelGRC
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = location.pathname === link.path
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-200 ${
                isActive 
                  ? "bg-blue-600/20 text-blue-400 border border-blue-500/30" 
                  : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-border">
        <button 
          onClick={() => {
            localStorage.removeItem('token')
            window.location.href = '/login'
          }}
          className="flex items-center space-x-3 text-muted-foreground hover:text-red-400 w-full px-4 py-2 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Secure Logout</span>
        </button>
      </div>
    </div>
  )
}
