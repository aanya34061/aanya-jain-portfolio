import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/education';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-secondary font-medium tracking-widest uppercase mb-2">Qualifications</h2>
          <h1 className="text-4xl md:text-5xl font-bold">Education.</h1>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl flex flex-col md:flex-row gap-6 items-start md:items-center"
            >
              <div className="p-4 bg-secondary/10 rounded-2xl text-secondary">
                <GraduationCap size={32} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <span className="text-sm font-medium text-secondary bg-secondary/5 px-4 py-1 rounded-full border border-secondary/20">
                    {edu.duration}
                  </span>
                </div>
                <h4 className="text-gray-300 font-medium mb-2">{edu.institution}</h4>
                <p className="text-primary font-bold">{edu.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
