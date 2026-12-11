import React from 'react';
import { ShieldCheck, Eye, Target, Compass, Users, Sprout, HeartHandshake, CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function AboutPage() {
  const corePrinciples = [
    { title: "Ecological Restoration", icon: Sprout, desc: "Restoring native species biodiversity rather than fast-growing commercial monocultures." },
    { title: "Community Participation", icon: Users, desc: "Empowering rural panchayats, local women, and youth as primary environmental stewards." },
    { title: "Water Security", icon: Compass, desc: "Rejuvenating traditional drinking water tanks (Ooranis) to recharge rural aquifers." },
    { title: "Scientific Methodology", icon: ShieldCheck, desc: "Utilizing Miyawaki dense multi-tier planting and watershed mapping." }
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Page Header */}
      <div className="bg-[#081c15] text-white py-16 mb-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            ORGANIZATION PROFILE
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            About POZHIL
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Dedicated to environmental conservation, ecological restoration, and community empowerment in Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Main Philosophy */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-['Outfit'] text-[#081c15] leading-tight">
              "Working With Nature, <br />
              <span className="text-[#2d6a4f]">Not Against It."</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              POZHIL was founded on the fundamental principle that true environmental conservation requires working in harmony with natural ecological systems. Rather than quick cosmetic fixes, our work addresses root ecological imbalances — from topsoil erosion along Kaveri riverbanks to drying traditional rainwater tanks in Pudukkottai.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              By combining traditional rainwater harvesting wisdom with modern ecological restoration techniques like Miyawaki native afforestation, POZHIL establishes resilient green corridors across Tamil Nadu.
            </p>

            <div className="pt-2 space-y-2 text-sm text-gray-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#52b788]" />
                <span>100% indigenous tree sapling selection and seed bank preservation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#52b788]" />
                <span>Transparent, data-backed environmental metrics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#52b788]" />
                <span>Direct engagement with rural panchayats and school Eco-Clubs</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-[#52b788]/20">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
              alt="POZHIL Conservation Action"
              className="w-full h-[400px] object-cover"
            />
          </div>
        </div>

        {/* Vision, Mission, Approach Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 space-y-4 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#e8f5e9] text-[#1b4332] flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To establish a thriving, ecologically resilient Tamil Nadu where biodiverse forests prosper, water bodies remain pristine and full, and local communities live in vibrant balance with natural resources.
            </p>
          </div>

          <div className="bg-[#1b4332] text-white p-8 rounded-3xl shadow-xl border border-[#2d6a4f]/50 space-y-4 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#52b788]/20 text-[#74c69d] flex items-center justify-center border border-[#52b788]/30">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold font-['Outfit']">Our Mission</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              To lead systematic native afforestation, desilt traditional water storage structures, eradicate invasive species, protect endemic biodiversity, and train future generations in environmental stewardship.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 space-y-4 hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#e8f5e9] text-[#1b4332] flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">Our Approach</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Combining participatory community action with ground scientific research, creating self-sustaining local water and forest management committees across every project site.
            </p>
          </div>

        </div>

        {/* Core Principles */}
        <div className="space-y-8">
          <SectionHeader
            badge="GUIDING PRINCIPLES"
            title="Core Values Governing POZHIL"
            subtitle="How we ensure every project yields long-term environmental benefits."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {corePrinciples.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#081c15] text-[#74c69d] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-[#081c15] text-lg font-['Outfit']">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
