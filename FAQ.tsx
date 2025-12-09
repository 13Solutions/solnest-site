import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Heb ik een digitale meter nodig?",
    answer: "Ja, een digitale meter is noodzakelijk voor dit model. Heb je er nog geen? Geen probleem, de netbeheerder (Fluvius) installeert deze gratis als je zonnepanelen laat plaatsen."
  },
  {
    question: "Kan ik deelnemen als huurder?",
    answer: "Vanaf januari 2026 is dit mogelijk, mits schriftelijke toestemming van de verhuurder. Momenteel richten we ons voornamelijk op woningeigenaren."
  },
  {
    question: "Wat als ik al zonnepanelen heb?",
    answer: "Helaas, het SolNest model is momenteel enkel voor woningen die nog geen zonnepanelen hebben, of waar de oude installatie volledig vervangen wordt."
  },
  {
    question: "Wat kost het mij echt?",
    answer: "Je betaalt een eenmalige dossierkost van €150. Deze wordt volledig terugbetaald als na de technische schouwing blijkt dat je dak niet geschikt is. Verder betaal je €0 voor de installatie en enkel je vaste energietarief van €0,270/kWh."
  },
  {
    question: "Wat gebeurt er als ik verhuis?",
    answer: "Het contract is overdraagbaar aan de nieuwe bewoners. Zij profiteren dan van hetzelfde voordelige tarief. Alternatief kunnen zij de installatie overnemen aan de restwaarde."
  },
  {
    question: "Waarom is dit enkel in Vlaanderen?",
    answer: "De energieregelgeving verschilt per gewest. Momenteel is het regelgevend kader in Vlaanderen het meest geschikt voor dit model. Brussel en Wallonië volgen mogelijk later."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#FAF8F3]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-4">Veelgestelde vragen</h2>
        <p className="text-center text-slate-500 mb-12">Alles wat je moet weten over jouw overstap naar SolNest.</p>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-slate-200 rounded-xl overflow-hidden transition-all hover:border-red-200 bg-[#FAF8F3]"
            >
              <button
                className="w-full flex justify-between items-center p-5 text-left bg-[#FAF8F3] hover:bg-[#F5F1E8] transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-slate-800 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-red-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="text-slate-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 pt-0 text-slate-600 bg-[#F5F1E8] border-t border-slate-100 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};