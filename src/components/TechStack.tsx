"use client";
import { motion } from "framer-motion";

const skills = [
  "JavaScript", "TypeScript", "React", "Next.js", 
  "Tailwind CSS", "Node.js", "Git", "HTML5/CSS3", "C++", "Python"
];

export default function TechStack() {
  return (
    <section id="stack" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Tech <span className="text-blue-500">Stack</span></h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="px-6 py-3 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:text-blue-400 transition-colors cursor-default shadow-lg"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}