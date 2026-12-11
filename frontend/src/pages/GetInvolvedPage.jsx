import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Building2, Heart, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function GetInvolvedPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      <div className="bg-[#081c15] text-white py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            COMMUNITY PARTICIPATION
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Get Involved With POZHIL
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Every voice, hand, and contribution helps restore Tamil Nadu's ecosystems. Choose your pathway to participate.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Volunteer Option */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-all">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#1b4332] text-[#74c69d] flex items-center justify-center">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Volunteer</h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Join ground eco-drives in your district. Participate in tree planting, water body desilting, beach cleanups, and school workshops.
              </p>
            </div>
            <Link
              to="/volunteer"
              className="w-full py-3.5 rounded-2xl bg-[#1b4332] text-[#74c69d] hover:bg-[#2d6a4f] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Join as Volunteer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Partner Option */}
          <div className="bg-[#1b4332] text-white p-8 rounded-3xl shadow-xl border border-[#2d6a4f]/50 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-all">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#52b788]/20 text-[#74c69d] flex items-center justify-center border border-[#52b788]/30">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold font-['Outfit']">Partner / CSR</h3>
              <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
                Collaborate with POZHIL on CSR afforestation, wetland rejuvenation, and corporate sustainability initiatives with transparent impact metrics.
              </p>
            </div>
            <Link
              to="/csr-partnership"
              className="w-full py-3.5 rounded-2xl bg-[#52b788] text-[#081c15] hover:bg-[#74c69d] font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Explore CSR Partnership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Support / Donate Option */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-all">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#e8f5e9] text-[#1b4332] flex items-center justify-center">
                <Heart className="w-7 h-7 fill-[#1b4332]/20" />
              </div>
              <h3 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Donate & Support</h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Fund sapling cultivation, desilting machinery fuel, seeds, and volunteer field equipment with voluntary monetary contributions.
              </p>
            </div>
            <Link
              to="/donate"
              className="w-full py-3.5 rounded-2xl bg-[#1b4332] text-[#74c69d] hover:bg-[#2d6a4f] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Make a Donation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
