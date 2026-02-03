"use client";
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "minhquan2007kt@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="py-8 border-t border-slate-800 bg-slate-950 text-center">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500">
          © {new Date().getFullYear()} <span className="text-white font-semibold">MinhQuanKT</span>. All rights reserved.
        </p>

        {/* Copy Mail Button */}
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-700 rounded-full hover:border-blue-500 hover:text-blue-400 transition-all active:scale-95 group"
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
          <span className="font-medium text-sm">
            {copied ? "Copied!" : "Copy Email"}
          </span>
        </button>
      </div>
    </footer>
  );
}