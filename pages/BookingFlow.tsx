import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MOCK_ARTISTS } from '../constants';
import { Calendar, Clock, MapPin, CreditCard, Lock, CheckCircle, Search } from 'lucide-react';

const BookingFlow: React.FC = () => {
  const [searchParams] = useSearchParams();
  const artistId = searchParams.get('artistId');
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [selectedArtist, setSelectedArtist] = useState(MOCK_ARTISTS.find(a => a.id === artistId));

  // If no artist ID provided initially, we might need a selection step (simplified here)
  useEffect(() => {
    if (artistId) {
      setSelectedArtist(MOCK_ARTISTS.find(a => a.id === artistId));
    }
  }, [artistId]);

  const handleBook = () => {
    // Navigate to a success page or show modal
    alert("Booking Request Sent via Escrow!");
    navigate('/');
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-4xl mx-auto">
        
        {/* Step Indicator */}
        <div className="flex justify-center mb-10 space-x-4">
          <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-neon' : 'text-gray-600'}`}>
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">1</div>
            <span className="hidden sm:inline font-semibold">Details</span>
          </div>
          <div className="w-12 h-0.5 bg-gray-800 self-center"></div>
          <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-neon' : 'text-gray-600'}`}>
             <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">2</div>
             <span className="hidden sm:inline font-semibold">Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-8 rounded-2xl border border-white/5">
              
              {step === 1 && (
                <div className="space-y-6 animate-fadeIn">
                   <h2 className="text-2xl font-bold text-white mb-6">Event Details</h2>
                   
                   {!selectedArtist ? (
                     <div className="p-4 bg-white/5 rounded-lg border border-neon/30 mb-6 flex items-center justify-between">
                        <span className="text-gray-300">No artist selected yet.</span>
                        <button onClick={() => navigate('/artists')} className="text-neon font-bold text-sm hover:underline">Find Artist</button>
                     </div>
                   ) : (
                     <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10 mb-6">
                        <img src={selectedArtist.image} alt={selectedArtist.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                          <p className="text-sm text-gray-400">Booking</p>
                          <p className="font-bold text-white">{selectedArtist.name}</p>
                        </div>
                     </div>
                   )}

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Event Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                          <input type="date" className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon focus:outline-none" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Time</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                          <input type="time" className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon focus:outline-none" />
                        </div>
                      </div>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Venue Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                        <input type="text" placeholder="e.g. 123 Main St, Warehouse 4" className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-neon focus:outline-none" />
                      </div>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Message to Artist</label>
                      <textarea rows={3} placeholder="Describe the vibe, equipment provided, etc." className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-neon focus:outline-none"></textarea>
                   </div>
                   
                   <button onClick={() => setStep(2)} className="w-full py-4 bg-white text-dark font-bold rounded-lg hover:bg-gray-200 transition-colors mt-4">
                     Continue to Payment
                   </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <h2 className="text-2xl font-bold text-white mb-6">Secure Payment</h2>
                  
                  <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-xl border border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                    <div className="relative z-10">
                      <div className="flex justify-between items-center mb-6">
                        <span className="font-mono text-gray-400">CREDIT CARD</span>
                        <div className="flex space-x-2">
                           <div className="w-8 h-5 bg-white/20 rounded"></div>
                           <div className="w-8 h-5 bg-white/20 rounded"></div>
                        </div>
                      </div>
                      <div className="mb-6">
                        <label className="block text-xs text-gray-500 mb-1">CARD NUMBER</label>
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-transparent border-b border-white/20 text-white font-mono text-xl py-1 focus:outline-none focus:border-neon placeholder-gray-600" />
                      </div>
                      <div className="flex gap-6">
                        <div className="flex-1">
                          <label className="block text-xs text-gray-500 mb-1">EXPIRY</label>
                          <input type="text" placeholder="MM/YY" className="w-full bg-transparent border-b border-white/20 text-white font-mono py-1 focus:outline-none focus:border-neon placeholder-gray-600" />
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs text-gray-500 mb-1">CVC</label>
                          <input type="text" placeholder="123" className="w-full bg-transparent border-b border-white/20 text-white font-mono py-1 focus:outline-none focus:border-neon placeholder-gray-600" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-sm text-gray-400 bg-black/30 p-3 rounded-lg">
                    <Lock className="w-4 h-4 text-green-400" />
                    <span>Payments are held in Escrow until the event is completed.</span>
                  </div>

                  <div className="flex gap-4">
                     <button onClick={() => setStep(1)} className="flex-1 py-4 bg-transparent border border-white/20 text-white font-bold rounded-lg hover:bg-white/5 transition-colors">
                       Back
                     </button>
                     <button onClick={handleBook} className="flex-[2] py-4 bg-neon hover:bg-neon/90 text-dark font-bold rounded-lg shadow-[0_0_20px_rgba(59,201,255,0.4)] transition-colors">
                       Confirm & Pay
                     </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Sidebar / Receipt */}
          <div className="lg:col-span-1">
            <div className="bg-white text-black p-6 rounded-xl shadow-2xl relative overflow-hidden">
              {/* Receipt pattern top */}
              <div className="absolute top-0 left-0 w-full h-2 bg-[radial-gradient(circle,transparent_50%,#fff_50%)] bg-[length:10px_10px] rotate-180"></div>
              
              <div className="mt-2 text-center border-b-2 border-dashed border-gray-300 pb-6 mb-6">
                <h3 className="text-xl font-black uppercase tracking-widest">RECEIPT</h3>
                <p className="text-xs text-gray-500">BOOKMYBEAT MARKETPLACE</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                   <span className="font-bold">Artist</span>
                   <span>{selectedArtist?.name || '---'}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="font-bold">Service Fee</span>
                   <span>$40.00</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="font-bold">Escrow Fee</span>
                   <span>$25.00</span>
                </div>
                <div className="flex justify-between text-sm pt-4 border-t border-gray-200">
                   <span className="font-bold">Subtotal</span>
                   <span>$650.00</span>
                </div>
              </div>

              <div className="bg-black text-white p-4 rounded-lg flex justify-between items-center mb-6">
                <span className="text-sm font-medium">TOTAL</span>
                <span className="text-xl font-bold">$715.00</span>
              </div>

              <div className="text-center">
                 <div className="inline-block px-3 py-1 border border-black rounded-full text-xs font-bold">PENDING PAYMENT</div>
                 <div className="mt-4 opacity-50">
                    <div className="h-8 w-full bg-current" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 10% 50%)' }}></div>
                 </div>
              </div>

              {/* Receipt pattern bottom */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-[radial-gradient(circle,transparent_50%,#fff_50%)] bg-[length:10px_10px]"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookingFlow;