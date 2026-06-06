import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const ProjectCard = ({ project }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 24, mass: 0.4 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 24, mass: 0.4 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['9deg', '-9deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-9deg', '9deg']);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const handleChange = (event) => setCanTilt(event.matches);

    setCanTilt(media.matches);
    media.addEventListener('change', handleChange);

    return () => media.removeEventListener('change', handleChange);
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt || reduceMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    e.currentTarget.style.setProperty('--glow-x', `${mouseX}px`);
    e.currentTarget.style.setProperty('--glow-y', `${mouseY}px`);
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      className="project-card-perspective"
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 18 }}
      transition={{ duration: 0.32 }}
    >
      <motion.article
      style={{
        rotateX: canTilt && !reduceMotion ? rotateX : 0,
        rotateY: canTilt && !reduceMotion ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={canTilt && !reduceMotion ? { y: -7 } : undefined}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className="project-card-3d glass rounded-3xl overflow-hidden group border border-white/5 hover:border-primary/50 transition-colors relative"
      >
      <div 
        style={{ transform: canTilt && !reduceMotion ? 'translateZ(44px)' : 'none', transformStyle: 'preserve-3d' }}
        className="p-8"
      >
        <div className="flex items-start mb-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map(tag => (
              <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold tracking-wider uppercase text-primary">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-3 mb-8 leading-relaxed">
          {project.description}
        </p>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </motion.article>
    </motion.div>
  );
};

export default ProjectCard;
