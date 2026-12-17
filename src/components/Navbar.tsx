import React, { useState, useEffect } from 'react';
import { Shield, ChevronRight } from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  onOpenAuth: (role?: UserRole, isRegister?: boolean) => void;
  onNavigateSection?: (sectionId: string) => void;
  seniorMode?: boolean;
  onToggleSeniorMode?: () => void;
  onOpenPortal?: (role: UserRole) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  onNavigateSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="brand-logo"
            onClick={() => onNavigateSection && onNavigateSection('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/25 group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="flex items-center">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 font-['Outfit',sans-serif]">
                ELDER<span className="text-amber-500 font-black">GUARD</span>
              </span>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Login Button */}
            <button
              id="nav-login-btn"
              onClick={() => onOpenAuth()}
              className="px-4 py-2 text-sm font-black text-slate-950 hover:bg-slate-100 rounded-xl transition-all cursor-pointer border border-slate-300"
            >
              Login
            </button>

            {/* Get Started Button */}
            <button
              id="nav-get-started-btn"
              onClick={() => onOpenAuth(undefined, true)}
              className="px-4.5 py-2 text-sm font-black text-white bg-slate-950 hover:bg-slate-800 active:bg-black rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer border border-slate-950"
            >
              <span>Get Started</span>
              <ChevronRight className="w-4 h-4 text-white stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

