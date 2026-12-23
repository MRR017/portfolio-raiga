import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';
import Button from '../components/Button';

export default function Hero({ profile, skills = [] }) {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const hasPhoto = Boolean(profile.photo_url && profile.photo_url.trim());
  const hasCv = Boolean(profile.cv_url && profile.cv_url.trim());
  const hasLinkedin = Boolean(profile.linkedin_url && profile.linkedin_url.trim());
  const hasAvailability = Boolean(
    profile.availability_status && profile.availability_status.trim()
  );

  return (
    <section id="home" className="pt-20 pb-24 md:pt-28 md:pb-32 border-b border-[#E5E4DF]">
      <div className="max-w-5xl mx-auto px-6">
        <div
          className={
            hasPhoto
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center'
              : 'max-w-3xl'
          }
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={hasPhoto ? 'lg:col-span-8' : ''}
          >
            {/* Role Eyebrow + Optional Availability */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#2557D6]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  {profile.title}
                </span>
              </div>

              {hasAvailability && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-[#E5E4DF] text-[#18181B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  {profile.availability_status}
                </span>
              )}
            </div>

            {/* Editorial Headline */}
            <h1 className="font-serif-heading text-4xl sm:text-6xl md:text-[4rem] font-normal text-[#18181B] leading-[1.08] tracking-[-0.025em] mb-7">
              {profile.hero_greeting}{' '}
              <span className="italic text-[#2557D6] font-normal">{profile.name}</span>.
              <span className="block mt-2 text-3xl sm:text-5xl md:text-[3.1rem] text-[#18181B]/90">
                Membangun produk web yang bersih dan fungsional.
              </span>
            </h1>

            {/* Concise Value Proposition */}
            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl mb-10">
              {profile.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('projects')}
                icon={ArrowDownRight}
              >
                Lihat Proyek Pilihan
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('contact')}
              >
                Diskusi Proyek
              </Button>

              {hasCv && (
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#18181B] hover:text-[#2557D6] transition-colors"
                >
                  <FileText size={16} />
                  <span>Unduh CV</span>
                </a>
              )}

              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
              )}

              {hasLinkedin && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Optional Builder Portrait (shown when photo_url is set in /admin) */}
          {hasPhoto && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="aspect-[4/5] max-w-xs mx-auto lg:max-w-none rounded-2xl overflow-hidden bg-[#F3F2EE] border border-[#E5E4DF]">
                <img
                  src={profile.photo_url}
                  alt={profile.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Quiet Metadata / Focus Strip */}
        {skills.length > 0 && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-16 pt-8 border-t border-[#E5E4DF] grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {skills.slice(0, 4).map((skill, idx) => (
              <div key={idx}>
                <p className="text-sm font-semibold text-[#18181B]">{skill.name}</p>
                <p className="text-xs text-[#52525B] mt-0.5">{skill.desc}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
