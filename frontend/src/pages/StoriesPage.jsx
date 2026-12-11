import React, { useState, useEffect } from 'react';
import StoryCard from '../components/StoryCard';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';

export default function StoriesPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Community Impact', 'Biodiversity', 'Environmental Education', 'Water Conservation'];

  useEffect(() => {
    async function loadStories() {
      setLoading(true);
      const res = await api.getStories();
      if (res.stories) setStories(res.stories);
      setLoading(false);
    }
    loadStories();
  }, []);

  const filtered = selectedCategory === 'All'
    ? stories
    : stories.filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            FIELD CHRONICLES
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Environmental Stories
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Real impact narratives documenting village leadership, bird habitat return, and school green stewardship.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1b4332] text-[#74c69d]'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="py-20 text-center text-gray-400">Loading stories...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filtered.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
