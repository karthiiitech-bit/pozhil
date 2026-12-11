import React, { useState } from 'react';
import { Heart, CheckCircle2, AlertCircle, Send, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    city: '',
    taluk: '',
    district: '',
    state: 'Tamil Nadu',
    pincode: '',
    area_of_interest: 'Tree Plantation',
    motivation: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const areasOfInterest = [
    'Tree Plantation',
    'Water Conservation',
    'Waste Management',
    'Environmental Education',
    'Biodiversity',
    'Community Programs',
    'Events',
    'Research',
    'Digital / Media Support',
    'Other'
  ];

  const districts = [
    'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul', 'Erode', 'Kanchipuram',
    'Kanyakumari', 'Karur', 'Krishnagiri', 'Madurai', 'Nagapattinam', 'Namakkal', 'Nilgiris',
    'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Salem', 'Sivaganga', 'Thanjavur', 'Theni',
    'Thiruvallur', 'Thiruvarur', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 'Tiruppur',
    'Tiruvannamalai', 'Vellore', 'Viluppuram', 'Virudhunagar'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });

    try {
      const res = await api.submitVolunteer(formData);
      if (res.volunteer_id || res.message) {
        setStatus({ loading: false, success: true, error: '' });
      } else {
        setStatus({ loading: false, success: false, error: res.message || 'Submission failed.' });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Header */}
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            VOLUNTEER WITH POZHIL
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            "Your Time Can Create Change."
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Join hundreds of passionate environmental volunteers planting native trees, restoring ponds, and educating youth across Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 space-y-8">
          
          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Volunteer Registration Form</h2>
            <p className="text-xs text-gray-500">
              Please provide your details below. Our community mobilization team will connect with you for upcoming eco-drives in your district.
            </p>
          </div>

          {status.success ? (
            <div className="py-12 text-center space-y-4 bg-[#f0f7f4] rounded-2xl border border-[#52b788]/30 p-8">
              <div className="w-16 h-16 bg-[#1b4332] text-[#74c69d] rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit']">Application Submitted Successfully!</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Thank you, <strong>{formData.full_name}</strong>! Your volunteer registration has been stored securely. Our coordinator for <strong>{formData.district}</strong> district will contact you soon.
              </p>
              <button
                onClick={() => {
                  setFormData({
                    full_name: '', email: '', phone: '', city: '', taluk: '', district: '', state: 'Tamil Nadu', pincode: '', area_of_interest: 'Tree Plantation', motivation: ''
                  });
                  setStatus({ loading: false, success: false, error: '' });
                }}
                className="px-6 py-2.5 rounded-xl bg-[#1b4332] text-[#74c69d] text-xs font-bold"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {status.error && (
                <div className="p-4 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{status.error}</span>
                </div>
              )}

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="e.g. K. Arulmurugan"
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
                    placeholder="arul@example.com"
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
                    placeholder="e.g. Thanjavur"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Taluk</label>
                  <input
                    type="text"
                    value={formData.taluk}
                    onChange={(e) => setFormData({ ...formData, taluk: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="e.g. Alangudi"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">District *</label>
                  <select
                    required
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none bg-white"
                  >
                    <option value="">Select District</option>
                    {districts.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">State</label>
                  <input
                    type="text"
                    disabled
                    value={formData.state}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs bg-gray-50 text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="600001"
                  />
                </div>
              </div>

              {/* Area of Interest */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Primary Area of Interest *</label>
                <select
                  required
                  value={formData.area_of_interest}
                  onChange={(e) => setFormData({ ...formData, area_of_interest: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none bg-white"
                >
                  {areasOfInterest.map((interest) => (
                    <option key={interest} value={interest}>{interest}</option>
                  ))}
                </select>
              </div>

              {/* Motivation */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Why do you wish to volunteer with POZHIL? (Motivation)</label>
                <textarea
                  rows={4}
                  value={formData.motivation}
                  onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                  placeholder="Share a brief statement on your motivation or previous eco-activity..."
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-4 rounded-2xl bg-[#1b4332] hover:bg-[#2d6a4f] text-[#74c69d] hover:text-white font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? 'Submitting Application...' : 'Submit Volunteer Application'}</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
