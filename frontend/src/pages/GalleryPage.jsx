import React, { useState, useEffect } from 'react';
import { Maximize2, X } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';

export default function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  const categories = ['All', 'Tree Plantation', 'Water Conservation', 'Biodiversity', 'Waste Management', 'Community', 'Awareness'];

  useEffect(() => {
    async function loadGallery() {
      const res = await api.getGallery(selectedCategory);
      if (res.gallery) setPhotos(res.gallery);
    }
    loadGallery();
  }, [selectedCategory]);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            VISUAL MEDIA ARCHIVE
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Photo Gallery
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            High-resolution visual documentation of POZHIL field drives, tree sapling growth, and community action.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Category Tabs */}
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

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-md border border-gray-100 cursor-pointer bg-gray-900"
            >
              <img
                src={item.image_url}
                alt={item.caption || "POZHIL Gallery"}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                <span className="self-end px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-[#74c69d] text-[10px] font-bold uppercase">
                  {item.category}
                </span>
                <div className="flex items-center justify-between text-white">
                  <span className="text-xs font-semibold truncate pr-2">{item.caption}</span>
                  <Maximize2 className="w-4 h-4 shrink-0 text-[#74c69d]" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] p-2 space-y-3 text-center">
            <img
              src={activeImage.image_url}
              alt={activeImage.caption}
              className="max-h-[70vh] w-auto mx-auto rounded-2xl shadow-2xl object-contain border border-white/20"
            />
            {activeImage.caption && (
              <p className="text-white text-sm font-semibold">{activeImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
