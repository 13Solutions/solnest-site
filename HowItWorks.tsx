import React from 'react';
import { Sun, Battery, BarChart3, Coins } from 'lucide-react';

interface HowItWorksProps {
  onCtaClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onCtaClick }) => {
  return (
    <section id="hoe-het-werkt" className="py-24 bg-slate-900 text-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Hoe kan dit? Het <span className="text-red-500">SolNest Model</span> uitgelegd.
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            In samenwerking met Gaele XL bieden wij een slimme manier van energie verhandelen waar iedereen beter van wordt.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-800 -z-10"></div>

          {[
            {
              icon: <Sun size={32} />,
              title: "Gratis Installatie",
              text: "Wij installeren gratis zonnepanelen en een thuisbatterij bij jou thuis. Jij betaalt €0 voor de hardware."
            },
            {
              icon: <Battery size={32} />,
              title: "Slimme Sturing",
              text: "Jouw thuisbatterij wordt slim aangestuurd door onze software om energie optimaal te benutten."
            },
            {
              icon: <BarChart3 size={32} />,
              title: "Lokale Handel",
              text: "Met de energie die jij niet gebruikt, handelen wij op de lokale energiemarkt. Daar halen wij onze winst."
            },
            {
              icon: <Coins size={32} />,
              title: "Jij Profiteert",
              text: "In ruil voor het gebruik van je dak krijg jij een extreem laag vast tarief van €0,270/kWh."
            }
          ].map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-slate-800 border-2 border-slate-700 rounded-full flex items-center justify-center text-red-500 mb-6 shadow-sm group-hover:border-red-500 group-hover:scale-110 transition-all duration-300 bg-slate-900/80 backdrop-blur-sm">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={onCtaClick}
            className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white bg-slate-800 border border-slate-700 rounded-full hover:bg-slate-700 transition-colors shadow-lg"
          >
            Bekijk of jouw dak geschikt is
          </button>
        </div>
      </div>
    </section>
  );
};