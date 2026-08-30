import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'right';
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-12 ${isCenter ? 'text-center mx-auto' : 'text-right'} max-w-3xl`} dir="rtl">
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-4 ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-ink-soft'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
