import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, Activity, CheckCircle2, ArrowLeft, ArrowRight, Heart } from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import LeafletMap from '../components/LeafletMap';
import ProjectCard from '../components/ProjectCard';
import { api } from '../services/api';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState({ project: null, updates: [], gallery: [], related: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDetail() {
      setLoading(true);
      try {
        const res = await api.getProjectDetail(slug);
        setData(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [slug]);

  if (loading) {
    return <div className="pt-32 pb-20 text-center text-gray-500">Loading project details...</div>;
  }

  const { project, updates, gallery, related } = data;

  if (!project) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Project Not Found</h2>
        <Link to="/projects" className="px-5 py-2.5 rounded-xl bg-[#1b4332] text-white text-xs font-semibold">
          Back to Projects List
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#f8faf9]">
      
      {/* Project Hero */}
      <div className="relative bg-[#081c15] text-white py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={project.featured_image}
            alt={project.title}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081c15] via-[#081c15]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-xs text-[#74c69d] hover:underline mb-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-[#1b4332] text-[#74c69d] text-xs font-semibold uppercase tracking-wider border border-[#2d6a4f]/50">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
              Status: {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight max-w-4xl">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 pt-2">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#52b788]" />
              <span>{project.location} ({project.district} District)</span>
            </span>
            {project.start_date && (
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#52b788]" />
                <span>Commenced: {project.start_date}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Main Overview & Problem/Approach */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-10">
            
            {/* Short Summary */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Project Overview</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                {project.short_description}
              </p>
            </div>

            {/* Problem Statement */}
            {project.problem && (
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-3">
                <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">The Environmental Challenge</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {project.problem}
                </p>
              </div>
            )}

            {/* Approach */}
            {project.approach && (
              <div className="bg-[#f0f7f4] p-8 rounded-3xl border border-[#52b788]/20 space-y-3">
                <h3 className="text-xl font-bold font-['Outfit'] text-[#1b4332]">POZHIL Action & Approach</h3>
                <p className="text-[#1b4332]/90 leading-relaxed text-sm">
                  {project.approach}
                </p>
              </div>
            )}

            {/* Before / After Slider */}
            {(project.before_image || project.after_image) && (
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Before & After Transformation</h3>
                <BeforeAfterSlider
                  beforeImage={project.before_image || "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800"}
                  afterImage={project.after_image || "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800"}
                  beforeTitle="Site Before Action"
                  afterTitle="Current Restored State"
                  location={project.location}
                />
              </div>
            )}

            {/* Updates Timeline */}
            {updates.length > 0 && (
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Field Action Updates</h3>
                <div className="space-y-6 border-l-2 border-[#52b788] pl-6 ml-2">
                  {updates.map((up) => (
                    <div key={up.id} className="relative space-y-2">
                      <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#1b4332] border-2 border-white"></div>
                      <span className="text-xs font-semibold text-[#40916c]">{up.update_date}</span>
                      <h4 className="text-base font-bold text-gray-900">{up.update_title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{up.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Impact Metric Box */}
            <div className="bg-[#1b4332] text-white p-6 rounded-3xl shadow-xl space-y-4 border border-[#2d6a4f]/50">
              <div className="flex items-center gap-2 text-[#74c69d]">
                <Activity className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Project Impact</span>
              </div>
              <p className="text-lg font-bold font-['Outfit'] leading-snug">
                {project.impact_summary || "Restored local natural habitat and empowered local communities."}
              </p>
              <div className="pt-2 text-xs text-gray-300 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#52b788]" />
                  <span>Ground verified organizational record</span>
                </div>
              </div>
            </div>

            {/* Map Card */}
            {project.latitude && project.longitude && (
              <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 space-y-3">
                <h4 className="font-bold text-sm text-[#081c15] font-['Outfit']">Project Location Map</h4>
                <LeafletMap projects={[project]} height="250px" />
                <p className="text-[11px] text-gray-500 text-center">Coordinates: {project.latitude}, {project.longitude}</p>
              </div>
            )}

            {/* Support CTA */}
            <div className="bg-gradient-to-br from-[#f0f7f4] to-white p-6 rounded-3xl border border-[#52b788]/30 space-y-4 text-center">
              <Heart className="w-8 h-8 text-[#40916c] mx-auto" />
              <h4 className="font-bold text-base text-[#081c15] font-['Outfit']">Support This Initiative</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Your donation directly funds saplings, water tank desilting equipment, and field tools for this project.
              </p>
              <Link
                to="/donate"
                className="w-full py-3 rounded-full bg-[#1b4332] text-[#74c69d] font-bold text-xs hover:bg-[#2d6a4f] hover:text-white transition-all block"
              >
                Donate to POZHIL
              </Link>
            </div>

          </div>

        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="space-y-6 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">Related Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <ProjectCard key={rel.id} project={rel} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
