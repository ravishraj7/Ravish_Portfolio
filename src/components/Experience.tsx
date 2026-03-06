import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

export const Experience = ({ data }: { data: any[] }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
          <Briefcase className="text-white/50" />
          Experience
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent" />
      </motion.div>

      <div className="space-y-4">
        {data.map((job, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group rounded-2xl bg-white/[0.03] border border-white/[0.05] overflow-hidden hover:bg-white/[0.05] transition-colors"
          >
            <button
              onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
              className="w-full text-left p-6 flex items-start justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold mb-1">{job.role}</h3>
                <div className="text-white/60 font-medium">{job.company}</div>
                <div className="text-sm text-white/40 mt-2 flex items-center gap-4">
                  <span>{job.dates}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span>{job.location}</span>
                </div>
              </div>
              <div className="text-white/40 group-hover:text-white/80 transition-colors">
                {expandedIndex === idx ? <ChevronUp /> : <ChevronDown />}
              </div>
            </button>

            <AnimatePresence>
              {expandedIndex === idx && job.bullets && job.bullets.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-white/70 space-y-3">
                    {job.bullets.map((bullet: string, bIdx: number) => (
                      <div key={bIdx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 shrink-0" />
                        <p className="leading-relaxed">{bullet}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
