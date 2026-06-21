import { useEffect, useState } from "react"
import { FileCheck2, ShieldCheck, Database, ListChecks, Download } from "lucide-react"
import { useDemo } from "../context/DemoContext"
import { jsPDF } from "jspdf"

export default function AuditorWorkbench() {
  const { isDemoActive, currentStep, nextStep } = useDemo()
  const [isGenerating, setIsGenerating] = useState(false)

  const handleDownloadPDF = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const doc = new jsPDF()
      
      // Header
      doc.setFontSize(22)
      doc.setTextColor(30, 58, 138) // blue-900
      doc.text("SentinelGRC AI", 20, 20)
      
      doc.setFontSize(16)
      doc.setTextColor(0, 0, 0)
      doc.text("Executive Audit & Compliance Report", 20, 30)
      
      // Metadata
      doc.setFontSize(10)
      doc.setTextColor(100, 100, 100)
      doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 40)
      doc.text(`Target Frameworks: NIST AC-2, GDPR Art. 25, CIS 1.1`, 20, 45)
      
      // Line separator
      doc.setDrawColor(200, 200, 200)
      doc.line(20, 50, 190, 50)
      
      // Content
      doc.setFontSize(14)
      doc.setTextColor(0, 0, 0)
      doc.text("Automated ML Gap Analysis", 20, 65)
      
      doc.setFontSize(12)
      doc.setTextColor(220, 38, 38) // red-600
      doc.text("CRITICAL FINDING: Overlapping Database Access Waivers", 20, 80)
      
      doc.setFontSize(11)
      doc.setTextColor(50, 50, 50)
      const splitText = doc.splitTextToSize("7 active exceptions across Retail Banking grant read/write access to 'Prod-DB-01' without explicitly documented MFA compensating controls. This violates NIST AC-2 and creates a direct lateral movement risk pathway.", 170)
      doc.text(splitText, 20, 90)
      
      doc.setFontSize(12)
      doc.setTextColor(5, 150, 105) // green-600
      doc.text("AI Recommendation:", 20, 115)
      
      doc.setFontSize(11)
      doc.setTextColor(50, 50, 50)
      const recText = doc.splitTextToSize("Mandate immediate revocation of EXT-592 and EXT-114. Enforce conditional access policies via API gateway.", 170)
      doc.text(recText, 20, 125)
      
      doc.save("SentinelGRC_Compliance_Audit.pdf")
      setIsGenerating(false)
    }, 1500) // Simulate processing time
  }

  const handleDownloadCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,Exception ID,Risk Level,Status,Finding\nEXT-1042,CRITICAL,Under Review,Overlapping DB Access\nEXT-1043,HIGH,Active,Missing MFA";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "SentinelGRC_Compliance_Audit.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const handleDownloadExcel = () => {
    const excelContent = "data:application/vnd.ms-excel;charset=utf-8,Exception ID\tRisk Level\tStatus\tFinding\nEXT-1042\tCRITICAL\tUnder Review\tOverlapping DB Access\nEXT-1043\tHIGH\tActive\tMissing MFA";
    const encodedUri = encodeURI(excelContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "SentinelGRC_Compliance_Audit.xls");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  useEffect(() => {
    if (isDemoActive && currentStep?.id === 'auditor') {
      const timer = setTimeout(() => {
        nextStep()
      }, currentStep.duration || 4000)
      return () => clearTimeout(timer)
    }
  }, [isDemoActive, currentStep, nextStep])
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Auditor & Compliance Workbench</h1>
          <p className="text-muted-foreground mt-1">Generate evidence, map to frameworks, and review audit logs.</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleDownloadCSV}
            className="bg-secondary hover:bg-secondary/80 text-white px-4 py-2 rounded-md font-medium flex items-center transition-colors border border-border"
          >
            <Download className="w-4 h-4 mr-2" />
            CSV
          </button>
          <button 
            onClick={handleDownloadExcel}
            className="bg-secondary hover:bg-secondary/80 text-white px-4 py-2 rounded-md font-medium flex items-center transition-colors border border-border"
          >
            <Download className="w-4 h-4 mr-2" />
            Excel
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:opacity-70 text-white px-4 py-2 rounded-md font-medium flex items-center transition-colors"
          >
            {isGenerating ? (
              <span className="flex items-center">
                <span className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </span>
            ) : (
              <>
                <FileCheck2 className="w-4 h-4 mr-2" />
                Report (PDF)
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card flex items-center space-x-4">
          <div className="p-4 rounded-full bg-blue-500/20 text-blue-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">NIST AC-2</h3>
            <p className="text-sm text-muted-foreground">94% Compliance Coverage</p>
          </div>
        </div>
        <div className="glass-card flex items-center space-x-4">
          <div className="p-4 rounded-full bg-green-500/20 text-green-400">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">GDPR Art. 25</h3>
            <p className="text-sm text-muted-foreground">12 Open Findings</p>
          </div>
        </div>
        <div className="glass-card flex items-center space-x-4">
          <div className="p-4 rounded-full bg-purple-500/20 text-purple-400">
            <ListChecks className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">CIS Controls 1.1</h3>
            <p className="text-sm text-muted-foreground">Fully Mapped</p>
          </div>
        </div>
      </div>

      <div className="glass-card mt-8 h-96 flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-medium text-white mb-2">Compliance Gap Analyzer</h2>
        <p className="text-muted-foreground mb-6 max-w-lg">
          The ML engine is continuously scanning active exceptions against your selected frameworks. 
          Generating a comprehensive cross-mapped evidence matrix...
        </p>
        <div className="w-full max-w-3xl bg-secondary/30 rounded-lg border border-border p-4 text-left">
          <div className="flex items-center space-x-3 mb-3 text-red-400">
             <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
             <span className="font-medium text-sm">Finding: Overlapping Database Access Waivers</span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            7 active exceptions across Retail Banking grant read/write access to `Prod-DB-01` without explicitly documented MFA compensating controls, violating NIST AC-2.
          </p>
          <div className="flex space-x-2">
            <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-1 rounded">High Severity</span>
            <span className="text-xs bg-secondary/50 text-muted-foreground border border-border px-2 py-1 rounded">NIST AC-2</span>
            <span className="text-xs bg-secondary/50 text-muted-foreground border border-border px-2 py-1 rounded">CIS 1.1</span>
          </div>
        </div>
      </div>
    </div>
  )
}
