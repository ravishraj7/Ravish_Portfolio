import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';

export const Certifications = ({ data }: { data: string[] }) => {
  if (!data || data.length === 0) return null;

  return (
    <section id="certifications" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
          <Award className="text-white/50" />
          Certifications
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent" />
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4">
        {data.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center shrink-0">
              <Award size={18} className="text-white/60" />
            </div>
            <span className="text-sm font-medium text-white/80">{cert}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
