import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { Sidebar } from "./components/Sidebar"
import { DemoProvider } from "./context/DemoContext"
import { DemoOverlay } from "./components/DemoOverlay"
import Landing from "./pages/Landing"
import Dashboard from "./pages/Dashboard"
import ExceptionsPortal from "./pages/ExceptionsPortal"
import AuditorWorkbench from "./pages/AuditorWorkbench"
import SecurityCenter from "./pages/SecurityCenter"
import Login from "./pages/Login"
import Boardroom from "./pages/Boardroom"
import Presentation from "./pages/Presentation"
import BusinessValue from "./pages/BusinessValue"
import ActionCenter from "./pages/ActionCenter"
import IntelligenceLab from "./pages/IntelligenceLab"

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" />
  }
  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-blue-500/30">
      <Sidebar />
      <div className="flex-1 overflow-auto relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background pointer-events-none" />
        <main className="relative p-8 z-10">
          {children}
        </main>
      </div>
    </div>
  )
}

function AppContent() {
  return (
    <DemoProvider>
      <DemoOverlay />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/exceptions" element={<PrivateRoute><ExceptionsPortal /></PrivateRoute>} />
        <Route path="/auditor" element={<PrivateRoute><AuditorWorkbench /></PrivateRoute>} />
        <Route path="/security" element={<PrivateRoute><SecurityCenter /></PrivateRoute>} />
        <Route path="/boardroom" element={<PrivateRoute><Boardroom /></PrivateRoute>} />
        <Route path="/action-center" element={<PrivateRoute><ActionCenter /></PrivateRoute>} />
        <Route path="/intelligence-lab" element={<PrivateRoute><IntelligenceLab /></PrivateRoute>} />
        <Route path="/value" element={<PrivateRoute><BusinessValue /></PrivateRoute>} />
        <Route path="/presentation" element={<PrivateRoute><Presentation /></PrivateRoute>} />
      </Routes>
    </DemoProvider>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
