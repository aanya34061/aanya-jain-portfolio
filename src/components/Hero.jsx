import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download, Mail, Phone } from 'lucide-react';

const TechSphereCanvas = lazy(() => import('./canvas/TechSphere'));

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-hero relative overflow-hidden">
      <div className="hero-ambient-layer" aria-hidden="true" />

      <div className="section-padding pt-32 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between z-10 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left flex-1"
        >
          <h2 className="text-xl md:text-2xl font-medium text-primary mb-4">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tighter">
            Aanya Jain
          </h1>
          
          <div className="text-2xl md:text-4xl font-semibold mb-8 h-12">
            <span className="text-gray-400">I am a </span>
            <TypeAnimation
              sequence={[
                'Full-Stack Developer',
                2000,
                'React Developer',
                2000,
                'Mobile App Developer',
                2000,
                'AI/ML Enthusiast',
                2000,
                'Project Coordinator',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-gradient"
              repeat={Infinity}
            />
          </div>

          <p className="max-w-xl text-gray-400 text-lg mb-10 leading-relaxed">
            I build scalable web and mobile applications, AI-powered platforms, and user-focused digital products across education, healthcare, media, automation, and business domains.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full font-bold text-white shadow-lg shadow-primary/25"
            >
              View Projects
            </motion.a>
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-full font-bold text-white flex items-center gap-2"
            >
              <Download size={20} /> Download Resume
            </motion.a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-primary" />
              <span>aanya040904@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-secondary" />
              <span>+91 8349330770</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 w-full flex justify-center items-center"
        >
          <div className="hero-visual-shell w-full max-w-[680px]">
            <Suspense
              fallback={
                <div className="hero-3d-fallback" aria-hidden="true">
                  <motion.span animate={{ opacity: [0.25, 0.8, 0.25] }} transition={{ duration: 1.8, repeat: Infinity }} />
                  <motion.span animate={{ opacity: [0.7, 0.28, 0.7] }} transition={{ duration: 2.1, repeat: Infinity }} />
                  <motion.span animate={{ opacity: [0.35, 0.9, 0.35] }} transition={{ duration: 2.4, repeat: Infinity }} />
                </div>
              }
            >
              <TechSphereCanvas />
            </Suspense>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-primary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
