import React from 'react';
import { motion } from 'motion/react';
import { Download, ChevronDown, MapPin, Mail, Phone, Linkedin } from 'lucide-react';

export const Hero = ({ data }: { data: any }) => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
          {data.name}
        </h1>
        <h2 className="text-xl md:text-2xl text-white/60 font-medium mb-8">
          {data.title}
        </h2>
        
        <p className="text-lg text-white/80 max-w-2xl leading-relaxed mb-10">
          {data.summary}
        </p>

        <div className="flex flex-wrap gap-4 mb-12 text-sm text-white/60">
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{data.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={16} />
            <a href={`mailto:${data.email}`} className="hover:text-white transition-colors">{data.email}</a>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span>{data.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Linkedin size={16} />
            <a href={`https://${data.links.LinkedIn}`} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#experience"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors"
          >
            View Experience
            <ChevronDown size={18} className="ml-2" />
          </a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center justify-center px-6 py-3 bg-white/10 text-white font-medium rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10"
          >
            Download Resume
            <Download size={18} className="ml-2" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
