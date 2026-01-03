import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import FloatingDecoration from './FloatingDecoration';

const AboutSection: React.FC = () => (
  <div id="about" className="section-transparent min-h-screen text-white pt-16 px-6 md:px-12 overflow-hidden relative">
    <FloatingDecoration className="absolute top-1/4 left-10 w-3 h-3 bg-pink-300 rounded-full" />
    <FloatingDecoration className="absolute top-1/3 right-20 w-2 h-2 bg-yellow-300 rounded-full" delay={0.5} />
    <FloatingDecoration className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-blue-300 rounded-full" delay={1} />

    <div className="max-w-4xl mx-auto pt-4 mt-8">
      <h2 className="text-9xl lg:text-[10rem] font-bold mb-12 text-green-800 animate-scaleIn font-natural-charcoal" style={{
        textShadow: '3px 3px 0px rgba(0,0,0,0.2)',
        fontSize: 'clamp(3rem, 8vw, 9rem)',
        lineHeight: '1'
      }}>
        Faatihah Rahmatillah
        <span className="text-3xl ml-4 animate-fadeInUp delay-200">(Wait, who?)</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="bg-white p-4 rounded-lg animate-slideInLeft shadow-2xl hover:shadow-pink-500/50 transition-shadow duration-300">
          <img 
            src="/images/me.jpg" 
            alt="Profile" 
            className="w-full rounded hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="space-y-6 text-gray-200 animate-slideInRight font-belgiano">
          <p className="text-lg leading-relaxed hover:text-white transition-colors text-justify">
            I'm a Jakarta-based fullstack developer who creates web applications that are both functional and visually appealing.
          </p>
          <p className="text-lg leading-relaxed hover:text-white transition-colors text-justify">
            I specialize in building modern web apps with React, Next.js, Node.js, and PostgreSQL. With 3+ years of experience, I bring ideas to life through clean code and intuitive design.
          </p>
          <p className="text-lg leading-relaxed hover:text-white transition-colors text-justify">
            When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.
          </p>

          <div className="flex gap-4 mt-8">
            <a href="https://github.com/faatihahr" className="p-3 bg-white rounded-full text-green-800 hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-pink-500/50">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/faatihahr" className="p-3 bg-white rounded-full text-green-800 hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-pink-500/50">
              <Linkedin size={24} />
            </a>
            <a href="mailto:fahraaraa@gmail.com" className="p-3 bg-white rounded-full text-green-800 hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-pink-500/50">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AboutSection;
