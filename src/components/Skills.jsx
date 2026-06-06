import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const SkillOrbsCanvas = lazy(() => import('./canvas/SkillOrbs'));

const Skills = () => {
  const mainTech = [
    { name: 'React', color: '#22d3ee' },
    { name: 'Flutter', color: '#38bdf8' },
    { name: 'Firebase', color: '#fbbf24' },
    { name: 'Python', color: '#60a5fa' },
    { name: 'FastAPI', color: '#34d399' },
    { name: 'AI', color: '#fb7185' },
  ];

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-primary font-medium tracking-widest uppercase mb-2">Technical</h2>
          <h1 className="text-4xl md:text-5xl font-bold mb-12">Skills.</h1>
          
          <div className="skill-orb-stage mb-20" data-canvas-wrap="skills-3d">
            <Suspense
              fallback={
                <div className="skill-orb-fallback">
                  {mainTech.map((tech, index) => (
                    <motion.span
                      key={tech.name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      style={{ '--skill-color': tech.color }}
                    >
                      {tech.name}
                    </motion.span>
                  ))}
                </div>
              }
            >
              <SkillOrbsCanvas technologies={mainTech} />
            </Suspense>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass p-8 rounded-3xl skill-group-card"
            >
              <h3 className="text-xl font-bold mb-6 text-gradient inline-block">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(168, 85, 247, 0.2)' }}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
