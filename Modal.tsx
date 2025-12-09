import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Bedankt voor je interesse in SolNest! We bellen je binnen de 24u op.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-[#FAF8F3] text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border-t-4 border-red-600">
          
          <div className="bg-[#FAF8F3] px-6 pb-6 pt-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900" id="modal-title">
                  Start je besparing
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Claim jouw plek voor een gratis installatie.
                </p>
              </div>
              <button onClick={onClose} className="text-slate-400 hover:text-red-600 transition-colors bg-white p-2 rounded-full border border-slate-200">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">Voornaam</label>
                  <input type="text" id="firstName" required className="block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-red-500 focus:ring-red-500 outline-none transition-shadow bg-white focus:bg-white" placeholder="Jan" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">Achternaam</label>
                  <input type="text" id="lastName" required className="block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-red-500 focus:ring-red-500 outline-none transition-shadow bg-white focus:bg-white" placeholder="Peeters" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">E-mailadres</label>
                <input type="email" id="email" required className="block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-red-500 focus:ring-red-500 outline-none transition-shadow bg-white focus:bg-white" placeholder="jan@voorbeeld.be" />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">Telefoonnummer</label>
                <input type="tel" id="phone" required className="block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-red-500 focus:ring-red-500 outline-none transition-shadow bg-white focus:bg-white" placeholder="04XX XX XX XX" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="zip" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">Postcode</label>
                    <input type="text" id="zip" required className="block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-red-500 focus:ring-red-500 outline-none transition-shadow bg-white focus:bg-white" />
                 </div>
                 <div>
                    <label htmlFor="usage" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">Verbruik (kWh)</label>
                    <input type="number" id="usage" placeholder="bv. 3500" className="block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-red-500 focus:ring-red-500 outline-none transition-shadow bg-white focus:bg-white" />
                 </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full flex justify-center items-center gap-2 rounded-xl bg-red-600 px-4 py-4 text-base font-bold text-white shadow-lg hover:bg-red-700 transition-all hover:scale-[1.01]"
                >
                  Vraag gratis advies aan <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
          
          <div className="bg-[#FAF8F3] px-6 py-4 flex justify-between gap-2 text-xs text-slate-500 border-t border-slate-200">
             <div className="flex items-center gap-1"><Check size={14} className="text-green-500"/> Dossierkost terugbetaald</div>
             <div className="flex items-center gap-1"><Check size={14} className="text-green-500"/> Geen verplichting</div>
          </div>
        </div>
      </div>
    </div>
  );
};