import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Page Not Found | Prasoon Sharma',
  description: 'The requested transmission or page does not exist on this terminal.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0C0709] text-[#FAF7F2] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#5A0F1C]/20 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[320px] h-[320px] bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-md w-full text-center space-y-6 glass-panel-elevated p-8 sm:p-10 rounded-2xl border border-[#D4AF37]/25 shadow-2xl relative z-10">
        <div className="w-14 h-14 rounded-full bg-[#150D11] border border-[#D4AF37]/40 flex items-center justify-center mx-auto text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Compass className="w-7 h-7 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-[#D4AF37] uppercase tracking-widest block">
            404 • TRANSMISSION NOT FOUND
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FAF7F2]">
            Chapter Unavailable
          </h1>
          <p className="text-sm text-[#F5E6D3]/75 font-light leading-relaxed">
            The page or route you requested cannot be located. Return to the main terminal to explore operations, supply chain architecture, and SwadDesh leadership.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#5A0F1C] to-[#7C1729] hover:from-[#7C1729] hover:to-[#5A0F1C] text-[#FAF7F2] font-mono text-xs tracking-wider border border-[#D4AF37]/35 hover:border-[#D4AF37] transition-all shadow-[0_0_20px_rgba(90,15,28,0.4)]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>RETURN TO TERMINAL</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
