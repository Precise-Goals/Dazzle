'use client';

import { motion } from "framer-motion";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Target, Users, Map, ShieldAlert, Cpu } from "lucide-react";

const teamFalcons = [
  { name: "Sarthak Patil", role: "AI & Full-Stack Architect", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { name: "Prathamesh Kolhe", role: "Cloud Infrastructure", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { name: "Gaurav Chaudhari", role: "Data Science Lead", imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { name: "Jay Magar", role: "UI/UX & Product Strategy", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
];

const riskData = [
  { subject: 'Tier 1 Lithium', A: 120, fullMark: 150 },
  { subject: 'Tier 2 Cobalt', A: 98, fullMark: 150 },
  { subject: 'Geopolitics', A: 86, fullMark: 150 },
  { subject: 'Logistics Delay', A: 99, fullMark: 150 },
  { subject: 'ESG Compliance', A: 85, fullMark: 150 },
  { subject: 'Quality Drift', A: 65, fullMark: 150 },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-light">
      
      {/* 1. Hero / Mission */}
      <section className="relative w-full py-24 overflow-hidden flex flex-col items-center justify-center text-center px-4 bg-dark min-h-[60vh]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Laboratory/Manufacturing"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto z-10 animate-float">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 border border-primary/20 backdrop-blur-sm"
          >
            <Target className="w-4 h-4" />
            Our Mission
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            Bridging the 2030 EV <span className="text-primary">Adoption Gap</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed font-medium"
          >
            India registered over 2 million EVs in FY2025 (SIAM), yet commercial and industrial fleet penetration remains under 2.5%. 
            Despite TCO parity with diesel, the operational anxiety surrounding battery degradation and supply chain resilience holds the industry back. 
            Dazzle, orchestrated by <span className="text-white font-bold">Sarvam AI</span>, brings predictive intelligence to close this gap.
          </motion.p>
        </div>
      </section>

      {/* 2. Supply Chain Risk Heatmap */}
      <section className="w-full py-24 bg-light border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-alert/10 text-alert font-bold text-sm mb-6 border border-alert/20">
                <ShieldAlert className="w-4 h-4" />
                Risk Intelligence
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-dark tracking-tight mb-6">
                Multi-Tier Supplier Concentration
              </h2>
              <p className="text-lg text-dark/70 font-medium leading-relaxed mb-6">
                Our AI continuously maps and evaluates critical material sourcing—like Lithium and Cobalt—down to the tier-3 level. 
                By visualizing geopolitical instability, logistics delays, and ESG compliance drifts, Dazzle allows OEMs to preemptively reroute supply chains.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-dark font-semibold">
                  <div className="w-8 h-8 rounded-full bg-primary/20 text-yellow-700 flex items-center justify-center"><Cpu className="w-4 h-4" /></div>
                  Real-time Sarvam AI inference
                </li>
                <li className="flex items-center gap-3 text-dark font-semibold">
                  <div className="w-8 h-8 rounded-full bg-primary/20 text-yellow-700 flex items-center justify-center"><Map className="w-4 h-4" /></div>
                  Dynamic routing and supplier scoring
                </li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-center"
            >
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={riskData}>
                    <PolarGrid stroke="#E5E7EB" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#EF4444', color: '#fff', borderRadius: '12px' }}
                      itemStyle={{ color: '#EF4444', fontWeight: 'bold' }}
                    />
                    <Radar name="Risk Index" dataKey="A" stroke="#EF4444" strokeWidth={3} fill="#EF4444" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Team Falcons Showcase */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark/5 text-dark font-bold text-sm mb-6 border border-dark/10">
              <Users className="w-4 h-4" />
              Team Falcons
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-dark tracking-tight mb-4">
              The Architects Behind Dazzle
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamFalcons.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10, rotateX: 5, rotateY: 5, scale: 1.02 }}
                style={{ perspective: 1000 }}
                className="bg-light rounded-[2rem] overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] transition-all duration-300 border border-gray-100 group cursor-pointer"
              >
                <div className="h-72 overflow-hidden">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 text-center border-t-4 border-primary bg-white">
                  <h3 className="text-xl font-bold text-dark mb-1">{member.name}</h3>
                  <p className="text-sm font-semibold text-primary tracking-wide uppercase">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
