import React from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text */}
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-4 py-1.5 text-red-700 text-sm font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              Revolutionair in Vlaanderen
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1]">
              Zonnepanelen + thuisbatterij zonder investering. <br/>
              <span className="text-red-600">Vast tarief 25 jaar.</span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              <span className="font-bold text-slate-900">SolNest</span> legt gratis je dak vol met zonnepanelen en installeert een batterij. Jij geniet van een vast energietarief van <span className="font-bold bg-yellow-100 px-1">€0,270/kWh</span>. Geen investeringskosten, geen verrassingen.
            </p>

            <div className="flex flex-col gap-3">
              {[
                "Geen investering vooraf (€0)",
                "Prijszekerheid tot 2050",
                "Volledig onderhoud inbegrepen"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-slate-700">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <Check className="text-green-600" size={14} strokeWidth={3} />
                  </div>
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onCtaClick}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-red-600/20 flex items-center justify-center gap-2 group hover:-translate-y-1"
              >
                Bereken je besparing
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="bg-[#F5F1E8] hover:bg-[#EBE7DE] text-slate-900 px-8 py-4 rounded-xl font-bold transition-all border border-slate-200"
              >
                Hoe werkt het?
              </button>
            </div>

            <div className="flex items-center gap-4 pt-4 opacity-90">
              <div className="flex -space-x-4">
                 <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center font-bold text-xs">SFPIM</div>
                 <div className="w-10 h-10 rounded-full bg-red-100 border-2 border-white flex items-center justify-center font-bold text-xs text-red-700">GL</div>
              </div>
              <p className="text-xs text-slate-500 font-medium max-w-[200px]">
                Mogelijk gemaakt in samenwerking met <span className="font-bold text-slate-900">Gaele XL</span>. <br/>
                <span className="text-slate-900">30% participatie Federale Overheid (SFPIM)</span>.
              </p>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-auto lg:h-full rounded-3xl overflow-hidden shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=1600&auto=format&fit=crop" 
                 alt="Zonnepanelen centraal op dak met blauwe lucht" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
               
               {/* Badge - Onderaan geplaatst */}
               <div className="absolute bottom-6 left-6 right-6 bg-[#FAF8F3]/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Huidig Marktgemiddelde</span>
                    <span className="text-lg font-bold text-red-500 line-through">€0,43640</span>
                  </div>
                  <div className="w-full h-px bg-slate-200 mb-2"></div>
                  <div className="flex justify-between items-end">
                    <span className="text-base font-bold text-slate-900">Gaele XL Tarief</span>
                    <span className="text-3xl font-extrabold text-green-600">€0,270<span className="text-sm text-slate-500 font-normal">/kWh</span></span>
                  </div>
               </div>

               {/* Sticker */}
               <div className="absolute top-6 right-6 bg-red-600 text-white w-24 h-24 rounded-full flex flex-col items-center justify-center shadow-lg transform rotate-12">
                 <span className="text-xs font-bold uppercase">Bespaar</span>
                 <span className="text-2xl font-extrabold">€581</span>
                 <span className="text-xs font-medium">/jaar</span>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};