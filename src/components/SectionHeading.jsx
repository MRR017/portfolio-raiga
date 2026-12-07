import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = ''
}) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-12 md:mb-14 ${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2557D6] mb-3">
          {eyebrow}
        </p>
      )}

      {title && (
        <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#18181B] leading-[1.15]">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-4 text-base text-[#52525B] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
