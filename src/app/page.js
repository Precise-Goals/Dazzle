import { BatteryCharging, Globe, ChevronRight, Mic, ShieldAlert, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-light">
      {/* 1. Hero Section */}
      <section className="relative w-full py-24 lg:py-32 overflow-hidden flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-200/50 via-light to-light"></div>
        <div className="relative max-w-5xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-yellow-700 font-bold text-sm mb-8 border border-primary/20 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Enterprise Grade AI
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-dark tracking-tight mb-6 leading-tight">
            AI Command Center for Industrial <br className="hidden md:block"/> EV Supply Chain & Asset Intelligence
          </h1>
          
          <p className="text-xl md:text-2xl text-dark/70 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            Accelerating Net Zero by closing the operational gap in EV fleet management and battery traceability.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-primary text-dark font-black text-lg rounded-full flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] hover:-translate-y-1">
              Launch APM Dashboard
              <ChevronRight className="w-6 h-6" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-dark text-dark font-black text-lg rounded-full flex items-center justify-center gap-2 hover:bg-dark hover:text-white transition-all">
              View Architecture
            </button>
          </div>
        </div>
      </section>

      {/* 2. Market Context Section */}
      <section className="w-full py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold tracking-widest text-dark/40 uppercase">The Industrial Bottleneck</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="flex flex-col items-center text-center p-6">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600 mb-6">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-5xl font-black text-dark mb-3">2M+</h3>
              <p className="text-dark/70 font-semibold text-lg">EVs registered in FY2025</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-alert/10 text-alert mb-6">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-5xl font-black text-alert mb-3">&lt;2.5%</h3>
              <p className="text-dark/70 font-semibold text-lg">Industrial Fleet Penetration</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-yellow-700 mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-5xl font-black text-dark mb-3">Parity</h3>
              <p className="text-dark/70 font-semibold text-lg">TCO Achieved vs. Diesel</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Grid */}
      <section className="w-full py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black text-dark tracking-tight mb-4">
              Core AI Modules
            </h2>
            <p className="text-xl text-dark/60 max-w-2xl font-medium">
              State-of-the-art specialized agents designed for scale, resilience, and actionable intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-dark text-primary mb-8 group-hover:scale-110 transition-transform duration-300">
                <BatteryCharging className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">EV Asset Performance Management (APM)</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Predictive AI monitoring of battery State of Health (SoH), thermal events, and charge cycles to forecast degradation and trigger maintenance.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-dark mb-8 group-hover:scale-110 transition-transform duration-300">
                <Mic className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Voice-Enabled Shop Floor QA</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Powered by Sarvam AI. Voice-logging for quality inspectors using code-mixed languages to track cell voltage anomalies and trace defects seamlessly.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-alert/10 text-alert mb-8 group-hover:scale-110 transition-transform duration-300">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Supply Chain Traceability</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Multi-agent mapping of supplier concentration risks and incoming battery cell inspection data. Securing critical Lithium and Cobalt sourcing.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-dark text-white mb-8 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Net Zero Carbon Tracker</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Geospatial dashboard tracking Scope 1 emission reductions route-by-route against strict corporate Net Zero mandates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
