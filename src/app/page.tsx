"use client";
import React, { useState, useEffect } from 'react';
import { Project } from '@/lib/types';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import ProjectModal from '@/components/ProjectModal';
import ScrollToTopButton from '@/components/ScrollToTopButton';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [scrollY, setScrollY] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: 'MindJournal',
      category: 'fullstack',
      image: '/images/mindjournal.png',
      description: 'Smart Journaling Website with AI (gemini api) enhaced for generate your mood and summary journaling',
      liveUrl: 'https://smartmindjournals.vercel.app/',
      githubUrl: 'https://github.com/faatihahr/MindJournal'
    },
    {
      id: 2,
      title: 'Restyled',
      category: 'fullstack',
      image: '/images/restyled.png',
      description: 'ReStyled is your personal AI fashion stylist that revolutionizes how you interact with your wardrobe. Build using nextjs, tailwindcss, and gemini api for AI styling. Also using image processing for tagging clothes based on your wardrobe',
      liveUrl: 'https://re-styled.vercel.app/',
      githubUrl: 'https://github.com/faatihahr/ReStyled'
    },
    {
      id: 3,
      title: 'Binge',
      category: 'fullstack',
      image: '/images/binge.png',
      description: 'Binge is a Next.js-powered movie streaming platform with TypeScript, Tailwind CSS, Supabase database, OMDB API integration, and Xendit payment system for role-based movie watching and management.',
      liveUrl: 'https://drive.google.com/file/d/1qGGvTV_m3pxqqK9zLEsZFrusY_kzFkIH/view?usp=sharing',
      githubUrl: 'https://github.com/faatihahr/BingeWatch'
    },
    {
      id: 4,
      title: 'Circle',
      category: 'fullstack',
      image: '/images/circle.png',
      description: 'Circle is a online community like twitter or X, build up using vite and tailwindcss',
      githubUrl: 'https://github.com/faatihahr/circle'
    },
    {
      id: 5,
      title: 'Do It Anytime',
      category: 'frontend',
      image: '/images/DIA.png',
      description: 'Taskify is a web-based task management application that adopts the Kanban board concept to help users efficiently manage projects and team collaboration. The application allows users to create boards, manage task cards across different status columns, attach files, and collaborate with other team members through an intuitive and interactive interface. The tech stack includes React with TypeScript and TailwindCSS for the frontend, Express.js with TypeScript and Prisma ORM for the backend, along with drag-and-drop functionality, JWT authentication, and Swagger API documentation for a comprehensive user experience.',
      liveUrl: 'https://drive.google.com/file/d/18QDlUvaHISnetNObjZmgEdD1HjbjJJ2V/view?usp=sharing',
      githubUrl: 'https://github.com/faatihahr/taskify'
    },
    {
      id: 6,
      title: 'Forecast',
      category: 'frontend',
      image: '/images/weather.png',
      description: 'This weather forecast application is built with React 19 and TypeScript, utilizing Vite as the build tool and development server for a modern, type-safe development experience. The project features a glassmorphism UI design implemented with CSS3, includes controlled forms with React hooks for state management, debounced API calls for performance optimization, and uses a custom mock weather API to simulate realistic weather data for Jakarta, Bekasi, and Depok cities with hourly forecasts including temperature, humidity, and wind speed information.',
      liveUrl: 'https://drive.google.com/file/d/1sx3K1evAyQCV3T4W2OtbYu_nzTVDx_-W/view?usp=sharing',
      githubUrl: 'https://github.com/faatihahr/Weather-Forecast'
    },
    {
      id: 7,
      title: 'Resturant API',
      category: 'backend',
      image: '/images/restaurant.png',
      description: 'This project is a restaurant ordering API built with Node.js, Express.js, and TypeScript, using Prisma ORM with PostgreSQL database for data persistence, featuring product and order management with category relationships and image handling capabilities.',
      githubUrl: 'https://github.com/faatihahr/Simple-Rest-API-RestaurantOrder'
    },
    {
      id: 8,
      title: 'Blog API',
      category: 'backend',
      image: '/images/blog.png',
      description: 'A simple REST API for managing blog posts built with Express.js and TypeScript. This API allows you to perform basic CRUD operations on blog posts, including retrieving all posts, creating new posts, and deleting existing posts.',
      githubUrl: 'https://github.com/faatihahr/Simple-Rest-API-'
    },
    {
      id: 9,
      title: 'Slink',
      category: 'backend',
      image: '/images/slink.png',
      description: 'Slink is a modern URL shortener platform developed with Go (GORM) and Next.js. It allows users to shorten long URLs into short, easy-to-share links, complete with analytics and QR code generation features.',
      githubUrl: 'https://github.com/faatihahr/Slink'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  console.log('Active filter:', activeFilter);
  console.log('Filtered projects:', filteredProjects);

  return (
    <div className="min-h-screen section-transparent">
      <HeroSection 
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        filteredProjects={filteredProjects}
        isVisible={isVisible}
        scrollY={scrollY}
        onProjectClick={handleProjectClick}
      />

      <AboutSection />

      <SkillsSection />

      <ContactSection />

      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <ScrollToTopButton />
    </div>
  );
}
