import React, { useState } from 'react';
import { Building2, CheckCircle2, AlertCircle, Send, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

export default function CSRPartnershipPage() {
  const [formData, setFormData] = useState({
    organization_name: '',
    contact_person: '',
    email: '',
    phone: '',
    organization_type: 'Corporate / CSR',
    area_of_interest: 'Tree Plantation & Miyawaki Forest',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const orgTypes = [
    'Corporate / CSR',
    'CSR Foundation / Trust',
    'Educational Institution / College',
    'Government / Local Panchayat Body',
    'NGO / Non-Profit Partner',
    'Research Institution',
    'Community Organization'
  ];

  const areas = [
    'Tree Plantation & Miyawaki Forest',
    'Water Body & Oorani Restoration',
    'Ocean Plastic & Waste Management',
    'School Eco-Clubs & Environmental Education',
    'Biodiversity & Shola Conservation',
    'Custom Sustainability Program'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    try {
      const res = await api.submitCSREnquiry(formData);
      if (res.id || res.message) {
        setStatus({ loading: false, success: true, error: '' });
      } else {
        setStatus({ loading: false, success: false, error: res.message || 'Submission failed' });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Header */}
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            INSTITUTIONAL COLLABORATION
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            CSR & Institutional Partnership
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Collaborate with POZHIL to execute high-impact afforestation, water security, and rural environmental stewardship programs.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8">
          
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Partnership Enquiry Form</h2>
            <p className="text-xs text-gray-500">Submit your organizational collaboration requirements below.</p>
          </div>

          {status.success ? (
            <div className="py-12 text-center space-y-4 bg-[#f0f7f4] rounded-2xl border border-[#52b788]/30 p-8">
              <div className="w-16 h-16 bg-[#1b4332] text-[#74c69d] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">Partnership Enquiry Received!</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Thank you, <strong>{formData.contact_person}</strong> ({formData.organization_name}). Our CSR partnerships desk will reach out to discuss your project scope.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {status.error && (
                <div className="p-4 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{status.error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Organization Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.organization_name}
                    onChange={(e) => setFormData({ ...formData, organization_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Company / Institution Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={formData.contact_person}
                    onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Your Full Name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Official Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="csr@organization.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Phone / Mobile *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Organization Type *</label>
                  <select
                    value={formData.organization_type}
                    onChange={(e) => setFormData({ ...formData, organization_type: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none bg-white"
                  >
                    {orgTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Area of Partnership Interest *</label>
                  <select
                    value={formData.area_of_interest}
                    onChange={(e) => setFormData({ ...formData, area_of_interest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none bg-white"
                  >
                    {areas.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Partnership Proposal / Message *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                  placeholder="Describe your CSR goals, target district, or collaboration scope..."
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-4 rounded-2xl bg-[#1b4332] text-[#74c69d] hover:bg-[#2d6a4f] hover:text-white font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? 'Submitting Enquiry...' : 'Submit Partnership Enquiry'}</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
