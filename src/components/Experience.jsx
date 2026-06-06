import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/experience';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-[#050816]/95 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-primary font-medium tracking-widest uppercase mb-2">My Journey</h2>
          <h1 className="text-4xl md:text-5xl font-bold">Experience.</h1>
        </motion.div>

        <div className="timeline-track relative ml-4 md:ml-0">
          <motion.div
            className="timeline-energy-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-12 ml-8 relative"
            >
              <motion.div
                className="timeline-node absolute -left-[41px] top-0 p-2 bg-[#050816] border-2 border-primary rounded-full z-10"
                whileInView={{
                  boxShadow: [
                    '0 0 0 0 rgba(168, 85, 247, 0.4)',
                    '0 0 0 12px rgba(168, 85, 247, 0)',
                    '0 0 0 0 rgba(168, 85, 247, 0)',
                  ],
                }}
                viewport={{ once: false }}
                transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.18 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Briefcase size={16} className="text-primary" />
                </motion.div>
                
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md -z-10 animate-pulse" />
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5, rotateX: 2, rotateY: -2 }}
                className="glass p-8 rounded-3xl relative overflow-hidden group hover:border-primary/30 transition-all timeline-card"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
                
                <span className="text-sm font-medium text-primary mb-2 block">
                  {exp.duration}
                </span>
                <h3 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{exp.role}</h3>
                <h4 className="text-lg text-secondary font-medium mb-4">{exp.company}</h4>
                
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-gray-400 text-sm flex gap-3">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
