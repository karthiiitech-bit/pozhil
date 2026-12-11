import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, RefreshCw } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'All',
    'Tree Plantation & Afforestation',
    'Water Conservation',
    'Biodiversity',
    'Waste Management',
    'Sustainable Agriculture',
    'Environmental Education'
  ];

  const statuses = ['All', 'Ongoing', 'Completed', 'Upcoming'];

  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);
      try {
        const res = await api.getProjects();
        if (res.projects) setProjects(res.projects);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
    const matchesSearch = searchTerm === '' ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.district.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesStatus && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Header */}
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            FIELD INITIATIVES
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Conservation Projects
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Explore verified field projects restoring water bodies, afforesting degraded lands, and conserving biodiversity across Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Filters Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search by project name or district..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto max-w-full pb-2 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#1b4332] text-[#74c69d] shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:ring-2 focus:ring-[#40916c] focus:outline-none bg-white"
            >
              {statuses.map((st) => (
                <option key={st} value={st}>Status: {st}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-gray-500 px-2">
          <span>Showing <strong>{filteredProjects.length}</strong> conservation projects</span>
          {(selectedCategory !== 'All' || selectedStatus !== 'All' || searchTerm !== '') && (
            <button
              onClick={() => { setSelectedCategory('All'); setSelectedStatus('All'); setSearchTerm(''); }}
              className="flex items-center gap-1 text-[#2d6a4f] hover:underline font-medium"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="py-20 text-center text-gray-400">Loading projects dataset...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-gray-100 p-8 space-y-3">
            <p className="text-gray-500 font-medium">No projects match the selected criteria.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSelectedStatus('All'); setSearchTerm(''); }}
              className="px-4 py-2 rounded-xl bg-[#1b4332] text-[#74c69d] text-xs font-bold"
            >
              View All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
