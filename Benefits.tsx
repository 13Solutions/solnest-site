import React from 'react';
import { ShieldCheck, PiggyBank, BatteryCharging, Wrench, Leaf, BadgeEuro } from 'lucide-react';

const benefits = [
  {
    icon: <BadgeEuro className="w-8 h-8 text-white" />,
    color: "bg-red-600",
    title: "€0 Investering",
    description: "Wij betalen de volledige installatie van de zonnepanelen en batterij. Jij hoeft je spaargeld niet aan te spreken."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-white" />,
    color: "bg-blue-600",
    title: "25 Jaar Vast Tarief",
    description: "Zekerheid tot 2050. Je betaalt €0,270/kWh. Stijgt de marktprijs? Dan merk jij daar niets van."
  },
  {
    icon: <Wrench className="w-8 h-8 text-white" />,
    color: "bg-slate-700",
    title: "Volledige Ontzorging",
    description: "Installatie, monitoring, onderhoud en eventuele reparaties zijn volledig voor onze rekening. Geen extra kosten."
  },
  {
    icon: <BatteryCharging className="w-8 h-8 text-white" />,
    color: "bg-amber-500",
    title: "Inclusief Batterij",
    description: "Je krijgt niet alleen panelen, maar ook een slimme thuisbatterij. Zo benutten we de energie optimaal."
  },
  {
    icon: <Leaf className="w-8 h-8 text-white" />,
    color: "bg-green-600",
    title: "Duurzaam Zonder Gedoe",
    description: "Draag bij aan een groener Vlaanderen zonder de technische en administratieve rompslomp."
  },
  {
    icon: <PiggyBank className="w-8 h-8 text-white" />,
    color: "bg-purple-600",
    title: "Bespaar Direct",
    description: "Vanaf het moment dat de installatie draait, gaat je energiefactuur omlaag. Gemiddeld €581 per jaar."
  }
];

export const Benefits: React.FC = () => {
  return (
    <section id="voordelen" className="py-24 bg-[#FAF8F3] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Waarom kiezen voor <span className="text-red-600">SolNest</span>?
          </h2>
          <p className="text-lg text-slate-600">
            Wij draaien het model om. Wij investeren, jij profiteert. Simpel, transparant en zonder risico.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-[#F5F1E8] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1"
            >
              <div className={`${benefit.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};