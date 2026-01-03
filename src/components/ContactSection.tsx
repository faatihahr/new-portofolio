import React from 'react';
import FloatingDecoration from './FloatingDecoration';
import { FaEnvelope, FaWhatsapp, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const ContactSection: React.FC = () => (
  <div id="contact" className="section-transparent min-h-screen relative text-white p-6 md:p-12 overflow-hidden">
    <FloatingDecoration className="absolute top-10 right-10 w-64 h-64 bg-pink-400 opacity-10 rounded-full" />
    <FloatingDecoration className="absolute bottom-20 left-20 w-48 h-48 bg-yellow-400 opacity-10 rounded-full" delay={1} />

    <div className="max-w-4xl mx-auto">
      <h2 className="text-6xl md:text-[10rem] font-bold mb-6 text-pink-200 animate-scaleIn font-natural-charcoal" style={{
        textShadow: '3px 3px 0px rgba(0,0,0,0.2)'
      }}>
        contact
      </h2>
      <p className="text-3xl md:text-5xl mb-12 flex items-center gap-2 animate-fadeInUp delay-200 font-belgiano">
        Let's work together <span className="text-3xl animate-pulse-slow">★</span>
      </p>

      <div className="flex flex-wrap gap-6 text-2xl md:text-4xl mb-20 animate-fadeInUp delay-300">
        <a href="mailto:fahraaraa@gmail.com" className="flex items-center gap-3 hover:translate-x-2 transition-transform cursor-pointer">
          <FaEnvelope className="text-white" />
        </a>
        <a href="https://wa.me/625179560074" className="flex items-center gap-3 hover:translate-x-2 transition-transform cursor-pointer">
          <FaWhatsapp className="text-white" />
        </a>
        <a href="https://instagram.com/faatihahr__" className="flex items-center gap-3 hover:translate-x-2 transition-transform cursor-pointer">
          <FaInstagram className="text-white" />
        </a>
        <a href="https://linkedin.com/in/faatihahr" className="flex items-center gap-3 hover:translate-x-2 transition-transform cursor-pointer">
          <FaLinkedin className="text-white" />
        </a>
        <a href="https://github.com/faatihahr" className="flex items-center gap-3 hover:translate-x-2 transition-transform cursor-pointer">
          <FaGithub className="text-white" />
        </a>
      </div>

      <div className="mt-20 text-xl animate-fadeInUp delay-500 font-belgiano">
        <p>© Faatihahr 2024-2025</p>
        <p>ALL RIGHTS RESERVED</p>
      </div>
    </div>
  </div>
);

export default ContactSection;
