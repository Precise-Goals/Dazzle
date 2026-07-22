'use client';

import { BatteryCharging, Globe, ChevronRight, Mic, ShieldAlert, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";
import CursorGrid from "@/components/ui/CursorGrid";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const batteryData = [
  { cycle: 0, lfp: 100, nmc: 100 },
  { cycle: 200, lfp: 98, nmc: 95 },
  { cycle: 400, lfp: 95, nmc: 88 },
  { cycle: 600, lfp: 91, nmc: 80 },
  { cycle: 800, lfp: 87, nmc: 71 },
  { cycle: 1000, lfp: 82, nmc: 60 },
];

const emissionData = [
  { route: 'Mumbai-Pune', scope1: 120, scope3: 45, reduction: 65 },
  { route: 'Delhi-Agra', scope1: 200, scope3: 80, reduction: 45 },
  { route: 'Bangalore-Chennai', scope1: 150, scope3: 50, reduction: 55 },
  { route: 'Ahmedabad-Surat', scope1: 90, scope3: 30, reduction: 75 },
];

export default function Home() {
  const { user, setAuthModalOpen } = useAuth();
  const router = useRouter();

  const handleCtaClick = () => {
    if (user) {
      router.push('/apm');
    } else {
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-light">
      {/* 1. Hero Section */}
      <section className="relative w-full py-24 lg:py-32 overflow-hidden flex flex-col items-center justify-center text-center px-4 min-h-[90vh]">
        
        {/* Background Image & Mask */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Industrial EV Fleet"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/95 to-light mix-blend-normal"></div>
        </div>
        
        <div className="absolute inset-0 z-0 mix-blend-screen opacity-50">
          <CursorGrid
            color="#FACC15"
            cellSize={80}
            radius={200}
            falloff="sharp"
            maxOpacity={0.8}
          />
        </div>
        
        <div className="relative max-w-5xl mx-auto z-10 flex flex-col items-center mt-10">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 text-primary font-bold text-sm mb-8 border border-primary/20 shadow-lg backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Battery SoH Efficiency +18.4%
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
            className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight drop-shadow-2xl"
          >
            AI Command Center for Industrial <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">EV Supply Chain</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-medium drop-shadow-md"
          >
            Accelerating Net Zero by closing the operational gap in EV fleet management and battery traceability.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={handleCtaClick} className="w-full sm:w-auto px-8 py-4 bg-primary text-dark font-black text-lg rounded-full flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] hover:-translate-y-1">
              Explore Live APM Command Center
              <ChevronRight className="w-6 h-6" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900/50 backdrop-blur-md border border-slate-600 text-white font-black text-lg rounded-full flex items-center justify-center gap-2 hover:bg-white hover:text-dark transition-all">
              View Architecture
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Dashboards (Recharts) */}
      <section className="w-full py-24 bg-light border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black text-dark tracking-tight mb-4">
              Data-Driven Fleet Intelligence
            </h2>
            <p className="text-xl text-dark/60 max-w-2xl font-medium">
              Real-time telemetry and predictive models ensuring maximum ROI on your EV assets.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Chart 1 */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
            >
              <h3 className="text-xl font-bold text-dark mb-6 flex items-center gap-2">
                <BatteryCharging className="w-6 h-6 text-primary" />
                Battery Degradation: LFP vs NMC
              </h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={batteryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorLfp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FACC15" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#FACC15" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorNmc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0F172A" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0F172A" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="cycle" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#FACC15', color: '#fff', borderRadius: '12px' }}
                      itemStyle={{ color: '#FACC15', fontWeight: 'bold' }}
                      labelStyle={{ color: '#94A3B8' }}
                    />
                    <Legend iconType="circle" />
                    <Area type="monotone" dataKey="lfp" name="LFP SoH %" stroke="#FACC15" strokeWidth={3} fillOpacity={1} fill="url(#colorLfp)" />
                    <Area type="monotone" dataKey="nmc" name="NMC SoH %" stroke="#0F172A" strokeWidth={3} fillOpacity={1} fill="url(#colorNmc)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Chart 2 */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
            >
              <h3 className="text-xl font-bold text-dark mb-6 flex items-center gap-2">
                <Globe className="w-6 h-6 text-green-500" />
                Carbon Offset across Freight Routes
              </h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={emissionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="route" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{fill: '#F8FAFC'}}
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#10B981', color: '#fff', borderRadius: '12px' }}
                      itemStyle={{ fontWeight: 'bold' }}
                      labelStyle={{ color: '#94A3B8' }}
                    />
                    <Legend iconType="circle" />
                    <Bar dataKey="scope1" name="Scope 1 (tCO2e)" stackId="a" fill="#0F172A" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="scope3" name="Scope 3 (tCO2e)" stackId="a" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Features Grid */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-dark tracking-tight mb-4">
              Core AI Modules
            </h2>
            <p className="text-xl text-dark/60 max-w-2xl mx-auto font-medium">
              State-of-the-art specialized agents designed for scale, resilience, and actionable intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-light rounded-[2rem] p-10 shadow-sm border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-dark text-primary mb-8 group-hover:scale-110 transition-transform duration-300">
                <BatteryCharging className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">EV Asset Performance Management (APM)</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Predictive AI monitoring of battery State of Health (SoH), thermal events, and charge cycles to forecast degradation and trigger maintenance.
              </p>
            </div>

            <div className="bg-light rounded-[2rem] p-10 shadow-sm border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-dark mb-8 group-hover:scale-110 transition-transform duration-300">
                <Mic className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Voice-Enabled Shop Floor QA</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Powered by Sarvam AI. Voice-logging for quality inspectors using code-mixed languages to track cell voltage anomalies and trace defects seamlessly.
              </p>
            </div>
            
            <div className="bg-light rounded-[2rem] p-10 shadow-sm border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-alert/10 text-alert mb-8 group-hover:scale-110 transition-transform duration-300">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Supply Chain Traceability</h3>
              <p className="text-dark/70 leading-relaxed font-medium text-lg">
                Multi-agent mapping of supplier concentration risks and incoming battery cell inspection data. Securing critical Lithium and Cobalt sourcing.
              </p>
            </div>

            <div className="bg-light rounded-[2rem] p-10 shadow-sm border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group">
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
  );
}
