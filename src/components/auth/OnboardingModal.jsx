'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, Mail, Phone, Briefcase, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const DESIGNATION_TAGS = [
  "Fleet Manager",
  "EV Battery Engineer",
  "OEM Supply Chain Lead",
  "Sustainability Officer",
  "Operations Executive"
];

export default function OnboardingModal() {
  const { user, isOnboardingModalOpen, saveOnboardingProfile, logout } = useAuth();
  
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [designations, setDesignations] = useState([]);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pre-fill name from Google Auth if available
  useEffect(() => {
    if (user?.displayName && !fullName) {
      setFullName(user.displayName);
    }
  }, [user, fullName]);

  const toggleDesignation = (tag) => {
    setDesignations(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (designations.length === 0) {
      setError('Please select at least one designation.');
      return;
    }
    
    setError('');
    setLoading(true);
    try {
      await saveOnboardingProfile({
        fullName,
        phone,
        designations,
        description
      });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOnboardingModalOpen && (
        <>
          {/* Unclosable backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[60]"
          />
          <div className="fixed inset-0 flex items-center justify-center z-[60] p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-slate-900 border border-slate-700/50 shadow-2xl rounded-2xl w-full max-w-2xl overflow-hidden my-8"
            >
              {/* Header */}
              <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900/50">
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <CheckCircle2 className="text-primary w-6 h-6" />
                    Complete Your Profile
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">Set up your Dazzle command center identity.</p>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-400 hover:text-red-400 transition-colors rounded-full hover:bg-slate-800 border border-transparent hover:border-red-500/30"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <User className="h-5 w-5 text-slate-500" />
                        </div>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                          placeholder="Jane Doe"
                        />
                      </div>
                    </div>

                    {/* Email (Disabled) */}
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                      <div className="relative opacity-60 cursor-not-allowed">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-slate-500" />
                        </div>
                        <input
                          type="email"
                          disabled
                          value={user?.email || ''}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-slate-500" />
                      </div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  {/* Designations (Multi-select) */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary" />
                      Designation Tags <span className="text-slate-500 text-xs font-normal">(Select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {DESIGNATION_TAGS.map((tag) => {
                        const isSelected = designations.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleDesignation(tag)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                              isSelected 
                                ? 'bg-primary/10 border-primary text-primary shadow-[0_0_10px_rgba(250,204,21,0.2)]' 
                                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Profile Description</label>
                    <textarea
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                      placeholder="Briefly describe your role and objectives within the EV supply chain..."
                    />
                  </div>

                  {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <p className="text-sm text-red-400">{error}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-slate-800">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 px-4 bg-primary text-dark font-extrabold text-lg rounded-xl hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-slate-900 transition-all flex justify-center items-center gap-2 disabled:opacity-70 shadow-[0_0_20px_rgba(250,204,21,0.2)]"
                    >
                      {loading ? (
                        <div className="w-6 h-6 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
                      ) : (
                        'Enter Command Center'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
