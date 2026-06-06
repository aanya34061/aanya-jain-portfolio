import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      if (!FORMSPREE_ENDPOINT) {
        throw new Error('Formspree endpoint is not configured yet.');
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error ||
          result.errors?.[0]?.message ||
          'Unable to submit your message right now.'
        );
      }

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#06b6d4', '#ffffff']
      });

      setStatus({
        type: 'success',
        message: 'Thank you for your message. I will get back to you soon.'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      const isNetworkError = /failed to fetch|network/i.test(error.message || '');
      setStatus({
        type: 'error',
        message: isNetworkError
          ? 'Form submission is unavailable. Please email me directly at aanya040904@gmail.com.'
          : error.message || 'Unable to submit your message right now.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="text-primary" />,
      label: 'Email',
      value: 'aanya040904@gmail.com',
      href: 'mailto:aanya040904@gmail.com'
    },
    {
      icon: <Phone className="text-secondary" />,
      label: 'Phone',
      value: '+91 8349330770',
      href: 'tel:+918349330770'
    },
    {
      icon: <MapPin className="text-primary" />,
      label: 'Location',
      value: 'Indore, Madhya Pradesh',
      href: '#'
    }
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-primary font-medium tracking-widest uppercase mb-2">Get In Touch</h2>
          <h1 className="text-4xl md:text-5xl font-bold">Contact.</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient inline-block">Contact Information</h3>
            <p className="text-gray-400 max-w-md mb-12 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center gap-6 glass p-6 rounded-2xl hover:border-primary/50 transition-all group"
                >
                  <div className="p-4 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{info.label}</p>
                    <p className="text-lg font-bold">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="Subject"
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Message</label>
                <textarea
                  rows="5"
                  required
                  placeholder="Your Message"
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors resize-none disabled:cursor-not-allowed disabled:opacity-60"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              {status.message && (
                <p
                  className={`rounded-2xl border px-5 py-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200'
                      : 'border-red-400/30 bg-red-400/10 text-red-200'
                  }`}
                >
                  {status.message}
                </p>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-secondary py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
