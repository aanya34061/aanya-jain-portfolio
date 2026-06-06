import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050816] border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-gradient tracking-tighter mb-4">Aanya Jain.</h2>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Building the future with code and intelligence. Dedicated to creating impactful digital experiences.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-6">
              <a href="https://github.com/aanya34061" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-primary/20 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/aanya-jain-97917b24b/" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-primary/20 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:aanya040904@gmail.com" className="p-3 bg-white/5 rounded-xl hover:bg-primary/20 transition-colors">
                <Mail size={20} />
              </a>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="p-3 bg-gradient-to-r from-primary to-secondary rounded-xl shadow-lg shadow-primary/20"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Aanya Jain. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
