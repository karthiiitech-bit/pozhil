import React from 'react';

export default function SectionHeader({
  badge = "POZHIL INITIATIVES",
  title = "Our Core Focus",
  subtitle = "Dedicated environmental conservation and ecological restoration programs across Tamil Nadu.",
  align = "center",
  dark = false
}) {
  const isCenter = align === "center";
  return (
    <div className={`space-y-3 mb-12 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'text-left'}`}>
      {badge && (
        <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider ${
          dark
            ? 'bg-[#1b4332] text-[#74c69d] border border-[#52b788]/40'
            : 'bg-[#d8f3dc] text-[#1b4332] border border-[#52b788]/40 shadow-xs'
        }`}>
          <span>{badge}</span>
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight ${
        dark ? 'text-white' : 'text-[#1b4332]'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg leading-relaxed ${
          dark ? 'text-gray-300' : 'text-[#2d6a4f]'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
