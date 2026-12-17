import React from 'react';
import { Shield } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-indigo-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-slate-900">
            TokenTrim
          </span>
          {/* <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
            by Meterline
          </span> */}
        </div>

        <div className="hidden items-center gap-4 sm:flex">
          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <Shield className="h-3.5 w-3.5" />
            {/* <span>Deterministic Math • Zero Lock-in</span> */}
          </div>
        </div>
      </div>
    </nav>
  );
};
