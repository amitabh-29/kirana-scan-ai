import React, { useState } from 'react';
import { Upload, Activity, ShieldCheck, MapPin, BarChart3, AlertTriangle, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
const App = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [step, setStep] = useState(0);

  const simulationSteps = [
    "Validating GPS coordinates against regional catchment norms...",
    "Analyzing interior images for Shelf Density Index (SDI)...",
    "Calculating SKU Diversity Score across product categories...",
    "Correlating Geo-Spatial footfall proxies with shelf stock...",
    "Performing consistency checks to detect 'stock-stuffing' fraud..."
  ];

  const handleStartAnalysis = () => {
    setAnalyzing(true);
    setAnalysisComplete(false);
    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < simulationSteps.length - 1) {
        currentStep++;
        setStep(currentStep);
      } else {
        clearInterval(interval);
        setAnalysisComplete(true);
        setAnalyzing(false);

        // --- NEW: CONNECTING TO YOUR LIVE RENDER BACKEND ---
        const BACKEND_URL = "https://kirana-backend-0kz3.onrender.com/api/status";
        
        axios.get(BACKEND_URL)
          .then(response => {
            console.log("Full-Stack Connection Success:", response.data);
            alert("Backend Verified: " + response.data);
          })
          .catch(error => {
            console.error("Backend Connection Error:", error);
            alert("Note: Backend is waking up from sleep. Please wait 30 seconds and try again.");
          });
        // ---------------------------------------------------
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
      {/* Financial Branding Header */}
      <nav className="bg-[#004a99] text-white p-4 shadow-xl flex justify-between items-center px-8">
        <div className="flex items-center gap-3">
          <Activity size={28} className="text-blue-300" />
          <h1 className="text-2xl font-black tracking-tight uppercase">Kirana-Scan AI</h1>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-bold opacity-90 uppercase tracking-widest">
          <span>TenzorX 2026 Portal</span>
          <div className="h-4 w-px bg-blue-400" />
          <span>Team: Techies</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-8 space-y-8">
        {/* Step 1: Mandatory Onboarding Form */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-6 border-b pb-4 border-slate-100">
            <ShieldCheck className="text-[#004a99]" size={24} />
            <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Merchant Onboarding</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Store Name</label>
              <input type="text" placeholder="e.g. Gupta General Store" className="w-full p-4 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-[#004a99] outline-none font-medium transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Owner Name</label>
              <input type="text" placeholder="Amitabh Chaturvedi" className="w-full p-4 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-[#004a99] outline-none font-medium transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GPS Coordinates</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 text-slate-400" size={20} />
                <input type="text" placeholder="28.6139° N, 77.2090° E" className="w-full p-4 pl-12 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-[#004a99] outline-none font-medium transition-all text-sm" />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Step 2: Multi-Image Uploader (Mandatory 3-5 images) */}
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Upload size={16} /> Visual Proxy Data Capture
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {['Interior Shelves', 'Counter Area', 'Exterior Storefront', 'Stock Inventory'].map((label) => (
                <div key={label} className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-blue-50 hover:border-[#004a99] transition-all cursor-pointer group h-40">
                  <Upload size={24} className="text-slate-400 group-hover:text-[#004a99]" />
                  <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">{label}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={handleStartAnalysis}
              disabled={analyzing}
              className={`w-full mt-6 py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg ${analyzing ? 'bg-slate-200 text-slate-400' : 'bg-[#004a99] text-white hover:bg-blue-800 active:scale-[0.98]'}`}
            >
              {analyzing ? 'Analysis in Progress...' : 'Run Remote Underwriting'}
            </button>
          </section>

          {/* AI Terminal Simulation */}
          <section className="bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-800">
            <div className="bg-[#1e293b] p-4 flex justify-between items-center border-b border-slate-800">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">AI Underwriting Feed</span>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              </div>
            </div>
            <div className="p-8 font-mono text-sm space-y-4 flex-grow">
              {!analyzing && !analysisComplete ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-600 italic gap-4">
                   <div className="w-12 h-12 border-4 border-slate-800 border-t-slate-700 rounded-full animate-spin" />
                   Waiting for merchant data stream...
                </div>
              ) : (
                <div className="space-y-3">
                  {simulationSteps.slice(0, step + 1).map((s, i) => (
                    <div key={i} className="flex gap-3 items-start animate-in fade-in slide-in-from-left-4 duration-500">
                      <span className="text-blue-900 font-bold">0{i+1}</span>
                      <span className={i === step && !analysisComplete ? "text-blue-100 font-bold" : "text-blue-600"}>{s}</span>
                      {i < step || analysisComplete ? <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 ml-auto" /> : null}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Step 3: The Underwriting Scorecard (Range-based estimates) */}
        {analysisComplete && (
          <section className="bg-white p-10 rounded-3xl shadow-2xl border-t-[12px] border-[#004a99] animate-in zoom-in slide-in-from-bottom-12 duration-1000">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
              <div>
                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Underwriting Scorecard</h3>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em] mt-1">Validated Credit Assessment [Kirana-Scan v1.0]</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 p-4 px-8 rounded-2xl flex items-center gap-4">
                <div className="text-right">
                  <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest leading-none">Confidence</div>
                  <div className="text-2xl font-black text-[#004a99]">0.88</div>
                </div>
                <Activity size={32} className="text-[#004a99]" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Daily Sales (Range)</span>
                <div className="text-2xl font-black text-slate-800 mt-2 italic font-mono">₹6,000 – ₹9,000</div>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Monthly Revenue</span>
                <div className="text-2xl font-black text-slate-800 mt-2 italic font-mono">₹1.8L – ₹2.7L</div>
              </div>
              <div className="p-6 bg-red-50 rounded-2xl border border-red-100 flex flex-col justify-center transition-all">
                <span className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <AlertTriangle size={14} /> Risk Flags
                </span>
                <div className="text-sm font-black text-red-700 mt-2 uppercase tracking-tighter italic">Inventory/Footfall Mismatch</div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100 flex gap-4">
              <button className="flex-grow bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-emerald-700 transition-all uppercase tracking-widest text-sm shadow-emerald-200 active:scale-95">
                Generate Pre-Approval Offer
              </button>
              <button className="px-8 border-2 border-slate-200 text-slate-400 font-black py-5 rounded-2xl hover:bg-slate-50 transition-all uppercase tracking-widest text-[10px]">
                Request Verification
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;