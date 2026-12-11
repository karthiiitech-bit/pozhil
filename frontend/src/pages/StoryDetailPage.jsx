import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import StoryCard from '../components/StoryCard';
import { api } from '../services/api';

export default function StoryDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState({ story: null, related: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStory() {
      setLoading(true);
      const res = await api.getStoryDetail(slug);
      setData(res);
      setLoading(false);
    }
    loadStory();
  }, [slug]);

  if (loading) return <div className="pt-32 pb-20 text-center text-gray-400">Loading story details...</div>;

  const { story, related } = data;
  if (!story) return <div className="pt-32 pb-20 text-center">Story not found</div>;

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#f8faf9]">
      <div className="bg-[#081c15] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <Link to="/stories" className="inline-flex items-center gap-1 text-xs text-[#74c69d] hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Stories</span>
          </Link>
          <span className="px-3 py-1 rounded-lg bg-[#1b4332] text-[#74c69d] text-xs font-semibold uppercase tracking-wider inline-block">
            {story.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit']">{story.title}</h1>
          <div className="flex items-center gap-4 text-xs text-gray-300">
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#52b788]" />{story.published_date}</span>
            <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-[#52b788]" />{story.author}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-white">
          <img src={story.featured_image} alt={story.title} className="w-full h-[400px] object-cover" />
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-gray-100 space-y-6 text-gray-800 text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif">
          {story.content}
        </div>

        {related.length > 0 && (
          <div className="space-y-6 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">More Impact Stories</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <StoryCard key={r.id} story={r} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
