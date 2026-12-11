import React, { useState, useEffect } from 'react';
import { Trees, Droplets, Users, BookOpen, Recycle, MapPin, CheckCircle2 } from 'lucide-react';

const iconMap = {
  Trees: Trees,
  Droplets: Droplets,
  Users: Users,
  BookOpen: BookOpen,
  Recycle: Recycle,
  MapPin: MapPin,
};

export default function ImpactCounter({ metrics = [] }) {
  return (
    <section className="relative z-10 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 border-2 border-[#52b788]/30">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#52b788]/20">
          {metrics.map((item, idx) => {
            const IconComponent = iconMap[item.icon_name] || Trees;
            return (
              <CounterItem
                key={item.id || idx}
                icon={IconComponent}
                targetValue={item.value_number}
                unit={item.unit}
                label={item.label}
                description={item.description}
                isVerified={item.is_verified}
              />
            );
          })}
        </div>

        {/* Verified records note */}
        <div className="mt-6 pt-4 border-t border-[#52b788]/20 flex items-center justify-between flex-wrap gap-2 text-xs text-gray-600">
          <div className="flex items-center gap-1.5 text-[#1b4332] font-semibold">
            <CheckCircle2 className="w-4 h-4 text-[#52b788]" />
            <span>Impact data based on verified organizational ground records in Tamil Nadu.</span>
          </div>
          <span className="text-[#40916c] font-medium">Updated dynamically from POZHIL Admin System</span>
        </div>
      </div>
    </section>
  );
}

function CounterItem({ icon: Icon, targetValue = 0, unit = '', label, description, isVerified }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = targetValue / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        setCount(targetValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [targetValue]);

  return (
    <div className="flex flex-col items-center text-center p-2 group">
      <div className="w-12 h-12 rounded-2xl bg-[#e8f5e9] text-[#2d6a4f] flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#52b788] group-hover:text-white transition-all duration-300 shadow-sm">
        <Icon className="w-6 h-6 stroke-[2.2]" />
      </div>
      <div className="text-2xl sm:text-3xl font-extrabold text-[#1b4332] font-['Outfit'] tracking-tight flex items-center gap-0.5">
        <span>{count.toLocaleString()}</span>
        <span className="text-[#52b788] text-lg font-bold">{unit}</span>
      </div>
      <div className="text-xs sm:text-sm font-extrabold text-[#2d6a4f] mt-1 leading-snug">
        {label}
      </div>
      {description && (
        <div className="text-[11px] text-gray-500 mt-1 hidden sm:block line-clamp-2">
          {description}
        </div>
      )}
    </div>
  );
}
