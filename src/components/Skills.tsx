import React from 'react';
import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';

export const Skills = ({ data }: { data: any[] }) => {
  return (
    <section id="skills" className="py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
          <Cpu className="text-white/50" />
          Skills
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent" />
      </motion.div>

      <div className="flex flex-wrap gap-3">
        {data.map((category, idx) => (
          <React.Fragment key={idx}>
            {category.items.map((skill: string, sIdx: number) => (
              <motion.div
                key={sIdx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: sIdx * 0.05 }}
                className="px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-sm font-medium hover:bg-white/[0.1] transition-colors cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
