import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Bart V.",
    location: "Aalst",
    text: "Ik geloofde het eerst niet: gratis zonnepanelen? Maar het contract is waterdicht. Nu betaal ik elke maand hetzelfde lage bedrag en heb ik geen zorgen meer over stijgende prijzen.",
    rating: 5
  },
  {
    name: "Sarah & Tom",
    location: "Mechelen",
    text: "Wij hadden geen budget voor een investering van €10.000. SolNest was de perfecte oplossing. Binnen 10 weken lagen ze erop. Top service!",
    rating: 5
  },
  {
    name: "Luc D.",
    location: "Kortrijk",
    text: "De app is heel duidelijk. Ik zie precies wat mijn batterij doet. Het gevoel dat je niet meer afhankelijk bent van grote energiereuzen is onbetaalbaar.",
    rating: 4
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#F5F1E8] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-slate-900 mb-16">
          Vlamingen die al <span className="text-red-600">slim besparen</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-[#FAF8F3] p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute -top-4 right-8 bg-red-600 text-white p-2 rounded-lg">
                <Quote size={20} fill="currentColor" />
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <p className="text-slate-600 mb-6 italic flex-grow leading-relaxed">"{review.text}"</p>
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <div>
                    <div className="font-bold text-slate-900">{review.name}</div>
                    <div className="text-sm text-slate-500">{review.location}</div>
                </div>
                <div className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded">
                    Bespaart ~€500/jr
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};