import React from 'react';
import { Frown, TrendingUp, AlertTriangle } from 'lucide-react';

export const Problem: React.FC = () => {
  return (
    <section className="py-16 bg-[#F5F1E8] border-y border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-block p-3 bg-red-100 rounded-full text-red-600 mb-6">
          <AlertTriangle size={32} />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
          Roep jij ook wel eens <span className="text-red-600">"What The F*ck?!"</span> bij je energieafrekening?
        </h2>
        
        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
          Je bent niet alleen. 80% van de Belgen verandert nooit van energieleverancier omdat de markt te complex is gemaakt. Variabele tarieven, onduidelijke kosten en verrassingen aan het einde van het jaar...
        </p>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          <div className="bg-[#FAF8F3] p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex items-center gap-3 mb-3">
               <Frown className="text-slate-400" />
               <h3 className="font-bold text-slate-900">De Frustratie</h3>
             </div>
             <p className="text-slate-600 text-sm">
               Onvoorspelbare prijzen en dure investeringen in zonnepanelen die pas na 8 jaar terugverdiend zijn.
             </p>
          </div>
          <div className="bg-[#FAF8F3] p-6 rounded-xl shadow-sm border border-slate-200 ring-2 ring-red-100">
             <div className="flex items-center gap-3 mb-3">
               <TrendingUp className="text-green-600" />
               <h3 className="font-bold text-slate-900">De SolNest Oplossing</h3>
             </div>
             <p className="text-slate-600 text-sm">
               Wij nemen de investering op ons. Jij krijgt direct de laagste prijs. Zonder gedoe, zonder risico.
             </p>
          </div>
        </div>
      </div>
    </section>
  );
};