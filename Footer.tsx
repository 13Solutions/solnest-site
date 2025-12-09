import React from 'react';
import { BatteryCharging, Facebook, Instagram, Linkedin, Phone, Mail, Clock } from 'lucide-react';

interface FooterProps {
  onCtaClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onCtaClick }) => {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <BatteryCharging className="text-red-600" size={28} />
              <span className="font-bold text-2xl tracking-tight">SolNest</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed text-sm">
              Wij dagen de energiemarkt uit. Geen dure investeringen, wel directe besparing. Partner van Gaele XL en Gridlink.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:bg-red-600 transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:bg-red-600 transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:bg-red-600 transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Klantendienst</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="text-red-600 shrink-0" size={18} />
                <a href="tel:0472814329" className="hover:text-red-500 transition-colors font-mono">0472 81 43 29</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-red-600 shrink-0" size={18} />
                <span>Ma-Vr: 9u-12u & 13u-17u</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-red-600 shrink-0" size={18} />
                <a href="mailto:info@solnest.be" className="hover:text-red-500 transition-colors">info@solnest.be</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Info</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#hoe-het-werkt" className="hover:text-red-500 transition-colors">Het Model</a></li>
              <li><a href="#calculator" className="hover:text-red-500 transition-colors">Bereken Besparing</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Privacybeleid</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Algemene Voorwaarden</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Cookiebeleid</a></li>
            </ul>
          </div>

          {/* CTA Column */}
          <div className="bg-gradient-to-br from-red-900/50 to-slate-900 p-6 rounded-2xl border border-red-900/30">
            <h4 className="text-lg font-bold mb-3 text-white">Nog vragen?</h4>
            <p className="text-slate-400 mb-6 text-sm">
              Onze energie-adviseurs staan klaar om jouw situatie te bekijken.
            </p>
            <button 
              onClick={onCtaClick}
              className="w-full bg-white text-red-600 hover:bg-slate-100 py-3 rounded-lg font-bold transition-colors text-sm"
            >
              Gratis Adviesgesprek
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 text-center text-slate-600 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} SolNest. Alle rechten voorbehouden.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>Systemen actief</span>
          </div>
        </div>
      </div>
    </footer>
  );
};