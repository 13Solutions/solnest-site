import React, { useState } from 'react';
import { Calculator as CalcIcon, RefreshCcw } from 'lucide-react';

interface CalculatorProps {
  onCtaClick: () => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ onCtaClick }) => {
  const [usage, setUsage] = useState(3500);
  
  // Constants
  const marketRate = 0.43640;
  const gaeleRate = 0.270;
  
  const yearlyMarketCost = usage * marketRate;
  const yearlyGaeleCost = usage * gaeleRate;
  const yearlySavings = yearlyMarketCost - yearlyGaeleCost;
  const monthlySavings = yearlySavings / 12;

  return (
    <section id="calculator" className="py-24 bg-slate-900 text-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="flex items-center gap-2 text-red-400 font-bold mb-4">
              <CalcIcon size={20} />
              <span>Besparingssimulator</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
              Hoeveel hou jij over voor <span className="text-red-500">leuke dingen?</span>
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Vergelijk direct je huidige situatie met SolNest. Geen kleine lettertjes, gewoon harde cijfers.
            </p>
            
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 backdrop-blur-md shadow-xl">
               <label className="block text-sm font-medium text-slate-400 mb-4">Jouw jaarlijks verbruik (kWh)</label>
               <input 
                 type="range" 
                 min="1500" 
                 max="8000" 
                 step="100"
                 value={usage}
                 onChange={(e) => setUsage(Number(e.target.value))}
                 className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-red-500 hover:accent-red-400"
               />
               <div className="flex justify-between mt-2 text-xl font-bold font-mono">
                 <span>1.500 kWh</span>
                 <span className="text-red-400">{usage} kWh</span>
                 <span>8.000 kWh</span>
               </div>
            </div>
          </div>

          <div>
             <div className="bg-[#FAF8F3] text-slate-900 rounded-3xl p-8 shadow-2xl relative">
                <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Jouw Voordeel</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm">
                    <span className="text-slate-500 font-medium">Marktgemiddelde</span>
                    <span className="font-bold text-slate-700">€ {yearlyMarketCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-red-50 rounded-xl border border-red-100">
                    <span className="text-slate-900 font-bold">Gaele XL</span>
                    <span className="font-bold text-red-600">€ {yearlyGaeleCost.toFixed(2)}</span>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-sm text-slate-500 mb-1">Je bespaart jaarlijks</div>
                  <div className="text-5xl font-extrabold text-green-600 mb-2">€ {yearlySavings.toFixed(2)}</div>
                  <div className="text-sm text-slate-400 mb-6">Dat is € {monthlySavings.toFixed(2)} per maand!</div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg text-yellow-800 text-sm font-medium mb-6 flex items-center justify-center gap-2">
                     <span className="text-xl">🎁</span> Wat doe jij met dit extra geld?
                  </div>

                  <button 
                    onClick={onCtaClick}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-600/20 transition-all hover:scale-[1.02]"
                  >
                    Ik wil deze besparing claimen
                  </button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};