import React, { useState } from 'react';
import { UserCheck, CheckCircle2, AlertCircle, Send, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';

export default function MembershipPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    state: 'Tamil Nadu',
    membership_type: 'Ordinary Member',
    reason_for_joining: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const membershipTypes = ['Ordinary Member', 'Associate Member', 'Youth Eco-Member', 'Institutional Representative'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    try {
      const res = await api.submitMember(formData);
      if (res.member_id || res.message) {
        setStatus({ loading: false, success: true, error: '' });
      } else {
        setStatus({ loading: false, success: false, error: res.message || 'Application failed' });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            ORGANIZATION MEMBERSHIP
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Apply for Membership
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Join POZHIL as a formal member subject to official organizational verification and approval workflow.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Verification notice */}
        <div className="bg-[#fffbeb] border border-amber-300 p-4 rounded-2xl flex items-start gap-3 text-xs text-amber-900 mb-8">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <span>
            <strong>Official Process Requirement:</strong> Submitting this membership application enters your application into POZHIL's admin approval queue. Applicant is not automatically represented as an official member until the organization's verification and approval process is formally completed.
          </span>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8">
          
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Membership Application Form</h2>
            <p className="text-xs text-gray-500">Provide accurate personal details for identity verification.</p>
          </div>

          {status.success ? (
            <div className="py-12 text-center space-y-4 bg-[#f0f7f4] rounded-2xl border border-[#52b788]/30 p-8">
              <div className="w-16 h-16 bg-[#1b4332] text-[#74c69d] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">Membership Application Submitted</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Thank you, <strong>{formData.full_name}</strong>. Your membership request status is set to <strong>Pending Approval</strong> in the POZHIL admin records.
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
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="+91 9876543210"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">City / Town *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="City Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">District *</label>
                  <input
                    type="text"
                    required
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="District Name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Membership Type *</label>
                  <select
                    value={formData.membership_type}
                    onChange={(e) => setFormData({ ...formData, membership_type: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none bg-white"
                  >
                    {membershipTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Residential Address *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Address details"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Reason for Joining POZHIL *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.reason_for_joining}
                  onChange={(e) => setFormData({ ...formData, reason_for_joining: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                  placeholder="State your reasons for applying for POZHIL membership..."
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-4 rounded-2xl bg-[#1b4332] text-[#74c69d] hover:bg-[#2d6a4f] hover:text-white font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? 'Submitting Application...' : 'Submit Membership Application'}</span>
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
