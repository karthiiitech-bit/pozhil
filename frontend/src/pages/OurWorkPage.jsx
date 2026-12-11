import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, TreePine, Droplets, Recycle, Sprout, Compass, Sparkles, Sun, BookOpen, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function OurWorkPage() {
  const domains = [
    {
      id: "environmental-conservation",
      title: "Environmental Conservation",
      icon: Leaf,
      categoryFilter: "Environmental Conservation",
      desc: "Protection and ecological restoration of natural coastal, terrestrial, and riparian ecosystems in Tamil Nadu.",
      activities: ["Riverbank bio-shielding", "Soil erosion prevention", "Ecosystem health monitoring"]
    },
    {
      id: "tree-plantation",
      title: "Tree Plantation & Afforestation",
      icon: TreePine,
      categoryFilter: "Tree Plantation & Afforestation",
      desc: "Planting and nurturing 100% indigenous tree species using scientific dense Miyawaki and corridor afforestation techniques.",
      activities: ["Native nursery propagation", "Miyawaki dense forests", "Long-term sapling maintenance"]
    },
    {
      id: "water-conservation",
      title: "Water Conservation",
      icon: Droplets,
      categoryFilter: "Water Conservation",
      desc: "Rainwater harvesting, deep desilting of ancestral village drinking tanks (Ooranis), and inlet channel clearing.",
      activities: ["Oorani pond desilting", "Feeder stream clearing", "Aquifer groundwater recharge"]
    },
    {
      id: "waste-management",
      title: "Waste Management & Plastic Reduction",
      icon: Recycle,
      categoryFilter: "Waste Management",
      desc: "Ocean plastic recovery, community material recovery hubs, eco-brick drives, and vendor cloth bag distribution.",
      activities: ["Coastal plastic recovery", "Source waste segregation", "Composting & eco-bricks"]
    },
    {
      id: "sustainable-agriculture",
      title: "Sustainable Agriculture",
      icon: Sprout,
      categoryFilter: "Sustainable Agriculture",
      desc: "Promoting chemical-free organic farming, Jeevamrutham preparation, traditional seed preservation, and agroforestry.",
      activities: ["Natural farming training", "Seed bank preservation", "Multi-tier agroforestry"]
    },
    {
      id: "biodiversity",
      title: "Biodiversity Conservation",
      icon: Compass,
      categoryFilter: "Biodiversity",
      desc: "Eradicating invasive wattle species in sensitive Shola forests and creating bird and pollinator sanctuaries.",
      activities: ["Invasive species removal", "Shola forest sapling reintroduction", "Wildlife corridor mapping"]
    },
    {
      id: "climate-action",
      title: "Climate Action & Resilience",
      icon: Sparkles,
      categoryFilter: "Climate Action",
      desc: "Building climate adaptation capacity among rural farming and coastal communities facing extreme weather.",
      activities: ["Community heat mapping", "Green carbon sinks", "Climate awareness workshops"]
    },
    {
      id: "renewable-energy",
      title: "Renewable Energy Initiatives",
      icon: Sun,
      categoryFilter: "Renewable Energy",
      desc: "Promoting solar pump awareness, biogas units, and clean renewable energy solutions in rural panchayats.",
      activities: ["Solar adoption drives", "Biogas demonstration units", "Clean energy guidance"]
    },
    {
      id: "environmental-education",
      title: "Environmental Education",
      icon: BookOpen,
      categoryFilter: "Environmental Education",
      desc: "Establishing student-led Eco-Clubs (Pachai Palli) in government schools with herbal gardens and rainwater models.",
      activities: ["Pachai Palli Eco-Clubs", "Nature discovery camps", "Youth green leadership"]
    }
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Header */}
      <div className="bg-[#081c15] text-white py-16 mb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            STRATEGIC OBJECTIVES
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Our Work Focus
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Explore POZHIL's 9 core environmental conservation domains.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          badge="9 CORE DOMAINS"
          title="Holistic Ecological Interventions"
          subtitle="Click on any domain to see associated ground projects and field updates."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.id}
                id={d.id}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#1b4332] text-[#74c69d] flex items-center justify-center">
                    <Icon className="w-7 h-7 stroke-[2]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">
                    {d.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {d.desc}
                  </p>

                  <div className="pt-2 space-y-2">
                    <span className="text-xs font-bold text-[#2d6a4f] uppercase tracking-wider block">Key Activities:</span>
                    <ul className="space-y-1 text-xs text-gray-500">
                      {d.activities.map((act, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#52b788]"></span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <Link
                    to={`/projects?category=${encodeURIComponent(d.categoryFilter)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#e8f5e9] text-[#1b4332] hover:bg-[#1b4332] hover:text-[#74c69d] font-bold text-xs transition-all w-full justify-center"
                  >
                    <span>Explore Related Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
