import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export const Education = ({ data }: { data: any[] }) => {
  return (
    <section id="education" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
          <GraduationCap className="text-white/50" />
          Education
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {data.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.05]"
          >
            <h3 className="text-lg font-semibold mb-2">{edu.degree}</h3>
            <div className="text-white/60 mb-4">{edu.institution}</div>
            <div className="inline-block px-3 py-1 rounded-full bg-white/[0.05] text-xs font-medium text-white/60">
              {edu.dates}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
