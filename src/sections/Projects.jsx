import React, { useMemo, useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

export default function Projects({ projects = [], loading = false, onSelectProject }) {
  const [activeTag, setActiveTag] = useState('Semua');

  const availableTags = useMemo(() => {
    const tagSet = new Set();
    projects.forEach((p) => {
      (p.tags || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => tagSet.add(t));
    });
    return ['Semua', ...Array.from(tagSet)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeTag === 'Semua') return projects;
    return projects.filter((p) =>
      (p.tags || '')
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .includes(activeTag.toLowerCase())
    );
  }, [projects, activeTag]);

  return (
    <AnimatedSection id="projects" className="border-b border-[#E5E4DF]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Selected Work"
            title="Proyek Pilihan"
            subtitle="Kumpulan aplikasi web interaktif yang berfokus pada kejelasan antarmuka, efisiensi alur kerja, dan implementasi nyata."
            className="!mb-0"
          />

          {/* Subtle Tag Filter */}
          {availableTags.length > 2 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter proyek berdasarkan teknologi">
              {availableTags.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#18181B] text-[#FAF9F6]'
                        : 'bg-white text-[#52525B] border border-[#E5E4DF] hover:border-[#18181B]/40 hover:text-[#18181B]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#52525B]">Memuat proyek...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#52525B] bg-white rounded-2xl border border-[#E5E4DF]">
            Belum ada proyek yang sesuai.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenDetails={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
