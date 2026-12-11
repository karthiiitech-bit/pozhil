import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement, ArcElement } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { CheckCircle2, ShieldCheck, Trees, Droplets, Users, BookOpen } from 'lucide-react';
import ImpactCounter from '../components/ImpactCounter';
import SectionHeader from '../components/SectionHeader';
import { api } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function ImpactPage() {
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    async function loadData() {
      const res = await api.getImpactMetrics();
      if (res.metrics) setMetrics(res.metrics);
    }
    loadData();
  }, []);

  // Chart data
  const yearlyProjectsData = {
    labels: ['2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Projects Completed / Ongoing',
        data: [4, 9, 16, 24],
        backgroundColor: '#2d6a4f',
        borderRadius: 8
      }
    ]
  };

  const volunteerTrendData = {
    labels: ['2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Volunteers Registered',
        data: [1200, 3100, 5800, 8600],
        borderColor: '#52b788',
        backgroundColor: 'rgba(82, 183, 136, 0.2)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  const domainDistributionData = {
    labels: ['Tree Plantation', 'Water Conservation', 'Biodiversity', 'Waste Management', 'Agroforestry', 'Education'],
    datasets: [
      {
        data: [35, 25, 15, 10, 10, 5],
        backgroundColor: ['#1b4332', '#2d6a4f', '#40916c', '#52b788', '#1d3557', '#e9edc9']
      }
    ]
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Header */}
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            TRANSPARENT METRICS
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            POZHIL Impact Dashboard
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Empirical field data documenting tree survival, water body capacity, volunteer mobilization, and rural community participation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Verification Note */}
        <div className="bg-[#e8f5e9] border border-[#a5d6a7]/60 p-4 rounded-2xl flex items-center gap-3 text-xs sm:text-sm text-[#1b4332]">
          <ShieldCheck className="w-5 h-5 text-[#2d6a4f] shrink-0" />
          <span>
            <strong>Organizational Record Standard:</strong> Impact metrics displayed on this dashboard are derived from verified POZHIL ground audits, sapling geotagging, and local panchayat records.
          </span>
        </div>

        {/* Counter Summary */}
        <ImpactCounter metrics={metrics} />

        {/* Charts Grid */}
        <div className="space-y-8">
          <SectionHeader
            badge="DASHBOARD VISUALS"
            title="Impact Analytics & Growth Trends"
            subtitle="Year-wise organizational growth and project domain allocation across Tamil Nadu."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Chart 1: Yearly Projects */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Year-wise Project Growth</h3>
              <p className="text-xs text-gray-500">Cumulative count of field initiatives launched per year.</p>
              <div className="h-64">
                <Bar data={yearlyProjectsData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>

            {/* Chart 2: Volunteer Growth */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Volunteer Mobilization Trend</h3>
              <p className="text-xs text-gray-500">Growing network of registered community eco-volunteers.</p>
              <div className="h-64">
                <Line data={volunteerTrendData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Chart 3: Domain Distribution */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4 lg:col-span-1">
              <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Domain Distribution</h3>
              <p className="text-xs text-gray-500">Allocation of field resources by domain.</p>
              <div className="h-64 flex items-center justify-center">
                <Pie data={domainDistributionData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </div>

            {/* Impact Highlights Grid */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 lg:col-span-2 space-y-6">
              <h3 className="text-xl font-bold font-['Outfit'] text-[#081c15]">Key Environmental Milestones</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="bg-[#f8faf9] p-4 rounded-2xl border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 text-[#1b4332]">
                    <Trees className="w-5 h-5 text-[#52b788]" />
                    <h4 className="font-bold text-sm">Tree Plantation</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    124,500+ indigenous saplings nurtured with an 88% survival rate through Miyawaki dense multi-tier planting.
                  </p>
                </div>

                <div className="bg-[#f8faf9] p-4 rounded-2xl border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 text-[#1b4332]">
                    <Droplets className="w-5 h-5 text-[#52b788]" />
                    <h4 className="font-bold text-sm">Water Rejuvenation</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    42 village Oorani ponds desilted, restoring 350,000+ cubic meters of seasonal rainwater storage.
                  </p>
                </div>

                <div className="bg-[#f8faf9] p-4 rounded-2xl border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 text-[#1b4332]">
                    <Users className="w-5 h-5 text-[#52b788]" />
                    <h4 className="font-bold text-sm">Community Led</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    45 women-led Water User Committees established to manage village pond maintenance and inlet cleanliness.
                  </p>
                </div>

                <div className="bg-[#f8faf9] p-4 rounded-2xl border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 text-[#1b4332]">
                    <BookOpen className="w-5 h-5 text-[#52b788]" />
                    <h4 className="font-bold text-sm">Eco-Education</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    6,000+ school children engaged across 40 government school Eco-Clubs in Coimbatore and Tiruppur.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
