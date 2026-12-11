import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Globe } from 'lucide-react';
import { api } from '../services/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });

    try {
      const res = await api.submitContact(formData);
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
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            CONNECT WITH US
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Contact POZHIL
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Have questions regarding our environmental projects, volunteer drives, or CSR initiatives? Reach out to our team.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Contact Details Card */}
          <div className="bg-[#1b4332] text-white p-8 rounded-3xl shadow-xl space-y-8 border border-[#2d6a4f]/50">
            
            <div className="space-y-3">
              <h3 className="text-2xl font-bold font-['Outfit']">POZHIL Headquarters</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Environmental Conservation & Sustainable Development Organization
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#74c69d] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white">Registered Address</h4>
                  <p className="text-xs text-gray-300 mt-0.5">
                    Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#74c69d] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white">Email Enquiries</h4>
                  <a href="mailto:info@pozhil.org" className="text-xs text-[#74c69d] hover:underline mt-0.5 block">
                    info@pozhil.org
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#74c69d] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white">Telephone</h4>
                  <p className="text-xs text-gray-300 mt-0.5">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#74c69d] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white">Official Website</h4>
                  <p className="text-xs text-gray-300 mt-0.5">www.pozhil.org</p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100 space-y-6">
            <h3 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Send Us a Message</h3>

            {status.success ? (
              <div className="py-10 text-center space-y-3 bg-[#f0f7f4] rounded-2xl border border-[#52b788]/30 p-6">
                <CheckCircle2 className="w-12 h-12 text-[#40916c] mx-auto" />
                <h4 className="text-xl font-bold text-gray-900">Message Sent!</h4>
                <p className="text-xs text-gray-600">
                  Thank you for writing to POZHIL. Our field desk will respond to your email promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {status.error && (
                  <div className="p-3.5 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{status.error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                      placeholder="Full Name"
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
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                      placeholder="+91 9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Subject *</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                      placeholder="e.g. Tree Plantation Enquiry"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Write your query or message here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-3.5 rounded-xl bg-[#1b4332] text-[#74c69d] hover:bg-[#2d6a4f] hover:text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{status.loading ? 'Sending Message...' : 'Send Message'}</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
