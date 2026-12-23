import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { defaultProfile, defaultProjects, enrichProject } from '../data/portfolioData';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(() => {
    const match = defaultProjects.find(
      (p) => String(p.id) === String(id) || p.slug === id
    );
    return match || null;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    const apiBase =
      import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '');
    if (!apiBase) return;

    fetch(`${apiBase}/api/projects`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data)) {
          const found = data.find(
            (p) => String(p.id) === String(id) || enrichProject(p).slug === id
          );
          if (found) setProject(enrichProject(found));
        }
      })
      .catch(() => {});
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] flex flex-col">
        <Navbar logoText={defaultProfile.logo_text} />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
          <h1 className="font-serif-heading text-3xl text-[#18181B] mb-3">
            Proyek Tidak Ditemukan
          </h1>
          <p className="text-sm text-[#52525B] mb-6">
            Proyek yang Anda cari belum tersedia.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18181B] text-[#FAF9F6] text-sm font-medium hover:bg-[#2557D6] transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Kembali ke Beranda</span>
          </Link>
        </main>
        <Footer logoText={defaultProfile.logo_text} />
      </div>
    );
  }

  const tagsList = (project.tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const hasDemo = project.demo_link && project.demo_link !== '#';
  const isInternalDemo = hasDemo && project.demo_link.startsWith('/');
  const hasGithub = project.github_link && project.github_link !== '#';
  const features = project.implemented_features || [];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] flex flex-col">
      <Navbar logoText={defaultProfile.logo_text} />

      <main className="flex-1 py-16 md:py-24 max-w-4xl w-full mx-auto px-6">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#52525B] hover:text-[#18181B] mb-8 transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Kembali ke Proyek Pilihan</span>
        </Link>

        <div className="space-y-6 mb-10">
          {tagsList.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tagsList.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-[#F3F2EE] text-[#52525B] border border-[#E5E4DF]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="font-serif-heading text-3xl sm:text-5xl font-normal text-[#18181B] leading-[1.12]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl">
            {project.description}
          </p>

          {(hasDemo || hasGithub) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {hasDemo &&
                (isInternalDemo ? (
                  <Link
                    to={project.demo_link}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#18181B] text-[#FAF9F6] hover:bg-[#2557D6] transition-colors"
                  >
                    <span>Buka Demo Interaktif</span>
                    <ArrowUpRight size={15} />
                  </Link>
                ) : (
                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#18181B] text-[#FAF9F6] hover:bg-[#2557D6] transition-colors"
                  >
                    <span>Buka Live Demo</span>
                    <ArrowUpRight size={15} />
                  </a>
                ))}

              {hasGithub && (
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-white border border-[#E5E4DF] text-[#18181B] hover:bg-[#F3F2EE] transition-colors"
                >
                  <Github size={15} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}
        </div>

        {project.image_url && (
          <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#F3F2EE] border border-[#E5E4DF] mb-10">
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {features.length > 0 && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E4DF] space-y-4">
            <h2 className="font-sans-ui text-base font-semibold text-[#18181B]">
              Fitur yang Diimplementasikan
            </h2>
            <ul className="space-y-3">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#52525B]">
                  <CheckCircle2 size={16} className="text-[#2557D6] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      <Footer logoText={defaultProfile.logo_text} />
    </div>
  );
}
