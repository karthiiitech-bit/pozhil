import React, { useState } from 'react';
import { Heart, CheckCircle2, ShieldCheck, ArrowRight, ArrowLeft, CreditCard, Lock, Download } from 'lucide-react';
import { api } from '../services/api';

export default function DonationPage() {
  const [step, setStep] = useState(1);
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');
  
  const [formData, setFormData] = useState({
    donor_name: '',
    email: '',
    phone: '',
    address: '',
    pan_number: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, receipt: null, error: '' });

  const presetAmounts = [500, 1000, 2500, 5000];

  const getFinalAmount = () => {
    if (selectedAmount === 'custom') {
      return parseFloat(customAmount) || 0;
    }
    return selectedAmount;
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (getFinalAmount() <= 0) {
      alert("Please select or enter a valid donation amount.");
      return;
    }
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    const amount = getFinalAmount();
    if (!formData.donor_name || !formData.email || !formData.phone || amount <= 0) {
      setStatus({ ...status, error: 'Please fill all required donor fields.' });
      return;
    }

    setStatus({ loading: true, success: false, receipt: null, error: '' });

    try {
      const res = await api.submitDonation({
        ...formData,
        amount: amount
      });

      if (res.transaction_id || res.message) {
        setStatus({
          loading: false,
          success: true,
          receipt: res,
          error: ''
        });
        setStep(3);
      } else {
        setStatus({ loading: false, success: false, receipt: null, error: res.message || 'Payment processing failed.' });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, receipt: null, error: 'Network error. Please try again.' });
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#f8faf9]">
      {/* Header */}
      <div className="bg-[#081c15] text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1b4332] text-[#74c69d] border border-[#2d6a4f]/50">
            SUPPORT POZHIL
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight">
            Fund Ground Conservation Action
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Your voluntary contribution directly powers native sapling cultivation, village Oorani desilting, and ocean plastic recovery in Tamil Nadu.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Step Indicator */}
        <div className="mb-8 flex items-center justify-between text-xs font-bold text-gray-500 max-w-md mx-auto">
          <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-[#1b4332]' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-[#1b4332] text-[#74c69d]' : 'bg-gray-200'}`}>1</span>
            <span>Amount</span>
          </span>
          <span className="w-12 h-0.5 bg-gray-200"></span>
          <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-[#1b4332]' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-[#1b4332] text-[#74c69d]' : 'bg-gray-200'}`}>2</span>
            <span>Donor Info</span>
          </span>
          <span className="w-12 h-0.5 bg-gray-200"></span>
          <span className={`flex items-center gap-1.5 ${step === 3 ? 'text-[#1b4332]' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 3 ? 'bg-[#1b4332] text-[#74c69d]' : 'bg-gray-200'}`}>3</span>
            <span>Receipt</span>
          </span>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
          
          {/* STEP 1: CHOOSE AMOUNT */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Step 1: Choose Donation Amount</h2>
                <p className="text-xs text-gray-500">Select a contribution tier or enter a custom amount (in INR).</p>
              </div>

              {/* Preset buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {presetAmounts.map((amt) => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                    className={`py-4 rounded-2xl border text-base font-extrabold transition-all ${
                      selectedAmount === amt
                        ? 'bg-[#1b4332] text-[#74c69d] border-[#2d6a4f] shadow-md scale-105'
                        : 'bg-[#f8faf9] text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    ₹{amt.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Custom amount */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-gray-700">Or Enter Custom Amount (₹)</label>
                <input
                  type="number"
                  min="50"
                  placeholder="e.g. 1500"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount('custom');
                  }}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-sm font-bold text-gray-900 focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Selected: <strong className="text-[#1b4332] text-sm font-extrabold">₹{getFinalAmount().toLocaleString()}</strong>
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-[#1b4332] hover:bg-[#2d6a4f] text-[#74c69d] font-bold text-xs shadow-lg transition-all flex items-center gap-2"
                >
                  <span>Proceed to Donor Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: DONOR DETAILS */}
          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-900 font-semibold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change Amount (₹{getFinalAmount()})</span>
                </button>
                <span className="text-xs font-bold text-[#1b4332] bg-[#e8f5e9] px-3 py-1 rounded-full">
                  Donation: ₹{getFinalAmount().toLocaleString()}
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold font-['Outfit'] text-[#081c15]">Step 2: Donor Information</h2>
                <p className="text-xs text-gray-500">Provide details for receipt issuance and transaction confirmation.</p>
              </div>

              {status.error && (
                <div className="p-3.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium">
                  {status.error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.donor_name}
                    onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                    placeholder="Enter donor name"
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
                    placeholder="donor@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <label className="block text-xs font-semibold text-gray-700 mb-1">PAN Number (Optional)</label>
                  <input
                    type="text"
                    maxLength={10}
                    value={formData.pan_number}
                    onChange={(e) => setFormData({ ...formData, pan_number: e.target.value.toUpperCase() })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none uppercase"
                    placeholder="ABCDE1234F"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Postal Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-[#40916c] focus:outline-none"
                  placeholder="Street, City, State, Pincode"
                />
              </div>

              {/* Payment Architecture Note */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-gray-600 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-gray-800">
                  <Lock className="w-4 h-4 text-[#40916c]" />
                  <span>Razorpay / Cashfree Gateway Integration Architecture</span>
                </div>
                <p>
                  Transactions are processed through encrypted payment gateway rails. Digital receipt generated instantly upon confirmation.
                </p>
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#40916c] to-[#1b4332] text-white font-bold text-sm shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <CreditCard className="w-5 h-5" />
                <span>{status.loading ? 'Processing Payment...' : `Complete ₹${getFinalAmount().toLocaleString()} Payment`}</span>
              </button>
            </form>
          )}

          {/* STEP 3: SUCCESS RECEIPT */}
          {step === 3 && status.receipt && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <h2 className="text-3xl font-extrabold font-['Outfit'] text-[#081c15]">Donation Successful!</h2>
                <p className="text-xs text-gray-500">Thank you for supporting POZHIL environmental projects in Tamil Nadu.</p>
              </div>

              {/* Digital Receipt Card */}
              <div className="bg-[#f8faf9] p-6 rounded-3xl border border-gray-200 text-left space-y-4 max-w-md mx-auto text-xs">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <span className="font-extrabold text-[#081c15] text-sm">POZHIL Official Receipt</span>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">Paid</span>
                </div>

                <div className="space-y-2 text-gray-700">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Receipt No:</span>
                    <span className="font-mono font-bold text-gray-900">{status.receipt.receipt_number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Transaction ID:</span>
                    <span className="font-mono text-gray-900">{status.receipt.transaction_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Donor Name:</span>
                    <span className="font-bold text-gray-900">{status.receipt.donor_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Email:</span>
                    <span>{status.receipt.email}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 text-sm">
                    <span className="font-bold text-gray-900">Donation Amount:</span>
                    <span className="font-extrabold text-[#1b4332] text-base">₹{status.receipt.amount?.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => { setStep(1); setStatus({ loading: false, success: false, receipt: null, error: '' }); }}
                  className="px-6 py-2.5 rounded-xl bg-[#1b4332] text-[#74c69d] text-xs font-bold"
                >
                  Make Another Donation
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
