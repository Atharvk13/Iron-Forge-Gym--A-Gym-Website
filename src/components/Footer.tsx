import { Link } from 'react-router-dom';
import { Dumbbell, Instagram, Youtube, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import { GYM_CONFIG } from '../constants';

export function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-power-red p-2 rounded-lg">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bebas tracking-tighter">
              {GYM_CONFIG.name}
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            {GYM_CONFIG.tagline} Join our community of elite athletes and fitness enthusiasts. Push your limits and forge a stronger version of yourself.
          </p>
          <div className="flex gap-4">
            <a href={GYM_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-power-red transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={GYM_CONFIG.social.youtube} target="_blank" rel="noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-power-red transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a href={GYM_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-power-red transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="text-xl font-bebas tracking-widest text-power-red">QUICK LINKS</h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/classes" className="hover:text-white transition-colors">Classes & Schedule</Link></li>
            <li><Link to="/trainers" className="hover:text-white transition-colors">Our Trainers</Link></li>
            <li><Link to="/memberships" className="hover:text-white transition-colors">Membership Plans</Link></li>
            <li><Link to="/facilities" className="hover:text-white transition-colors">Facilities</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-xl font-bebas tracking-widest text-power-red">CONTACT US</h3>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-power-red shrink-0" />
              <span>{GYM_CONFIG.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-power-red shrink-0" />
              <span>{GYM_CONFIG.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-power-red shrink-0" />
              <span>{GYM_CONFIG.email}</span>
            </li>
          </ul>
        </div>

        {/* Working Hours */}
        <div className="space-y-6">
          <h3 className="text-xl font-bebas tracking-widest text-power-red">WORKING HOURS</h3>
          <ul className="space-y-2 text-sm text-white/60">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Mon - Fri</span>
              <span className="text-white">05:00 AM - 11:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Sat</span>
              <span className="text-white">06:00 AM - 09:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sun</span>
              <span className="text-white">08:00 AM - 04:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-white/40 text-xs">
        <p>© {new Date().getFullYear()} {GYM_CONFIG.name}. All rights reserved. Designed for performance.</p>
      </div>
    </footer>
  );
}
