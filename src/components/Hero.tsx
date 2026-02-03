"use client";
import { motion } from "framer-motion";
import { Github, Facebook, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase mb-2">Hello World, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 text-transparent bg-clip-text">
            Minh Quan
          </h1>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Một chàng trai đam mê công nghệ thông tin. Tôi chuyên xây dựng các ứng dụng web hiệu suất cao và giao diện đẹp mắt. Luôn tìm tòi và học hỏi những công nghệ mới nhất.
          </p>
          
          <div className="flex gap-4 justify-center md:justify-start">
             {/* Social Links */}
            <a href="https://facebook.com" target="_blank" className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 transition-all hover:-translate-y-1">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="mailto:minhquan2007kt@gmail.com" className="p-3 bg-slate-800 rounded-full hover:bg-red-500 transition-all hover:-translate-y-1">
              <Mail className="w-6 h-6" />
            </a>
            <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-slate-600 transition-all hover:-translate-y-1">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        {/* Avatar Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            {/* Thay link ảnh của bạn vào src bên dưới */}
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=MinhQuan" 
              alt="Avatar" 
              className="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}