
import React, { useState } from 'react';
import { Upload, ChevronRight, Check, Music, Camera, DollarSign } from 'lucide-react';
import { GridScan } from '../components/GridScan';

const ArtistOnboard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form State (Mock)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'DJ',
    bio: '',
    price: '',
  });

  const handleNext = () => setStep(step + 1);
  const handleSubmit = () => setIsSubmitted(true);

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-dark relative overflow-hidden">
        {/* Success Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            <GridScan
                enableWebcam={false}
                scanColor="#10B981" // Green for success
                linesColor="#1a1a1a"
                scanOpacity={0.2}
                bloomIntensity={0.5}
                gridScale={0.08}
                lineStyle="dashed"
                scanDirection="pingpong"
                enablePost={true}
            />
        </div>

        <div className="max-w-md w-full glass-panel p-8 rounded-2xl text-center border border-electric/30 shadow-[0_0_40px_rgba(179,33,255,0.1)] relative z-10 backdrop-blur-xl">
          <div className="w-20 h-20 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-electric" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Profile Submitted!</h2>
          <p className="text-gray-400 mb-8">
            Your profile is under review. Our curation team will verify your media within 24 hours.
          </p>
          <button className="w-full py-3 bg-electric hover:bg-electric/90 text-white font-bold rounded-lg transition-colors">
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-dark relative overflow-hidden">
      
      {/* Background Atmosphere - PURPLE DASHED BACKWARD */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <GridScan
            enableWebcam={false}
            scanColor="#B321FF" 
            linesColor="#1f1f1f"
            scanOpacity={0.15}
            bloomIntensity={0.3}
            gridScale={0.08}
            lineStyle="dashed"
            scanDirection="backward"
            enablePost={true}
        />
        {/* Gradient overlay to soften the grid at edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/40 to-dark" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-2">
            <span className={`text-xs font-bold tracking-wider ${step >= 1 ? 'text-electric' : 'text-gray-600'}`}>01 BASIC</span>
            <span className={`text-xs font-bold tracking-wider ${step >= 2 ? 'text-electric' : 'text-gray-600'}`}>02 MEDIA</span>
            <span className={`text-xs font-bold tracking-wider ${step >= 3 ? 'text-electric' : 'text-gray-600'}`}>03 DETAILS</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-electric transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="glass-panel p-8 md:p-10 rounded-2xl border border-white/5 shadow-2xl backdrop-blur-xl">
          
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-white mb-2">Join the Roster</h1>
                <p className="text-gray-400">Let's start with your stage name and vibe.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Stage Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-electric focus:ring-1 focus:ring-electric focus:outline-none transition-all"
                  placeholder="e.g. DJ Neon"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                <div className="grid grid-cols-3 gap-3">
                  {['DJ', 'Band', 'Soloist'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFormData({...formData, category: cat})}
                      className={`py-3 rounded-lg border text-sm font-semibold transition-all ${
                        formData.category === cat 
                          ? 'bg-electric text-white border-electric' 
                          : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-electric focus:ring-1 focus:ring-electric focus:outline-none transition-all"
                  placeholder="artist@example.com"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-white mb-2">Showcase Your Talent</h1>
                <p className="text-gray-400">High quality media gets 3x more bookings.</p>
              </div>

              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-electric/20 transition-colors">
                  <Camera className="w-6 h-6 text-gray-400 group-hover:text-electric" />
                </div>
                <h3 className="text-white font-medium mb-1">Upload Profile Photo</h3>
                <p className="text-xs text-gray-500">JPG, PNG up to 5MB</p>
              </div>

              <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-electric/20 transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 group-hover:text-electric" />
                </div>
                <h3 className="text-white font-medium mb-1">Upload Demo Reel (Audio/Video)</h3>
                <p className="text-xs text-gray-500">MP4, MP3 up to 50MB</p>
              </div>
              
              <div className="bg-blue-900/20 border border-blue-500/20 p-4 rounded-lg">
                <p className="text-xs text-blue-200">
                  <span className="font-bold">Pro Tip:</span> Include live performance footage showing crowd interaction.
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-white mb-2">Final Details</h1>
                <p className="text-gray-400">Set your bio and base rate.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Artist Bio</label>
                <textarea 
                  rows={4}
                  className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-electric focus:ring-1 focus:ring-electric focus:outline-none transition-all"
                  placeholder="Tell hosts about your style and experience..."
                ></textarea>
                <div className="flex justify-end mt-1">
                  <button className="text-xs text-electric hover:underline">Use Bio Template</button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Base Hourly Rate ($)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-gray-500" />
                  </div>
                  <input 
                    type="number"
                    className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:border-electric focus:ring-1 focus:ring-electric focus:outline-none transition-all"
                    placeholder="200"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 mt-4">
                <input type="checkbox" className="mt-1 bg-black border-white/20 rounded text-electric focus:ring-electric" />
                <span className="text-xs text-gray-400">
                  I agree to the <a href="#" className="text-white hover:underline">Terms of Service</a> and confirm I own rights to my uploaded media.
                </span>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-10 pt-6 border-t border-white/10">
            {step > 1 ? (
              <button 
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 text-gray-400 font-medium hover:text-white transition-colors"
              >
                Back
              </button>
            ) : ( <div></div> )}

            <button 
              onClick={step === 3 ? handleSubmit : handleNext}
              className="px-8 py-3 bg-white text-dark font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              {step === 3 ? 'Submit Profile' : 'Next Step'}
              {step !== 3 && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArtistOnboard;
