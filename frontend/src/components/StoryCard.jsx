import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

export default function StoryCard({ story }) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden bg-gray-900">
        <img
          src={story.featured_image || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"}
          alt={story.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#081c15]/85 backdrop-blur-md text-[#74c69d] text-xs font-semibold uppercase tracking-wider">
          {story.category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#40916c]" />
              <span>{story.published_date}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 truncate">
              <User className="w-3.5 h-3.5 text-[#40916c]" />
              <span className="truncate">{story.author || 'POZHIL Team'}</span>
            </span>
          </div>

          <h3 className="text-lg font-bold text-[#081c15] font-['Outfit'] group-hover:text-[#2d6a4f] transition-colors leading-snug line-clamp-2">
            {story.title}
          </h3>

          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {story.short_description}
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100">
          <Link
            to={`/stories/${story.slug || story.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1b4332] group-hover:text-[#40916c] transition-colors"
          >
            <span>Read Full Story</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}
