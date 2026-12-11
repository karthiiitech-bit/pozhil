import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#132a1f] text-gray-200 pt-16 pb-12 border-t border-[#40916c]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#52b788]/20">
          
          {/* Col 1: Brand Info with Image Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-md border border-[#74c69d]/50 flex items-center justify-center overflow-hidden">
                <img
                  src="/logo.png"
                  alt="POZHIL Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-white font-['Outfit']">POZHIL</span>
                <span className="text-[10px] uppercase tracking-widest text-[#74c69d] font-bold -mt-1">Tamil Nadu</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed pr-4">
              POZHIL is an environmental conservation and sustainable development organization in Tamil Nadu. We work towards ecological restoration, native tree afforestation, water body rejuvenation, biodiversity preservation, and rural community empowerment.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#95d5b2]">
              <span className="px-3 py-1 rounded-lg bg-[#1b4332] border border-[#40916c]/50 font-semibold">Grassroots Environmental NGO</span>
              <span className="px-3 py-1 rounded-lg bg-[#1b4332] border border-[#40916c]/50 font-semibold">Tamil Nadu, India</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base font-['Outfit'] tracking-wide border-l-3 border-[#74c69d] pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-[#74c69d] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#74c69d] transition-colors">About Us</Link></li>
              <li><Link to="/our-work" className="hover:text-[#74c69d] transition-colors">Our Work Focus</Link></li>
              <li><Link to="/projects" className="hover:text-[#74c69d] transition-colors">Conservation Projects</Link></li>
              <li><Link to="/impact" className="hover:text-[#74c69d] transition-colors">Impact Dashboard</Link></li>
              <li><Link to="/stories" className="hover:text-[#74c69d] transition-colors">Impact Stories</Link></li>
              <li><Link to="/events" className="hover:text-[#74c69d] transition-colors">Events & Drives</Link></li>
            </ul>
          </div>

          {/* Col 3: Get Involved */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base font-['Outfit'] tracking-wide border-l-3 border-[#74c69d] pl-3">
              Get Involved
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/volunteer" className="hover:text-[#74c69d] transition-colors">Become a Volunteer</Link></li>
              <li><Link to="/csr-partnership" className="hover:text-[#74c69d] transition-colors">CSR & Institutional Partner</Link></li>
              <li><Link to="/membership" className="hover:text-[#74c69d] transition-colors">Organization Membership</Link></li>
              <li><Link to="/donate" className="hover:text-[#74c69d] transition-colors font-bold text-[#74c69d]">Donate & Support</Link></li>
              <li><Link to="/gallery" className="hover:text-[#74c69d] transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base font-['Outfit'] tracking-wide border-l-3 border-[#74c69d] pl-3">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#74c69d] shrink-0 mt-0.5" />
                <span>Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#74c69d] shrink-0" />
                <a href="mailto:info@pozhil.org" className="hover:text-[#74c69d] transition-colors">info@pozhil.org</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#74c69d] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} POZHIL Environmental Conservation Organization. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-gray-200 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-200 transition-colors">Terms of Service</Link>
            <Link to="/admin/login" className="flex items-center gap-1 text-gray-400 hover:text-[#74c69d] transition-colors">
              <Lock className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
