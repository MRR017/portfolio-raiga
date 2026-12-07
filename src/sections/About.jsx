import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import { realCapabilities } from '../data/portfolioData';

export default function About({ profile, skills = [] }) {
  return (
    <AnimatedSection id="about" className="bg-[#F3F2EE]/60 border-b border-[#E5E4DF]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: About & Stack */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Tentang Builder"
              title={`Halo, saya ${profile.name}.`}
              className="!mb-0"
            />

            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              {profile.description} Sebagai seorang builder, saya berfokus pada struktur kode yang rapi, keterbacaan visual yang jelas, dan pengalaman pengguna yang langsung terasa manfaatnya.
            </p>

            {/* Core Technologies from CMS / Profile */}
            {skills.length > 0 && (
              <div className="pt-6 border-t border-[#E5E4DF]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B] mb-4">
                  Teknologi Utama
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-[#E5E4DF]"
                    >
                      <div className="text-sm font-semibold text-[#18181B]">{skill.name}</div>
                      <div className="text-xs text-[#52525B] mt-0.5">{skill.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Capabilities List */}
          <div className="lg:col-span-7 divide-y divide-[#E5E4DF] border-t border-b border-[#E5E4DF]">
            {realCapabilities.map((cap, idx) => (
              <div key={idx} className="py-7 first:pt-6 last:pb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2.5">
                  <h3 className="font-sans-ui text-lg font-semibold text-[#18181B]">
                    {cap.title}
                  </h3>
                  <span className="text-xs font-medium text-[#52525B]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed mb-4">
                  {cap.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cap.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-white text-[#18181B] border border-[#E5E4DF]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
