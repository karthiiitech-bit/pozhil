import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Activity } from 'lucide-react';

export default function ProjectCard({ project }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Ongoing':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-[#52b788]/20 flex flex-col h-full hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-52 overflow-hidden bg-gray-900">
        <img
          src={project.featured_image || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b4332]/80 via-transparent to-transparent"></div>

        {/* Category Tag */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[#1b4332] text-xs font-bold uppercase tracking-wider shadow-sm border border-[#52b788]/40">
          {project.category}
        </span>

        {/* Status Tag */}
        <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${getStatusBadge(project.status)}`}>
          {project.status}
        </span>

        {/* Location Overlay */}
        <div className="absolute bottom-3 left-3 right-3 text-white flex items-center gap-1.5 text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5 text-[#74c69d] shrink-0" />
          <span className="truncate">{project.location || project.district}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-extrabold text-[#1b4332] font-['Outfit'] group-hover:text-[#40916c] transition-colors leading-snug line-clamp-2">
            {project.title}
          </h3>
          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {project.short_description || project.impact_summary}
          </p>
        </div>

        {project.impact_summary && (
          <div className="bg-[#e8f5e9] p-3 rounded-2xl border border-[#52b788]/30 flex items-start gap-2 text-xs text-[#1b4332]">
            <Activity className="w-4 h-4 text-[#52b788] shrink-0 mt-0.5" />
            <span className="font-semibold line-clamp-2">{project.impact_summary}</span>
          </div>
        )}

        {/* CTA */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-bold text-[#40916c]">
            District: {project.district}
          </span>
          <Link
            to={`/projects/${project.slug || project.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2d6a4f] group-hover:text-[#52b788] transition-colors"
          >
            <span>View Project</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
