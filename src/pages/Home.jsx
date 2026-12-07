import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectModal from '../components/ProjectModal';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import About from '../sections/About';
import Contact from '../sections/Contact';
import { defaultProfile, defaultProjects, enrichProject } from '../data/portfolioData';

export default function Home() {
  const [profile, setProfile] = useState(defaultProfile);
  const [skills, setSkills] = useState(() => {
    try {
      return JSON.parse(defaultProfile.skills_json);
    } catch {
      return [];
    }
  });
  const [projects, setProjects] = useState(defaultProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        const timer = setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 80);
        return () => clearTimeout(timer);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL;
    if (!apiBase) return;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    fetch(`${apiBase}/api/profile`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Profile fetch failed'))))
      .then((data) => {
        if (data && data.name) {
          setProfile(data);
          try {
            const parsed = JSON.parse(data.skills_json || '[]');
            if (Array.isArray(parsed)) setSkills(parsed);
          } catch (e) {
            console.error('Invalid skills JSON:', e);
          }
        }
      })
      .catch(() => {
        // Keep real defaultProfile fallback silently when API is offline
      });

    fetch(`${apiBase}/api/projects`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Projects fetch failed'))))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data.map(enrichProject));
        }
      })
      .catch(() => {
        // Keep real defaultProjects fallback silently when API is offline
      })
      .finally(() => {
        clearTimeout(timeoutId);
      });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] flex flex-col">
      <Navbar logoText={profile.logo_text} />

      <main className="flex-1">
        <Hero profile={profile} skills={skills} />
        <Projects
          projects={projects}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <About profile={profile} skills={skills} />
        <Contact profile={profile} />
      </main>

      <Footer logoText={profile.logo_text} ownerName={profile.name} />

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
