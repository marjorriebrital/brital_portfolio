'use client';

import { FormEvent, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';
import emailjs from '@emailjs/browser';
import ScrollReveal from './ScrollReveal';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_wwmzkvb';
const EMAILJS_TEMPLATE_ID = 'template_ow2xd1x';
const EMAILJS_PUBLIC_KEY = '7wQvsmObd8Cg_-C6X';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { theme } = useTheme();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      
      setSubmitted(true);
      formRef.current?.reset();
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className={`uppercase tracking-[0.3em] text-sm mb-4 ${theme === 'dark' ? 'text-[#D4AF37]' : 'text-[#B8860B]'}`}>Connect</p>
            <h2 className={`section-title mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              GET IN TOUCH
            </h2>
            <div className="divider mx-auto mb-6"></div>
            <p className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-white/60' : 'text-gray-600'}`}>
              Let&apos;s connect and discuss data science opportunities
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact Info */}
          <ScrollReveal direction="left" delay={0.1}>
            <div className="space-y-8">
            <div className="flex items-start space-x-6 group">
              <a href="mailto:marjorriebrital0@gmail.com" className={`w-14 h-14 border flex items-center justify-center transition-all duration-500 ${
                theme === 'dark' 
                  ? 'border-[#D4AF37]/50 group-hover:bg-[#D4AF37]' 
                  : 'border-[#B8860B]/50 group-hover:bg-[#B8860B]'
              }`}>
                <svg className={`w-6 h-6 transition-colors duration-500 ${
                  theme === 'dark' 
                    ? 'text-[#D4AF37] group-hover:text-black' 
                    : 'text-[#B8860B] group-hover:text-white'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <div>
                <h4 className={`text-lg font-semibold mb-1 uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Email</h4>
                <a href="mailto:marjorriebrital0@gmail.com" className={theme === 'dark' ? 'text-white/60 hover:underline' : 'text-gray-600 hover:underline'}>marjorriebrital0@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <a href="https://wa.me/639469491775" target="_blank" rel="noopener" className={`w-14 h-14 border flex items-center justify-center transition-all duration-500 ${
                theme === 'dark' 
                  ? 'border-[#D4AF37]/50 group-hover:bg-[#D4AF37]' 
                  : 'border-[#B8860B]/50 group-hover:bg-[#B8860B]'
              }`}>
                <svg className={`w-6 h-6 transition-colors duration-500 ${
                  theme === 'dark' 
                    ? 'text-[#D4AF37] group-hover:text-black' 
                    : 'text-[#B8860B] group-hover:text-white'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <div>
                <h4 className={`text-lg font-semibold mb-1 uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>WhatsApp</h4>
                <a href="https://wa.me/639469491775" target="_blank" rel="noopener" className={theme === 'dark' ? 'text-white/60 hover:underline' : 'text-gray-600 hover:underline'}>+63 946 949 1775</a>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <a href="https://github.com/marjorriebrital" target="_blank" rel="noopener" className={`w-14 h-14 border flex items-center justify-center transition-all duration-500 ${
                theme === 'dark' 
                  ? 'border-[#D4AF37]/50 group-hover:bg-[#D4AF37]' 
                  : 'border-[#B8860B]/50 group-hover:bg-[#B8860B]'
              }`}>
                <svg className={`w-6 h-6 transition-colors duration-500 ${
                  theme === 'dark' 
                    ? 'text-[#D4AF37] group-hover:text-black' 
                    : 'text-[#B8860B] group-hover:text-white'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <div>
                <h4 className={`text-lg font-semibold mb-1 uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>GitHub</h4>
                <a href="https://github.com/marjorriebrital" target="_blank" rel="noopener" className={theme === 'dark' ? 'text-white/60 hover:underline' : 'text-gray-600 hover:underline'}>github.com/marjorriebrital</a>
              </div>
            </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right" delay={0.2}>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className={`w-full px-6 py-4 border focus:outline-none transition-all duration-500 ${
                theme === 'dark' 
                  ? 'bg-white/[0.02] border-white/10 focus:border-[#D4AF37] text-white placeholder-white/40' 
                  : 'bg-white border-gray-200 focus:border-[#B8860B] text-gray-900 placeholder-gray-400'
              }`}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className={`w-full px-6 py-4 border focus:outline-none transition-all duration-500 ${
                theme === 'dark' 
                  ? 'bg-white/[0.02] border-white/10 focus:border-[#D4AF37] text-white placeholder-white/40' 
                  : 'bg-white border-gray-200 focus:border-[#B8860B] text-gray-900 placeholder-gray-400'
              }`}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              className={`w-full px-6 py-4 border focus:outline-none transition-all duration-500 resize-none ${
                theme === 'dark' 
                  ? 'bg-white/[0.02] border-white/10 focus:border-[#D4AF37] text-white placeholder-white/40' 
                  : 'bg-white border-gray-200 focus:border-[#B8860B] text-gray-900 placeholder-gray-400'
              }`}
            ></textarea>
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : submitted ? 'Message Sent! ✓' : 'Send Message'}
            </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
