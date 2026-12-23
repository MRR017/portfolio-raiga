import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Github } from './BrandIcons';
import { Link } from 'react-router-dom';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const tagsList = (project.tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const hasDemo = project.demo_link && project.demo_link !== '#';
  const isInternalDemo = hasDemo && project.demo_link.startsWith('/');
  const hasGithub = project.github_link && project.github_link !== '#';
  const features = project.implemented_features || [];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-xs"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF9F6] border border-[#E5E4DF] shadow-2xl z-10"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-[#E5E4DF] text-[#18181B] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
          >
            <X size={16} />
          </button>

          {/* Image */}
          {project.image_url && (
            <div className="aspect-[16/9] w-full bg-[#F3F2EE] border-b border-[#E5E4DF] overflow-hidden">
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              {tagsList.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {tagsList.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F3F2EE] text-[#52525B] border border-[#E5E4DF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <h2
                id="project-modal-title"
                className="font-serif-heading text-2xl sm:text-3xl font-medium text-[#18181B] mb-3"
              >
                {project.title}
              </h2>

              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Real implemented features if available */}
            {features.length > 0 && (
              <div className="pt-5 border-t border-[#E5E4DF] space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  Fitur yang Diimplementasikan
                </h3>
                <ul className="space-y-2.5">
                  {features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#18181B]">
                      <CheckCircle2 size={16} className="text-[#2557D6] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div className="pt-5 border-t border-[#E5E4DF] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {hasDemo &&
                  (isInternalDemo ? (
                    <Link
                      to={project.demo_link}
                      onClick={onClose}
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

              <Link
                to={`/project/${project.slug || project.id}`}
                onClick={onClose}
                className="text-xs font-semibold text-[#52525B] hover:text-[#2557D6] transition-colors"
              >
                Buka Halaman Penuh →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
