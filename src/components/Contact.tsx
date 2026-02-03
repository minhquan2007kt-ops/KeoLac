"use client";
import { Mail, Phone, MapPin, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">Contact <span className="text-blue-500">Me</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          
          <a href="mailto:minhquan2007kt@gmail.com" className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-2xl hover:bg-slate-800 transition-colors group cursor-pointer border border-transparent hover:border-blue-500">
            <div className="p-4 bg-blue-500/10 rounded-full text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <Mail />
            </div>
            <div>
              <p className="text-sm text-slate-400">Email</p>
              <p className="font-medium break-all">minhquan2007kt@gmail.com</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-2xl hover:bg-slate-800 transition-colors group border border-transparent hover:border-green-500">
            <div className="p-4 bg-green-500/10 rounded-full text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
              <Phone />
            </div>
            <div>
              <p className="text-sm text-slate-400">Phone</p>
              <p className="font-medium">+84 123 456 789</p>
            </div>
          </div>

          <a href="https://facebook.com/minhquankt" target="_blank" className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-2xl hover:bg-slate-800 transition-colors group border border-transparent hover:border-blue-700">
            <div className="p-4 bg-blue-700/10 rounded-full text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-colors">
              <Facebook />
            </div>
            <div>
              <p className="text-sm text-slate-400">Facebook</p>
              <p className="font-medium">Minh Quân</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-2xl hover:bg-slate-800 transition-colors group border border-transparent hover:border-red-500">
            <div className="p-4 bg-red-500/10 rounded-full text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <MapPin />
            </div>
            <div>
              <p className="text-sm text-slate-400">Location</p>
              <p className="font-medium">Vietnam</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}