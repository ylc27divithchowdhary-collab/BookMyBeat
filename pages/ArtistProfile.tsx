import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_ARTISTS } from '../constants';
import { MapPin, Star, Play, Music, ArrowRight, Share2, CheckCircle, AlertTriangle, Clock } from 'lucide-react';

const ArtistProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const artist = MOCK_ARTISTS.find(a => a.id === id);

  if (!artist) {
    return <div className="p-20 text-center text-white">Artist not found</div>;
  }

  return (
    <div className="min-h-screen bg-dark pb-20">
      {/* Verification Status Banner */}
      {artist.verificationStatus === 'pending' && (
        <div className="bg-yellow-500/20 border-b border-yellow-500/50 p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-yellow-200">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">Pending Verification:</span> 
            <span>This profile is currently under review by our curation team. Some features may be limited.</span>
          </div>
        </div>
      )}
      
      {artist.verificationStatus === 'rejected' && (
        <div className="bg-red-500/20 border-b border-red-500/50 p-4 text-center">
          <div className="flex items-center justify-center gap-2 text-red-200">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-semibold">Profile Issues:</span> 
            <span>This profile has been flagged. Please check your admin dashboard for details.</span>
          </div>
        </div>
      )}

      {/* Banner / Hero */}
      <div className="relative h-64 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent z-10" />
        <img 
          src={artist.image} 
          alt={artist.name} 
          className={`w-full h-full object-cover blur-sm scale-110 ${artist.verificationStatus === 'pending' ? 'grayscale opacity-50' : 'opacity-60'}`} 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-32">
        <div className="flex flex-col md:flex-row items-end md:items-start gap-8">
          {/* Main Image */}
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border-4 border-dark shadow-2xl shrink-0 bg-surface">
            <img 
              src={artist.image} 
              alt={artist.name} 
              className={`w-full h-full object-cover ${artist.verificationStatus === 'pending' ? 'grayscale' : ''}`} 
            />
          </div>

          {/* Info Header */}
          <div className="flex-grow pt-4 md:pt-12 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <span className="text-electric font-bold tracking-widest text-xs uppercase">{artist.category}</span>
                  {artist.verificationStatus === 'verified' && <CheckCircle className="w-4 h-4 text-neon" />}
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-2">{artist.name}</h1>
                <div className="flex items-center justify-center md:justify-start text-gray-400 gap-4 mb-4">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" /> {artist.location}
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" /> {artist.rating} ({artist.reviewCount})
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-0 flex gap-3 justify-center">
                <button className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white border border-white/10 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
                <Link 
                  to={`/book?artistId=${artist.id}`}
                  className={`px-8 py-3 font-bold rounded-full shadow-lg transition-all flex items-center gap-2 ${
                    artist.verificationStatus === 'pending' 
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed opacity-75' 
                      : 'bg-neon hover:bg-neon/90 text-dark shadow-[0_0_15px_rgba(59,201,255,0.4)] hover:shadow-[0_0_25px_rgba(59,201,255,0.6)]'
                  }`}
                  onClick={(e) => artist.verificationStatus === 'pending' && e.preventDefault()}
                >
                  {artist.verificationStatus === 'pending' ? 'Booking Unavailable' : 'Book Now'} 
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          
          {/* Left Column: Bio & Details */}
          <div className="lg:col-span-2 space-y-8">
            <section className="glass-panel p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Music className="w-5 h-5 text-electric" /> About
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                {artist.bio}
              </p>
              <div className="flex flex-wrap gap-2">
                {artist.genres.map((genre, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
                    {genre}
                  </span>
                ))}
              </div>
            </section>

            <section className="glass-panel p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">Featured Media</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {/* Fake Media Players */}
                 <div className="aspect-video bg-black rounded-lg border border-white/10 flex items-center justify-center relative group cursor-pointer overflow-hidden">
                    <img src={`https://picsum.photos/400/300?random=${artist.id}`} alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform" />
                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:bg-electric transition-colors z-10">
                      <Play className="w-5 h-5 text-white fill-current ml-1" />
                    </div>
                 </div>
                 <div className="aspect-video bg-black rounded-lg border border-white/10 flex items-center justify-center relative group cursor-pointer overflow-hidden">
                    <img src={`https://picsum.photos/400/300?random=${Number(artist.id) + 10}`} alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform" />
                    <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:bg-electric transition-colors z-10">
                      <Play className="w-5 h-5 text-white fill-current ml-1" />
                    </div>
                 </div>
              </div>
            </section>
          </div>

          {/* Right Column: Pricing & Logistics */}
          <div className="space-y-6">
            <div className={`glass-panel p-6 rounded-2xl border-l-4 ${artist.verificationStatus === 'pending' ? 'border-yellow-500' : 'border-electric'}`}>
              <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">Price Estimate</h3>
              <div className="text-3xl font-black text-white mb-1">{artist.priceRange}</div>
              <p className="text-xs text-gray-500 mb-6">Based on a 2-4 hour standard performance.</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Response Time</span>
                  <span className="text-white">~2 hours</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Instant Book</span>
                  <span className={artist.verificationStatus === 'pending' ? 'text-gray-500' : 'text-neon'}>
                    {artist.verificationStatus === 'pending' ? 'Disabled' : 'Available'}
                  </span>
                </div>
              </div>

              {artist.verificationStatus !== 'pending' && (
                <Link 
                  to={`/book?artistId=${artist.id}`}
                  className="block w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold rounded-lg text-center transition-colors"
                >
                  Check Availability
                </Link>
              )}
            </div>

            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="font-bold text-white mb-4">Equipment</h4>
              <ul className="text-sm text-gray-400 space-y-2 list-disc pl-4">
                <li>Professional PA System</li>
                <li>Lighting Rig (Basic)</li>
                <li>Wireless Microphones</li>
                <li>DJ Controller (Pioneer)</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArtistProfile;