import React from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { Github } from './BrandIcons';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project, onOpenDetails }) {
  const tagsList = (project.tags || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const hasDemo = project.demo_link && project.demo_link !== '#';
  const isInternalDemo = hasDemo && project.demo_link.startsWith('/');
  const hasGithub = project.github_link && project.github_link !== '#';

  return (
    <article className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between group">
      {/* Preview Image */}
      <div className="relative aspect-[16/10] bg-[#F3F2EE] border-b border-[#E5E4DF] overflow-hidden">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#A1A1AA]">
            <Code2 size={40} strokeWidth={1.25} />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* Tags */}
          {tagsList.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {tagsList.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F3F2EE] text-[#52525B] border border-[#E5E4DF]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h3 className="font-sans-ui text-lg sm:text-xl font-semibold text-[#18181B] tracking-tight mb-2 group-hover:text-[#2557D6] transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-[#52525B] leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#E5E4DF] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="text-xs font-semibold text-[#18181B] hover:text-[#2557D6] transition-colors cursor-pointer"
          >
            Lihat Detail →
          </button>

          <div className="flex items-center gap-2">
            {hasGithub && (
              <a
                href={project.github_link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Kode sumber ${project.title}`}
                className="w-8 h-8 rounded-full border border-[#E5E4DF] text-[#52525B] hover:text-[#18181B] hover:border-[#18181B]/40 flex items-center justify-center transition-colors"
              >
                <Github size={14} />
              </a>
            )}

            {hasDemo &&
              (isInternalDemo ? (
                <Link
                  to={project.demo_link}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#18181B] text-[#FAF9F6] hover:bg-[#2557D6] transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={13} />
                </Link>
              ) : (
                <a
                  href={project.demo_link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#18181B] text-[#FAF9F6] hover:bg-[#2557D6] transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
          </div>
        </div>
      </div>
    </article>
  );
}
