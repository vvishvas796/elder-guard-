import React from 'react';
import { Shield } from 'lucide-react';
import { UserRole } from '../types';

interface FooterProps {
  onOpenAuth: (role?: UserRole, isRegister?: boolean) => void;
  onOpenPortal: (role: UserRole) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAuth,
  onOpenPortal,
}) => {
  return (
    <footer className="bg-amber-50/50 text-slate-600 border-t border-amber-200/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Brief Description */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-slate-950 shadow-xs font-bold">
              <Shield className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
                ELDER<span className="text-amber-500 font-black">GUARD</span>
              </span>
              <p className="text-xs text-slate-500">
                Connected senior healthcare and safety ecosystem.
              </p>
            </div>
          </div>

          {/* Quick Access Links */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-700 font-medium">
            <button
              onClick={() => onOpenPortal('senior')}
              className="hover:text-amber-700 transition-colors cursor-pointer font-semibold"
            >
              Senior Portal
            </button>
            <button
              onClick={() => onOpenPortal('caregiver')}
              className="hover:text-amber-700 transition-colors cursor-pointer font-semibold"
            >
              Caregiver Portal
            </button>
            <button
              onClick={() => onOpenPortal('doctor')}
              className="hover:text-amber-700 transition-colors cursor-pointer font-semibold"
            >
              Doctor View
            </button>
            <button
              onClick={() => onOpenAuth()}
              className="hover:text-amber-700 text-slate-900 font-bold transition-colors cursor-pointer bg-amber-100/80 px-2.5 py-1 rounded-md border border-amber-300/80"
            >
              Account Login
            </button>
          </div>

          {/* Copyright */}
          <div className="text-xs text-slate-400">
            © 2026 ElderGuard. All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  );
};
