"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Portfolio Website",
    desc: "Trang web cá nhân được xây dựng bằng Next.js và Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    link: "#",
    github: "#"
  },
  {
    title: "E-commerce App",
    desc: "Mô hình sàn thương mại điện tử với tính năng giỏ hàng.",
    tags: ["React", "Redux", "Node.js"],
    link: "#",
    github: "#"
  },
  {
    title: "Task Manager",
    desc: "Ứng dụng quản lý công việc hằng ngày đơn giản và hiệu quả.",
    tags: ["Vue.js", "Firebase"],
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">My <span className="text-blue-500">Projects</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-all p-6 flex flex-col h-full shadow-lg"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-slate-400 mb-4 flex-grow">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs bg-slate-800 px-2 py-1 rounded text-blue-400">{tag}</span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.github} className="flex items-center gap-1 text-sm hover:text-blue-500 transition-colors"><Github size={16}/> Code</a>
                <a href={project.link} className="flex items-center gap-1 text-sm hover:text-blue-500 transition-colors"><ExternalLink size={16}/> Demo</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}