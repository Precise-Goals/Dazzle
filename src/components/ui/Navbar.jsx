'use client';

import Link from 'next/link';
import { LayoutGrid, BatteryCharging, Box, Globe, ChevronRight, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, setAuthModalOpen } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full bg-dark text-light border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side: Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl tracking-widest text-primary flex items-center gap-2">
              <BatteryCharging className="w-7 h-7" />
              DAZZLE
            </Link>
          </div>

          {/* Center links */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <LayoutGrid className="w-4 h-4" />
              Platform
            </Link>
            <Link href="#" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <BatteryCharging className="w-4 h-4" />
              Fleet APM
            </Link>
            <Link href="#" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <Box className="w-4 h-4" />
              Supply Chain
            </Link>
            <Link href="/about" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <Globe className="w-4 h-4" />
              About Us
            </Link>
          </div>

          {/* Right side: Command Center button */}
          <div className="flex items-center">
            {user ? (
              <button className="bg-slate-800 text-light font-bold text-sm px-5 py-2 rounded-full flex items-center gap-2 hover:bg-slate-700 transition-colors border border-slate-700">
                <User className="w-4 h-4 text-primary" />
                {user.displayName || user.email?.split('@')[0]}
              </button>
            ) : (
              <button 
                onClick={() => setAuthModalOpen(true)}
                className="bg-primary text-dark font-bold text-sm px-5 py-2 rounded-full flex items-center gap-2 hover:bg-yellow-400 transition-colors shadow-[0_0_15px_rgba(250,204,21,0.3)]"
              >
                Command Center
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
