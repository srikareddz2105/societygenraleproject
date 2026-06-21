import { useState } from 'react';
import axios from 'axios';
import { UploadCloud, FileText, Activity, Download, ShieldCheck, Database, CheckCircle, AlertTriangle } from 'lucide-react';
import ThreatTopology from '../components/ThreatTopology';
import { jsPDF } from 'jspdf';

export default function IntelligenceLab() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [results, setResults] = useState<any>(null);

  const handleDownloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,exception_id,system_impacted,department,risk_level,status,justification\n" +
      "EXT-001,Prod-DB-01,IT,CRITICAL,Active,Need access for maintenance\n" +
      "EXT-002,VPN Gateway,HR,LOW,Active,Working from home this month\n" +
      "EXT-003,Auth Service,DevOps,HIGH,Expired,Temporary bypass for testing\n" +
      "EXT-004,Corp Laptop,Sales,MEDIUM,Active,Local admin required for custom software installation";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "SentinelGRC_Template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const processFile = async () => {
    if (!file) return;
    setLoading(true);
    
    // Simulation steps for effect
    setLoadingStep('Uploading to Backend...');
    await new Promise(r => setTimeout(r, 800));
    setLoadingStep('Running ML Risk Assessment...');
    await new Promise(r => setTimeout(r, 1200));
    setLoadingStep('Running Governance Analysis...');
    await new Promise(r => setTimeout(r, 1000));
    setLoadingStep('Running Compliance Mapping...');
    await new Promise(r => setTimeout(r, 900));
    setLoadingStep('Generating AI Narrative...');
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await axios.post("http://localhost:8000/api/analytics/intelligence-lab", formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResults(res.data);
    } catch (err) {
      console.error(err);
      alert("Error processing file. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Executive Assessment Report", 20, 20);
    if (results) {
        doc.setFontSize(12);
        doc.text(`Total Records: ${results.summary.dataset_records}`, 20, 40);
        doc.text(`Critical Exceptions: ${results.summary.critical_exceptions}`, 20, 50);
        doc.text(`Governance Score: ${results.summary.governance_score}/100`, 20, 60);
        doc.text(`Estimated Financial Exposure: $${results.summary.estimated_financial_exposure}`, 20, 70);
        doc.text(`Top Recommendation: ${results.summary.top_recommendation}`, 20, 90);
    }
    doc.save("Executive_Assessment_Report.pdf");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Governance Intelligence Lab</h1>
          <p className="text-muted-foreground mt-1">Upload exception datasets for real-time ML risk analysis.</p>
        </div>
        <button 
          onClick={handleDownloadTemplate}
          className="bg-secondary hover:bg-secondary/80 text-white px-4 py-2 rounded-md font-medium flex items-center transition-colors border border-border"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Template CSV
        </button>
      </div>

      {!results && !loading && (
        <div className="glass-card p-12 text-center border-dashed border-2 border-border hover:border-blue-500/50 transition-colors">
          <UploadCloud className="w-16 h-16 mx-auto text-blue-400 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Upload Dataset</h2>
          <p className="text-muted-foreground mb-6">Drag and drop your CSV file here, or click to browse.</p>
          <input type="file" accept=".csv" onChange={handleFileChange} className="hidden" id="file-upload" />
          <label htmlFor="file-upload" className="cursor-pointer bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-md font-medium inline-block">
            {file ? file.name : "Select CSV File"}
          </label>
          
          {file && (
            <div className="mt-8">
              <button onClick={processFile} className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-md font-medium flex items-center mx-auto text-lg">
                <Activity className="w-5 h-5 mr-2" />
                Analyze Dataset
              </button>
            </div>
          )}
        </div>
      )}

      {loading && (
        <div className="glass-card p-16 text-center space-y-6">
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto" />
          <h2 className="text-2xl font-semibold text-blue-400 animate-pulse">{loadingStep}</h2>
          <p className="text-muted-foreground">SentinelGRC AI Risk Engine is evaluating the dataset...</p>
        </div>
      )}

      {results && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Assessment Results</h2>
            <button 
              onClick={handleDownloadReport}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md font-medium flex items-center transition-colors"
            >
              <FileText className="w-4 h-4 mr-2" />
              Generate Executive Report (PDF)
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="glass-card p-6 lg:col-span-1 space-y-6">
              <h3 className="text-lg font-semibold border-b border-border pb-2 flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2 text-blue-400" />
                Executive Summary
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Dataset Records:</span>
                  <span className="font-mono font-medium">{results.summary.dataset_records}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Critical Exceptions:</span>
                  <span className="font-mono font-bold text-red-400">{results.summary.critical_exceptions}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Expired Active:</span>
                  <span className="font-mono font-bold text-orange-400">{results.summary.expired_active_exceptions}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Exception Debt:</span>
                  <span className={`font-mono font-bold ${results.summary.exception_debt === 'High' ? 'text-red-400' : 'text-green-400'}`}>{results.summary.exception_debt}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Governance Score:</span>
                  <span className="font-mono font-bold text-blue-400">{results.summary.governance_score}/100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Financial Exposure:</span>
                  <span className="font-mono font-bold text-destructive">${results.summary.estimated_financial_exposure.toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-4 bg-blue-500/10 border border-blue-500/20 p-4 rounded-md">
                <p className="text-sm font-semibold text-blue-400 mb-1">Top Recommendation:</p>
                <p className="text-sm text-muted-foreground">{results.summary.top_recommendation}</p>
              </div>
            </div>

            <div className="glass-card p-6 lg:col-span-2">
              <h3 className="text-lg font-semibold border-b border-border pb-2 flex items-center mb-4">
                <Activity className="w-5 h-5 mr-2 text-cyan-400" />
                Auto-Generated Attack Path Topology
              </h3>
              <div className="h-[300px]">
                <ThreatTopology customData={results.processed_rows} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <div className="glass-card p-6 lg:col-span-1">
                <h3 className="text-lg font-semibold border-b border-border pb-2 flex items-center mb-4">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                  Instant Audit Readiness
                </h3>
                <div className="flex items-center justify-center mb-6">
                  <div className="text-5xl font-bold text-green-400">{results.audit_readiness.current_score}%</div>
                </div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">Issues Found</h4>
                <ul className="space-y-3">
                  {results.audit_readiness.issues_found.map((issue: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <AlertTriangle className="w-4 h-4 text-orange-400 mr-2 mt-0.5 shrink-0" />
                      <span className="text-sm">{issue}</span>
                    </li>
                  ))}
                </ul>
             </div>

             <div className="glass-card p-6 lg:col-span-2 overflow-auto h-[350px]">
               <h3 className="text-lg font-semibold border-b border-border pb-2 flex items-center mb-4 sticky top-0 bg-background/50 backdrop-blur-sm z-10">
                  <Database className="w-5 h-5 mr-2 text-purple-400" />
                  Processed Data (AI Appended)
                </h3>
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-secondary/30">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">System</th>
                      <th className="px-4 py-3">Risk Level</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">ML Anomaly Prob</th>
                      <th className="px-4 py-3 text-right">Justification Quality</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.processed_rows.map((row: any, i: number) => (
                      <tr key={i} className="border-b border-border/50 hover:bg-secondary/20">
                        <td className="px-4 py-3 font-mono">{row.id}</td>
                        <td className="px-4 py-3">{row.system_impacted}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.risk_level === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : row.risk_level === 'HIGH' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
                            {row.risk_level}
                          </span>
                        </td>
                        <td className="px-4 py-3">{row.status}</td>
                        <td className="px-4 py-3 text-right font-mono text-cyan-400">{(row.ml_anomaly_prob * 100).toFixed(1)}%</td>
                        <td className="px-4 py-3 text-right">
                          <span className={row.justification_quality === 'Poor' ? 'text-orange-400' : 'text-green-400'}>{row.justification_quality}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
          
          <div className="flex justify-center mt-8 pb-8">
            <button onClick={() => {setResults(null); setFile(null);}} className="text-muted-foreground hover:text-white underline">
              Upload another dataset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
