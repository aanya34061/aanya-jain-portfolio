import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Cpu, Layout } from 'lucide-react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      title: 'Full-Stack Development',
      icon: <Code2 className="text-primary" size={40} />,
      description: 'Building scalable web applications using modern technologies.'
    },
    {
      title: 'Mobile App Development',
      icon: <Smartphone className="text-secondary" size={40} />,
      description: 'Creating cross-platform mobile apps with Flutter and React Native.'
    },
    {
      title: 'AI/ML & Prompt Engineering',
      icon: <Cpu className="text-primary" size={40} />,
      description: 'Developing AI-powered solutions and optimizing LLM interactions.'
    },
    {
      title: 'Project Coordination',
      icon: <Layout className="text-secondary" size={40} />,
      description: 'Managing project lifecycles and cross-functional team collaboration.'
    }
  ];

  const stats = [
    { label: 'Projects Completed', value: 14, suffix: '+' },
    { label: 'Experience Years', value: 3, suffix: '+' },
    { label: 'Skills Mastered', value: 25, suffix: '+' },
    { label: 'Certifications', value: 4, suffix: '' },
  ];

  return (
    <section id="about" className="section-padding bg-[#050816]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-primary font-medium tracking-widest uppercase mb-2">Introduction</h2>
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Overview.</h1>
          <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed mb-12">
            I am a results-driven Full-Stack Developer and AI/ML enthusiast with hands-on experience in building scalable web and mobile applications. I have worked with React.js, React Native, Flutter, Python, SQL, Firebase, FastAPI, Node.js, Bootstrap, GitHub, Prompt Engineering, and cloud deployment. I have developed projects across healthcare, education, media, automation, school management, and business domains.
          </p>

          <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {inView ? <CountUp end={stat.value} duration={3} /> : '0'}
                  {stat.suffix}
                </span>
                <span className="text-gray-400 text-sm uppercase tracking-widest font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl text-center flex flex-col items-center group cursor-default"
            >
              <div className="mb-6 p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
