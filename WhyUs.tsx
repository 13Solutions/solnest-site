import React from 'react';
import { Building2, Landmark, History, Users } from 'lucide-react';

export const WhyUs: React.FC = () => {
  return (
    <section id="over-ons" className="py-20 bg-slate-900 text-white border-t border-slate-800 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Wie zit er achter <span className="text-red-500">SolNest</span>?</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Wij werken samen met sterke, solvabele partners zoals Gaele XL en Gridlink. Een gevestigde waarde in de energiemarkt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-slate-800/80 rounded-xl border border-slate-700 backdrop-blur-sm">
            <Building2 className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Gridlink Groep</h3>
            <p className="text-slate-400 text-sm">Moederbedrijf van onze partner Gaele XL. Een powerhouse in energieoplossingen.</p>
          </div>
          <div className="text-center p-6 bg-slate-800/80 rounded-xl border border-slate-700 backdrop-blur-sm">
            <Landmark className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">30% Federale Overheid</h3>
            <p className="text-slate-400 text-sm">Participatie van SFPIM via onze partners. Maximale zekerheid voor jou.</p>
          </div>
          <div className="text-center p-6 bg-slate-800/80 rounded-xl border border-slate-700 backdrop-blur-sm">
            <History className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Sinds 2013</h3>
            <p className="text-slate-400 text-sm">Al meer dan 10 jaar ervaring in de energiemarkt met bewezen resultaten.</p>
          </div>
          <div className="text-center p-6 bg-slate-800/80 rounded-xl border border-slate-700 backdrop-blur-sm">
            <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">100.000+ Klanten</h3>
            <p className="text-slate-400 text-sm">Honderdduizenden tevreden klanten in heel Europa vertrouwen op onze diensten.</p>
          </div>
        </div>
      </div>
    </section>
  );
};