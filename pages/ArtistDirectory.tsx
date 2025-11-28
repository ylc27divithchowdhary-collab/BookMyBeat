
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_ARTISTS, GENRES, IMAGE_POOL } from '../constants';
import { Search, Filter, Star, MapPin, CheckCircle, Clock, Music, Zap, DollarSign, ArrowRight, Loader, AlertCircle, Percent, Sparkles, X, Bot, ChevronDown } from 'lucide-react';
import { Artist } from '../types';
import { GridScan } from '../components/GridScan';

// Extended interface to include dynamic match data
interface MatchedArtist extends Artist {
  matchScore?: number;
  matchReason?: string;
}

const MOODS = ['Hype', 'Chill', 'Romantic', 'Classy', 'Underground', 'Euphoric', 'Dark', 'Funky'];

const ArtistDirectory: React.FC = () => {
  // Form State
  const [formData, setFormData] = useState({
    genre: '',
    mood: '',
    budget: '',
    location: ''
  });

  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [matchStatus, setMatchStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [responseMessage, setResponseMessage] = useState('');
  const [showBanner, setShowBanner] = useState(false);
  
  // Data State for AI Matches
  const [matchedArtists, setMatchedArtists] = useState<MatchedArtist[]>([]);

  // Local filtering for "Browse" section (fallback)
  const [browseGenre, setBrowseGenre] = useState<string>('All');
  
  // Auto-dismiss banner effect
  useEffect(() => {
    if (matchStatus === 'success') {
      setShowBanner(true);
      const timer = setTimeout(() => setShowBanner(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [matchStatus]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // If the image fails to load, replace it with a random one from the pool
    e.currentTarget.src = IMAGE_POOL[Math.floor(Math.random() * IMAGE_POOL.length)];
  };

  const scrollToBrowse = () => {
    document.getElementById('browse-roster')?.scrollIntoView({ behavior: 'smooth' });
  };

  const findMatch = async () => {
    if (!formData.genre || !formData.mood || !formData.budget || !formData.location) {
      alert("Please fill in all fields to find your perfect match.");
      return;
    }

    setIsSubmitting(true);
    setMatchStatus('idle');
    setMatchedArtists([]);

    try {
      const response = await fetch('https://siddsharma.app.n8n.cloud/webhook-test/dj-matcher', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          genre: formData.genre,
          mood: formData.mood,
          budget: formData.budget,
          location: formData.location
        }),
      });

      if (response.ok) {
        // Parse the JSON data from n8n
        const data = await response.json();
        
        // --- ROBUST EXTRACTION STRATEGY ---
        const extractCandidates = (root: any): any[] => {
            const found: any[] = [];
            const traverse = (node: any) => {
                if (!node || typeof node !== 'object') return;
                const name = node.name || node.artist_name || node.artist;
                if (name && typeof name === 'string') {
                   found.push(node);
                   return; 
                }
                if (Array.isArray(node)) {
                    node.forEach(child => traverse(child));
                } else {
                    Object.values(node).forEach(child => traverse(child));
                }
            };
            traverse(root);
            return found;
        };

        const candidates = extractCandidates(data);

        // 2. Map recommendations to Artist data
        const enrichedMatches = candidates.map((rec, index) => {
          if (!rec) return null;

          const searchName = (rec.name || rec.artist_name || rec.artist || '').toString().trim();
          const searchId = (rec.artist_id || rec.id || rec.user_id || '').toString().trim();
          const normalizedSearchName = searchName.toLowerCase();

          let rawScore = rec.match_score || rec.score || rec.confidence;
          let matchScore: number | undefined;
          
          if (rawScore !== undefined) {
             const num = Number(rawScore);
             if (!isNaN(num)) {
                 matchScore = num <= 1 ? Math.round(num * 100) : Math.round(num);
             }
          }

          const reasoning = rec.mood_match || rec.reasoning || rec.match_reason;
          let matchedProfile: Artist | undefined;

          if (searchId) {
            matchedProfile = MOCK_ARTISTS.find(a => a.id === searchId);
          }

          if (!matchedProfile && normalizedSearchName) {
             matchedProfile = MOCK_ARTISTS.find(a => {
                const aName = a.name.toLowerCase();
                return aName === normalizedSearchName || 
                       aName.includes(normalizedSearchName) || 
                       normalizedSearchName.includes(aName);
             });
          }

          if (matchedProfile) {
              return {
                  ...matchedProfile,
                  matchScore: matchScore,
                  matchReason: reasoning
              } as MatchedArtist;
          }

          let genres: string[] = [];
          if (rec.genres) {
              if (Array.isArray(rec.genres)) {
                  genres = rec.genres;
              } else if (typeof rec.genres === 'string') {
                  genres = rec.genres.split(',').map((g: string) => g.trim());
              } else if (typeof rec.genres === 'object') {
                  genres = Object.values(rec.genres);
              }
          }
          if (genres.length === 0) genres = ['Multi-Genre'];

          const explanation = reasoning ? `${reasoning}\n\n` : '';
          const description = rec.description || rec.bio || '';
          const fullBio = (explanation + description).trim() || 'Matched via AI based on your preferences.';

          let displayPrice = 'Contact for pricing';
          const rawPrice = rec.price_range || rec.hourly_rate_usd;
          if (rawPrice) {
              const val = rawPrice.toString();
              if (val === '$') displayPrice = 'Budget Friendly';
              else if (val === '$$') displayPrice = 'Standard Rates';
              else if (val === '$$$') displayPrice = 'Premium';
              else if (val.includes('$')) displayPrice = val;
              else displayPrice = `$${val}/hr`;
          }

          const fallbackImageIndex = Math.abs(searchName.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0)) % IMAGE_POOL.length;
          const fallbackImage = IMAGE_POOL[fallbackImageIndex];
          
          let dynamicImage = rec.image_url || rec.image;
          if (dynamicImage && (dynamicImage.includes('example.com') || dynamicImage.includes('placeholder'))) {
              dynamicImage = null;
          }

          return {
            id: rec.artist_id || rec.id || `ai-match-${index}-${Date.now()}`,
            name: searchName || "Unknown Artist",
            category: 'Artist',
            genres: genres,
            priceRange: displayPrice,
            rating: Number(rec.rating) || 5.0,
            reviewCount: 0,
            location: rec.location || formData.location || 'Online',
            image: dynamicImage || fallbackImage,
            bio: fullBio,
            verificationStatus: 'verified',
            matchScore: matchScore,
            matchReason: reasoning
          } as MatchedArtist;
        });

        const validMatches = enrichedMatches.filter(Boolean) as MatchedArtist[];
        const uniqueMatches = Array.from(new Map(validMatches.map(item => [item.id, item])).values());

        if (uniqueMatches.length > 0) {
          setMatchedArtists(uniqueMatches);
          setMatchStatus('success');
          setResponseMessage(`We found ${uniqueMatches.length} match${uniqueMatches.length === 1 ? '' : 'es'} for you!`);
        } else {
          setMatchStatus('error');
          setResponseMessage("Our AI couldn't find a direct match. Please try adjusting your criteria.");
        }
      } else {
        throw new Error('Webhook failed');
      }
    } catch (error) {
      console.error('Matching error:', error);
      setMatchStatus('error');
      setResponseMessage("We couldn't connect to the AI matcher. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredArtists = MOCK_ARTISTS.filter(artist => 
    browseGenre === 'All' || artist.genres.includes(browseGenre)
  );

  return (
    <div className="min-h-screen bg-dark">
      
      {/* AI MATCHER SECTION - FULL PAGE HERO */}
      <div className="relative min-h-[calc(100vh-64px)] flex flex-col justify-center items-center bg-dark/50 border-b border-white/5 overflow-hidden">
        {/* Animated Background Grid - NEON BLUE DOTTED */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            <GridScan
                enableWebcam={false}
                scanColor="#3BC9FF" 
                linesColor="#1f1f1f"
                scanOpacity={0.25}
                bloomIntensity={0.5}
                gridScale={0.06}
                lineStyle="dotted"
                scanDirection="forward"
                enablePost={true}
            />
             {/* Fade overlay */}
             <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-dark to-transparent" />
        </div>

        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tight">
              Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-cyan-400 animate-pulse-slow">Artist</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
              Tell us what you need. Our AI matcher connects you with the perfect sound for your event.
            </p>
          </div>

          {matchStatus === 'success' ? (
            <div className="animate-fadeIn w-full relative">
              
              {/* Subtle background grid behind results to frame it */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-50" />

              <div className="max-w-[950px] mx-auto flex flex-col items-center relative z-10">
                
                {/* Success Banner (Auto Dismissing) */}
                {showBanner && (
                    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-fadeIn">
                        <div className="bg-[#0a0a0a]/90 backdrop-blur-xl border border-electric/30 rounded-2xl px-6 py-4 flex items-center gap-4 shadow-[0_0_50px_rgba(179,33,255,0.2)] min-w-[320px]">
                            <div className="p-2 bg-electric/20 rounded-full text-electric animate-pulse">
                                <Sparkles size={20} strokeWidth={2.5} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm">AI Match Successful</h3>
                                <p className="text-xs text-electric/80">Found {matchedArtists.length} optimal match{matchedArtists.length !== 1 ? 'es' : ''}.</p>
                            </div>
                            <button 
                                onClick={() => setShowBanner(false)} 
                                className="ml-auto p-1 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X size={16}/>
                            </button>
                        </div>
                    </div>
                )}

                {/* RENDER MATCHED ARTISTS */}
                <div className="flex flex-wrap justify-center gap-10 w-full mt-4">
                    {matchedArtists.map((artist) => (
                    <Link key={artist.id} to={`/artist/${artist.id}`} className="group relative w-full max-w-sm">
                        
                        {/* Shadow Halo */}
                        <div className="absolute -inset-1 bg-gradient-to-b from-electric/0 via-electric/10 to-neon/20 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        
                        <div className="relative h-full bg-[#121212] border border-white/5 group-hover:border-electric/40 rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-all duration-500 transform hover:-translate-y-2 flex flex-col">
                            
                            {/* Inner Top Gradient for depth */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-50 transition-opacity z-10 pointer-events-none" />

                            <div className="relative aspect-[4/5] overflow-hidden">
                                <img 
                                src={artist.image} 
                                alt={artist.name}
                                onError={handleImageError} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                                />
                                {/* Overlay Gradient for readability */}
                                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90 opacity-90" />
                                
                                {/* PREMIUM AI BADGE */}
                                <div className="absolute top-5 left-5 z-20">
                                    <div className="bg-black/40 backdrop-blur-md border border-electric/30 rounded-2xl p-2.5 flex flex-col items-center min-w-[64px] shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:border-electric/60 transition-colors">
                                        <div className="flex items-center gap-1 mb-1">
                                            <Bot className="w-3.5 h-3.5 text-electric animate-pulse" />
                                            <span className="text-[9px] font-black text-white/90 uppercase tracking-widest">AI MATCH</span>
                                        </div>
                                        {artist.matchScore && (
                                            <div className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-electric leading-none">
                                                {artist.matchScore}%
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="p-7 flex flex-col flex-grow relative -mt-6 bg-[#121212] rounded-t-[2rem] z-10 border-t border-white/5">
                                {/* Header Row */}
                                <div className="flex justify-between items-start mb-4">
                                    <div className="pr-4">
                                        <h3 className="text-2xl font-black text-white group-hover:text-electric transition-colors leading-tight mb-2">{artist.name}</h3>
                                        <div className="flex items-center text-gray-400 text-xs font-medium">
                                            <MapPin className="w-3.5 h-3.5 mr-1.5 text-gray-500" /> 
                                            <span className="opacity-60">{artist.location}</span>
                                        </div>
                                    </div>
                                    
                                    {/* Rating - Right Aligned */}
                                    <div className="flex flex-col items-end pl-2 border-l border-white/5">
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-lg font-bold text-white">{artist.rating}</span>
                                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                                        </div>
                                        <span className="text-[10px] text-gray-600 uppercase font-bold tracking-wider">Rating</span>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-5" />

                                {/* Genre Tags - Pill Shaped */}
                                {artist.genres && (
                                    <div className="flex flex-wrap gap-2 mb-5">
                                        {artist.genres.slice(0, 3).map((g: string, i: number) => (
                                        <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 text-xs font-semibold text-gray-300 flex items-center gap-1.5 transition-all">
                                            <Music className="w-3 h-3 text-neon/70" /> {g}
                                        </span>
                                        ))}
                                    </div>
                                )}

                                {artist.matchReason && (
                                    <div className="mb-6 relative">
                                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-electric/30 rounded-full" />
                                        <p className="pl-3 text-xs text-gray-400 italic line-clamp-2 leading-relaxed opacity-80">
                                            "{artist.matchReason}"
                                        </p>
                                    </div>
                                )}

                                {/* Footer: Price & CTA */}
                                <div className="mt-auto flex items-end justify-between">
                                    <div>
                                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Est. Price</p>
                                        <p className="text-xl font-black text-neon/90 tracking-tight">{artist.priceRange}</p>
                                    </div>
                                    
                                    <span className="group/btn relative px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-xs font-bold text-white overflow-hidden transition-all hover:border-neon/50 hover:text-white hover:shadow-[0_0_20px_rgba(59,201,255,0.2)]">
                                        <span className="relative z-10 flex items-center gap-2">
                                            View Profile <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                                        </span>
                                        <div className="absolute inset-0 bg-neon/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    ))}
                </div>
                
                {/* Reset Button */}
                <button 
                  onClick={() => { setMatchStatus('idle'); setMatchedArtists([]); setShowBanner(false); }}
                  className="mt-12 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white hover:bg-white/5 transition-all"
                >
                  Start New Search
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto w-full">
              {matchStatus === 'error' && (
                <div className="max-w-lg mx-auto mb-8 bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3 text-red-200 backdrop-blur-md">
                   <AlertCircle className="w-5 h-5 flex-shrink-0" />
                   <p>{responseMessage}</p>
                </div>
              )}

              {/* Input Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                
                {/* Card 1: Genre */}
                <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-electric/50 transition-colors group backdrop-blur-xl bg-black/40">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-electric/20 rounded-lg text-electric group-hover:scale-110 transition-transform">
                      <Music className="w-5 h-5" />
                    </div>
                    <label className="font-bold text-white">Genre</label>
                  </div>
                  <select 
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-electric focus:outline-none appearance-none cursor-pointer"
                    value={formData.genre}
                    onChange={(e) => handleInputChange('genre', e.target.value)}
                  >
                    <option value="" disabled>Select Vibe</option>
                    {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>

                {/* Card 2: Mood */}
                <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-neon/50 transition-colors group backdrop-blur-xl bg-black/40">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-neon/20 rounded-lg text-neon group-hover:scale-110 transition-transform">
                      <Zap className="w-5 h-5" />
                    </div>
                    <label className="font-bold text-white">Mood</label>
                  </div>
                  <select 
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon focus:outline-none appearance-none cursor-pointer"
                    value={formData.mood}
                    onChange={(e) => handleInputChange('mood', e.target.value)}
                  >
                    <option value="" disabled>Select Energy</option>
                    {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>

                {/* Card 3: Budget */}
                <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-electric/50 transition-colors group backdrop-blur-xl bg-black/40">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400 group-hover:scale-110 transition-transform">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <label className="font-bold text-white">Budget</label>
                  </div>
                  <input 
                    type="number" 
                    placeholder="e.g. 500"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-electric focus:outline-none placeholder-gray-600"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                  />
                </div>

                {/* Card 4: Location */}
                <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-neon/50 transition-colors group backdrop-blur-xl bg-black/40">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 group-hover:scale-110 transition-transform">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <label className="font-bold text-white">Location</label>
                  </div>
                  <input 
                    type="text" 
                    placeholder="City, State"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon focus:outline-none placeholder-gray-600"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button 
                  onClick={findMatch}
                  disabled={isSubmitting}
                  className="group relative inline-flex items-center justify-center px-12 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-neon to-cyan-500 rounded-full hover:shadow-[0_0_40px_rgba(59,201,255,0.5)] hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-5 h-5 mr-2 animate-spin" /> Matching...
                    </>
                  ) : (
                    <>
                      Find My Artist <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                  
                  <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
                </button>
                <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest">Powered by AI Matching</p>
              </div>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <button 
            onClick={scrollToBrowse}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors animate-bounce cursor-pointer z-20 group"
        >
            <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">Browse All</span>
                <ChevronDown className="w-8 h-8 opacity-50 group-hover:opacity-100" />
            </div>
        </button>

      </div>

      {/* BROWSE GRID SECTION (Fallback/All) */}
      <div id="browse-roster" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 bg-dark border-t border-white/5">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-black text-white">Full Roster</h2>
            
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                className="bg-surface border border-white/10 rounded-lg px-4 py-2 text-gray-300 text-sm focus:outline-none cursor-pointer hover:border-white/30 transition-colors"
                value={browseGenre}
                onChange={(e) => setBrowseGenre(e.target.value)}
              >
                <option value="All">All Genres</option>
                {GENRES.map(genre => (
                  <option key={genre} value={genre} className="bg-dark">{genre}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArtists.map(artist => (
              <Link key={artist.id} to={`/artist/${artist.id}`} className="group block h-full">
                <div className="h-full bg-surface border border-white/5 rounded-[2rem] overflow-hidden hover:border-neon/50 hover:shadow-[0_0_30px_rgba(59,201,255,0.1)] transition-all duration-300 flex flex-col">
                  <div className="relative aspect-square overflow-hidden bg-white/5">
                    <img 
                      src={artist.image} 
                      alt={artist.name}
                      onError={handleImageError}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${artist.verificationStatus === 'pending' ? 'grayscale opacity-70' : ''}`} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-white/10">
                        {artist.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-neon transition-colors">{artist.name}</h3>
                      <div className="flex items-center space-x-1 text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded-md border border-yellow-500/20">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs font-bold">{artist.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-400 text-xs mb-4">
                      <MapPin className="w-3 h-3 mr-1" />
                      {artist.location}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {artist.genres.slice(0, 3).map((g, i) => (
                        <span key={i} className="text-[10px] font-semibold text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                          {g}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Starting at</span>
                        <span className="text-white font-bold">{artist.priceRange.split('-')[0]}</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon group-hover:text-black transition-colors">
                          <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
    </div>
  );
};

export default ArtistDirectory;
