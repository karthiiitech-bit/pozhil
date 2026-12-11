import React, { useState } from 'react';
import { Calendar, MapPin, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function EventCard({ event }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '', organization: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return dateStr;
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    try {
      const res = await api.registerEvent(event.id, formData);
      if (res.registration_id || res.message) {
        setStatus({ loading: false, success: true, error: '' });
      } else {
        setStatus({ loading: false, success: false, error: res.message || 'Registration failed' });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col md:flex-row h-full">
      {/* Event Image */}
      <div className="relative md:w-2/5 h-48 md:h-auto overflow-hidden bg-gray-900 shrink-0">
        <img
          src={event.featured_image || "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=800"}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#081c15]/90 text-[#74c69d] text-xs font-semibold uppercase tracking-wider">
          {event.category}
        </span>
      </div>

      {/* Details */}
      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-600">
            <span className="flex items-center gap-1.5 text-[#1b4332] font-semibold">
              <Calendar className="w-4 h-4 text-[#40916c]" />
              <span>{formatDate(event.event_date)}</span>
            </span>
            <span className="flex items-center gap-1.5 text-gray-600">
              <MapPin className="w-4 h-4 text-[#40916c]" />
              <span>{event.location}</span>
            </span>
          </div>

          <h3 className="text-xl font-bold text-[#081c15] font-['Outfit'] leading-snug">
            {event.title}
          </h3>

          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {event.description}
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#40916c]" />
            <span>Max {event.max_participants || 100} Participants</span>
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] text-[#74c69d] hover:text-white text-xs font-bold transition-all shadow-sm"
          >
            Register Now
          </button>
        </div>
      </div>

      {/* Registration Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <h3 className="text-2xl font-bold text-[#081c15] font-['Outfit'] mb-1">
              Event Registration
            </h3>
            <p className="text-xs text-gray-600 mb-4 line-clamp-1">{event.title}</p>

            {status.success ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-gray-900">Registration Confirmed!</h4>
                <p className="text-xs text-gray-600">
                  Thank you for registering. You will receive event schedule details via email/SMS.
                </p>
                <button
                  onClick={() => { setModalOpen(false); setStatus({ loading: false, success: false, error: '' }); }}
                  className="w-full py-2.5 rounded-xl bg-[#1b4332] text-white font-semibold text-xs"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                {status.error && (
                  <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{status.error}</span>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">College / Organization (Optional)</label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="e.g. Anna University"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-gray-600 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status.loading}
                    className="px-5 py-2 rounded-xl bg-[#1b4332] text-[#74c69d] text-xs font-bold hover:bg-[#2d6a4f] transition-all disabled:opacity-50"
                  >
                    {status.loading ? 'Registering...' : 'Confirm Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
