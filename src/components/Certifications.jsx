import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../data/certifications';
import { Award } from 'lucide-react';

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding bg-[#050816]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-primary font-medium tracking-widest uppercase mb-2">Achievements</h2>
          <h1 className="text-4xl md:text-5xl font-bold">Certifications.</h1>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass p-6 rounded-2xl flex items-center gap-4 border border-white/5 hover:border-primary/30 transition-all"
            >
              <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                <Award size={24} />
              </div>
              <p className="text-sm font-bold text-gray-200 leading-tight">{cert}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
