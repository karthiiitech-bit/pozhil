import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowRight, ShieldCheck, Heart, Sparkles, Sprout, Droplets, Recycle, TreePine, Compass, Sun, BookOpen, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ImpactCounter from '../components/ImpactCounter';
import ProjectCard from '../components/ProjectCard';
import StoryCard from '../components/StoryCard';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import LeafletMap from '../components/LeafletMap';
import { api } from '../services/api';

export default function HomePage() {
  const [metrics, setMetrics] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [impactRes, projRes, storyRes] = await Promise.all([
          api.getImpactMetrics(),
          api.getProjects({ featured: true }),
          api.getStories()
        ]);
        if (impactRes?.metrics) setMetrics(impactRes.metrics);
        if (projRes?.projects) setProjects(projRes.projects);
        if (storyRes?.stories) setStories(storyRes.stories.slice(0, 3));
      } catch (err) {
        console.error("Home data loading error", err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  const workCategories = [
    { title: "Environmental Conservation", icon: Leaf, desc: "Protection and holistic restoration of natural coastal & terrestrial ecosystems." },
    { title: "Tree Plantation & Afforestation", icon: TreePine, desc: "Dense Miyawaki and native species afforestation along river channels." },
    { title: "Water Conservation", icon: Droplets, desc: "Rainwater harvesting, desilting traditional Ooranis & groundwater recharge." },
    { title: "Waste Management", icon: Recycle, desc: "Ocean plastic recovery, waste segregation & village eco-brick campaigns." },
    { title: "Sustainable Agriculture", icon: Sprout, desc: "Organic natural farming, soil preservation & multi-tier agroforestry." },
    { title: "Biodiversity Conservation", icon: Compass, desc: "Restoration of endangered Shola forests & endemic species wildlife habitats." },
    { title: "Climate Resilience", icon: Sparkles, desc: "Community climate adaptation & green carbon sink establishment." },
    { title: "Renewable Energy Awareness", icon: Sun, desc: "Promoting solar, biogas, and clean energy adoption in rural panchayats." },
    { title: "Environmental Education", icon: BookOpen, desc: "Pachai Palli school Eco-Clubs, youth workshops & community awareness." }
  ];

  return (
    <div className="min-h-screen bg-[#f4f9f5]">

      {/* ================= HERO SECTION (FULL VISIBILITY FOREST BACKGROUND) ================= */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-[#081c15] text-white pt-28 pb-20 overflow-hidden">
        {/* Full Visibility Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.jpg"
            alt="POZHIL Forest Conservation"
            className="w-full h-full object-cover opacity-90 filter brightness-[0.85] contrast-[1.05]"
          />
          {/* Subtle vignette gradient overlay for text readability without washing out the image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#081c15] via-[#081c15]/40 to-[#081c15]/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          {/* Logo & Org Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/60 backdrop-blur-md border border-[#52b788]/60 shadow-2xl text-white text-xs sm:text-sm font-bold tracking-wide">
            <img src="/logo.png" alt="POZHIL" className="w-6 h-6 object-contain" />
            <span className="text-[#95d5b2]">POZHIL Environmental Conservation & Sustainable Development</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-['Outfit'] tracking-tight leading-[1.1] max-w-4xl mx-auto text-white drop-shadow-md">
            Restoring Nature.<br />
            <span className="bg-gradient-to-r from-[#74c69d] via-[#52b788] to-[#95d5b2] bg-clip-text text-transparent">
              Empowering Communities.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-emerald-100 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-sm">
            Working together for a greener, cleaner and ecologically sustainable future across Tamil Nadu through tree plantation, water body rejuvenation, and community action.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/our-work"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#52b788] via-[#40916c] to-[#2d6a4f] hover:from-[#74c69d] hover:to-[#40916c] text-white font-extrabold text-base shadow-2xl shadow-[#52b788]/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-[#74c69d]/50"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/get-involved"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white font-extrabold text-base border-2 border-[#52b788]/60 hover:border-[#74c69d] shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>Get Involved</span>
              <ChevronRight className="w-5 h-5 text-[#74c69d]" />
            </Link>
          </div>

          {/* Key Pill Tags */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-emerald-200">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#74c69d]" /> Verified Field Initiatives</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Sprout className="w-4 h-4 text-[#74c69d]" /> Native Species Afforestation</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Droplets className="w-4 h-4 text-[#74c69d]" /> Traditional Oorani Restoration</span>
          </div>

        </div>
      </section>

      {/* ================= IMPACT STATS ================= */}
      <ImpactCounter metrics={metrics} />

      {/* ================= ABOUT TEASER ================= */}
      <section className="py-24 bg-[#f4f9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#d8f3dc] text-[#1b4332] border border-[#52b788]/40">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#1b4332] leading-tight">
                Working With Nature, <br />
                <span className="text-[#40916c]">Not Against It.</span>
              </h2>
              <p className="text-[#2d6a4f] leading-relaxed">
                POZHIL is an environmental conservation and sustainable development organization dedicated to safeguarding the natural ecosystems of Tamil Nadu. We believe that lasting ecological balance can only be achieved when local communities are active participants in conservation efforts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-5 rounded-2xl shadow-md border border-[#52b788]/20 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#e8f5e9] text-[#2d6a4f] flex items-center justify-center font-bold">
                    <TreePine className="w-5 h-5 text-[#40916c]" />
                  </div>
                  <h4 className="font-bold text-[#1b4332] text-base">Ecological Balance</h4>
                  <p className="text-xs text-gray-600 leading-normal">Restoring degraded natural habitats with indigenous plant species.</p>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-md border border-[#52b788]/20 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#e8f5e9] text-[#2d6a4f] flex items-center justify-center font-bold">
                    <Droplets className="w-5 h-5 text-[#40916c]" />
                  </div>
                  <h4 className="font-bold text-[#1b4332] text-base">Water Security</h4>
                  <p className="text-xs text-gray-600 leading-normal">Rejuvenating village rainwater tanks (Ooranis) and inlet feeder streams.</p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#52b788] text-white hover:bg-[#40916c] font-bold text-sm transition-all shadow-md"
                >
                  <span>Learn More About Our Vision</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visual Grid */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
                  alt="POZHIL Volunteers Planting Trees"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b4332]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-2xl bg-[#1b4332]/85 backdrop-blur-md border border-[#74c69d]/40">
                  <p className="text-sm font-semibold">"Community action is the cornerstone of sustainable environmental conservation."</p>
                  <span className="text-xs text-[#74c69d] font-bold">— POZHIL Field Declaration</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= OUR WORK CATEGORIES ================= */}
      <section className="py-20 bg-white border-y border-[#52b788]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="OUR WORK DOMAINS"
            title="Comprehensive Environmental Initiatives"
            subtitle="Explore our targeted action areas across Tamil Nadu's ecosystems."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className="group bg-[#f4f9f5] p-6 rounded-2xl border border-[#52b788]/20 hover:border-[#52b788] hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#d8f3dc] text-[#2d6a4f] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#52b788] group-hover:text-white transition-all">
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1b4332] font-['Outfit'] group-hover:text-[#40916c] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>

                  <Link
                    to="/our-work"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2d6a4f] group-hover:text-[#52b788]"
                  >
                    <span>Learn Focus Area</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="py-24 bg-[#f4f9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="FEATURED PROJECTS"
            title="Ground Restoration Projects"
            subtitle="Explore ongoing and completed field projects driving measurable ecological impact."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#52b788] text-white hover:bg-[#40916c] font-bold text-sm shadow-lg transition-all"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= BEFORE / AFTER COMPARISON ================= */}
      <section className="py-20 bg-[#132a1f] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            badge="VISUAL PROOF OF IMPACT"
            title="Before & After Ecological Transformation"
            subtitle="Witness how degraded water bodies and barren river bunds are transformed into thriving green ecosystems."
            dark={true}
          />

          <BeforeAfterSlider
            beforeImage="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1200"
            afterImage="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200"
            beforeTitle="Degraded Water Tank (Silted & Invasive Weeds)"
            afterTitle="Restored Oorani Eco-Pond"
            location="Pudukkottai District Site"
          />
        </div>
      </section>

      {/* ================= INTERACTIVE IMPACT MAP ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            badge="TAMIL NADU IMPACT MAP"
            title="Geographic Footprint of Conservation"
            subtitle="Click on any map marker to view local project highlights, categories, and restored habitats."
          />

          <LeafletMap projects={projects} height="520px" />
        </div>
      </section>

      {/* ================= LATEST STORIES ================= */}
      <section className="py-24 bg-[#f4f9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="STORIES FROM THE FIELD"
            title="Voices of Change & Conservation"
            subtitle="Read real stories of village leadership, biodiversity return, and student eco-guardians."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-[#52b788] text-[#1b4332] hover:bg-[#52b788] hover:text-white font-bold text-sm transition-all"
            >
              <span>Explore All Impact Stories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="py-20 bg-gradient-to-br from-[#52b788] via-[#40916c] to-[#1b4332] text-white relative overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-white/20 border border-white/40 flex items-center justify-center mx-auto text-white">
            <Heart className="w-8 h-8 fill-white/30" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Be Part of Tamil Nadu’s Green Future.
          </h2>

          <p className="text-emerald-50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Whether as a volunteer, institutional CSR partner, or donor — your action protects vital water bodies and nurtures indigenous forests.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/volunteer"
              className="px-8 py-3.5 rounded-full bg-white text-[#1b4332] hover:bg-[#d8f3dc] font-extrabold text-sm shadow-xl transition-all"
            >
              Join as Volunteer
            </Link>

            <Link
              to="/donate"
              className="px-8 py-3.5 rounded-full bg-black/20 hover:bg-black/30 border border-white/40 text-white font-bold text-sm transition-all"
            >
              Make a Donation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
