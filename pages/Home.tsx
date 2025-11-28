
import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, Search, ChevronDown, ShieldCheck, DollarSign, ArrowRight, TrendingUp, Activity, Star, Zap, Globe, Headphones, Clock, CheckCircle } from 'lucide-react';
import { GridScan } from '../components/GridScan';
import Logo from '../components/Logo';
import { MOCK_ARTISTS, MOCK_BOOKINGS } from '../constants';

const Home: React.FC = () => {
  // Get top rated artists for sidebar
  const topArtists = [...MOCK_ARTISTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
  
  // Get recent bookings for sidebar
  const recentBookings = MOCK_BOOKINGS.slice(0, 5);

  // SVG Noise Pattern for Grain Texture
  const noisePattern = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E`;

  const scrollToContent = () => {
    const element = document.getElementById('marketplace-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-dark font-sans selection:bg-electric selection:text-white pb-20 overflow-x-hidden">
      
      {/* GLOBAL BACKGROUND - Fixed position to persist across sections */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <GridScan
            enableWebcam={false}
            scanColor="#B321FF"
            linesColor="#1a1a1a"
            scanOpacity={0.25}
            bloomIntensity={0.6}
            gridScale={0.06}
            enablePost={true}
        />
        {/* Ambient Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-electric/5 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-neon/5 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* SECTION 1: MINIMAL HERO */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4">
          <div className="transform transition-transform hover:scale-105 duration-700 mb-8 p-8 relative">
             <div className="absolute inset-0 bg-electric/20 blur-3xl rounded-full opacity-20 animate-pulse-slow"></div>
             <Logo iconSize={80} textSize="text-5xl md:text-7xl" className="relative z-10" />
          </div>
          
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-white to-gray-400 text-lg md:text-2xl font-light tracking-[0.2em] uppercase animate-fadeIn max-w-2xl leading-relaxed mb-4">
              Revolutionizing Music <span className="text-electric mx-2">—</span> One Gig At A Time
          </h1>

          {/* Scroll Indicator */}
          <button 
            onClick={scrollToContent}
            className="absolute bottom-12 flex flex-col items-center gap-3 animate-bounce opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
          >
             <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">Scroll to explore</span>
             <ChevronDown className="w-6 h-6 text-gray-400" />
          </button>
      </section>

      {/* SECTION 2 & 3: MAIN CONTENT GRID (MARKETPLACE) */}
      <section id="marketplace-section" className="relative z-10 w-full max-w-[1600px] mx-auto px-6 py-24">
          
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              
              {/* LEFT COLUMN: TRENDING TALENT (SECTION 3 LEFT) */}
              <div className="hidden xl:flex flex-col gap-6 col-span-3 sticky top-24 pt-4">
                  <div className="glass-panel p-6 rounded-[2rem] border border-white/5 bg-[#0a0a0a]/40 backdrop-blur-xl relative overflow-hidden">
                       <div className="flex items-center gap-3 mb-6">
                           <div className="p-2 bg-electric/10 rounded-lg">
                               <TrendingUp className="w-5 h-5 text-electric" />
                           </div>
                           <h3 className="text-sm font-bold text-white uppercase tracking-wider">Trending Talent</h3>
                       </div>
                       
                       <div className="space-y-4">
                           {topArtists.map((artist) => (
                               <Link key={artist.id} to={`/artist/${artist.id}`} className="flex items-center gap-3 group p-2 rounded-xl hover:bg-white/5 transition-colors">
                                   <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 group-hover:border-electric transition-colors">
                                       <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                                   </div>
                                   <div className="flex-1 min-w-0">
                                       <h4 className="text-sm font-bold text-gray-200 truncate">{artist.name}</h4>
                                       <div className="flex items-center gap-1 text-[10px] text-gray-500">
                                           <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                           <span>{artist.rating}</span>
                                           <span className="mx-1">•</span>
                                           <span>{artist.category}</span>
                                       </div>
                                   </div>
                               </Link>
                           ))}
                       </div>
                       
                       <div className="mt-6 pt-4 border-t border-white/5 text-center">
                           <Link to="/artists" className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest font-bold">View Top 100</Link>
                       </div>
                  </div>
              </div>

              {/* MIDDLE COLUMN: DUAL CARDS (SECTION 2) */}
              <div className="col-span-1 xl:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* CARD 1: FOR TALENT */}
                  <div className="group relative rounded-[2.5rem] overflow-hidden min-h-[520px] border border-white/10 flex flex-col transition-all hover:border-electric/30 hover:shadow-[0_0_60px_rgba(179,33,255,0.15)]">
                      {/* Premium Glass Background */}
                      <div className="absolute inset-0 bg-[#121212]/60 backdrop-blur-[24px] z-0"></div>
                      <div className="absolute inset-0 pointer-events-none opacity-10 z-0 mix-blend-overlay" style={{ backgroundImage: `url("${noisePattern}")` }}></div>
                      {/* Gradient Spread */}
                      <div className="absolute inset-0 bg-gradient-to-br from-electric/20 via-transparent to-transparent opacity-80 z-0 pointer-events-none"></div>

                      <div className="relative z-10 p-10 flex flex-col h-full">
                          {/* Top Icon */}
                          <div className="absolute top-8 right-8 w-14 h-14 bg-white/5 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-electric/20 group-hover:border-electric/30 transition-all">
                              <Headphones className="w-7 h-7 text-gray-300 group-hover:text-electric transition-colors" />
                          </div>
                          
                          <div className="mt-auto">
                              <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-[1.1]">
                                  Get Gigs.<br/>
                                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-electric">Get Paid.</span>
                              </h2>
                              <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-sm">
                                  Set your rates, manage your calendar, and get booked for events that match your vibe.
                              </p>
                              
                              <Link to="/artist-onboard" className="w-full py-4 bg-electric text-white font-bold rounded-full flex items-center justify-center gap-2 hover:bg-electric/90 transition-all shadow-[0_0_25px_rgba(179,33,255,0.4)] hover:scale-[1.02]">
                                  Become an Artist <ArrowRight className="w-4 h-4" />
                              </Link>
                          </div>
                      </div>
                  </div>

                  {/* CARD 2: FOR HOSTS */}
                  <div className="group relative rounded-[2.5rem] overflow-hidden min-h-[520px] border border-white/10 flex flex-col transition-all hover:border-neon/30 hover:shadow-[0_0_60px_rgba(59,201,255,0.15)]">
                       {/* Premium Glass Background */}
                       <div className="absolute inset-0 bg-[#121212]/60 backdrop-blur-[24px] z-0"></div>
                       <div className="absolute inset-0 pointer-events-none opacity-10 z-0 mix-blend-overlay" style={{ backgroundImage: `url("${noisePattern}")` }}></div>
                       {/* Gradient Spread */}
                       <div className="absolute inset-0 bg-gradient-to-bl from-neon/20 via-transparent to-transparent opacity-80 z-0 pointer-events-none"></div>

                       <div className="relative z-10 p-10 flex flex-col h-full">
                          {/* Top Icon */}
                          <div className="absolute top-8 right-8 w-14 h-14 bg-white/5 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-neon/20 group-hover:border-neon/30 transition-all">
                              <Search className="w-7 h-7 text-gray-300 group-hover:text-neon transition-colors" />
                          </div>
                          
                          <div className="mt-auto">
                              <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-[1.1]">
                                  Book Talent.<br/>
                                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neon">Instant.</span>
                              </h2>
                              <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-sm">
                                  Search verified artists by genre, budget, and vibe. Secure booking protected by escrow.
                              </p>
                              
                              <Link to="/artists" className="w-full py-4 bg-neon text-dark font-bold rounded-full flex items-center justify-center gap-2 hover:bg-neon/90 transition-all shadow-[0_0_25px_rgba(59,201,255,0.4)] hover:scale-[1.02]">
                                  Find Artists <ArrowRight className="w-4 h-4" />
                              </Link>
                          </div>
                       </div>
                  </div>
              </div>

              {/* RIGHT COLUMN: LIVE MARKET (SECTION 3 RIGHT) */}
              <div className="hidden xl:flex flex-col gap-6 col-span-3 sticky top-24 pt-4">
                  <div className="glass-panel p-6 rounded-[2rem] border border-white/5 bg-[#0a0a0a]/40 backdrop-blur-xl relative overflow-hidden">
                       <div className="flex items-center justify-between mb-6">
                           <div className="flex items-center gap-3">
                               <div className="p-2 bg-neon/10 rounded-lg">
                                   <Activity className="w-5 h-5 text-neon" />
                               </div>
                               <h3 className="text-sm font-bold text-white uppercase tracking-wider">Live Market</h3>
                           </div>
                           <span className="flex h-2 w-2 relative">
                               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
                               <span className="relative inline-flex rounded-full h-2 w-2 bg-neon"></span>
                           </span>
                       </div>
                       
                       <div className="space-y-4">
                           {recentBookings.map((booking) => (
                               <div key={booking.id} className="p-3 bg-white/5 rounded-xl border border-white/5">
                                   <div className="flex justify-between items-start mb-1">
                                       <span className="text-xs font-bold text-white truncate max-w-[120px]">{booking.artistName}</span>
                                       <span className="text-xs font-mono text-neon font-bold">${booking.amount}</span>
                                   </div>
                                   <div className="flex justify-between items-end">
                                       <span className="text-[10px] text-gray-500 uppercase">{booking.eventName}</span>
                                       <span className="text-[10px] text-gray-600">2m ago</span>
                                   </div>
                               </div>
                           ))}
                       </div>

                       <div className="mt-6 pt-4 border-t border-white/5 text-center">
                           <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                               <span className="text-white font-bold">12</span> bookings in last hour
                           </p>
                       </div>
                  </div>
              </div>
          </div>

          {/* SECTION 4: TRUST & BENEFITS (Bottom Row) */}
          <div className="mt-20 border-t border-white/5 pt-12">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                  <div className="flex flex-col items-center text-center gap-3 group">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-electric/20 transition-colors">
                          <ShieldCheck className="w-6 h-6 text-gray-400 group-hover:text-electric" />
                      </div>
                      <div>
                          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Verified Pros</h4>
                          <p className="text-xs text-gray-500 mt-1">ID checked & vetted</p>
                      </div>
                  </div>
                  
                  <div className="flex flex-col items-center text-center gap-3 group">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neon/20 transition-colors">
                          <DollarSign className="w-6 h-6 text-gray-400 group-hover:text-neon" />
                      </div>
                      <div>
                          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Escrow Pay</h4>
                          <p className="text-xs text-gray-500 mt-1">Funds held securely</p>
                      </div>
                  </div>

                  <div className="flex flex-col items-center text-center gap-3 group">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                          <Zap className="w-6 h-6 text-gray-400 group-hover:text-purple-400" />
                      </div>
                      <div>
                          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Fast Setup</h4>
                          <p className="text-xs text-gray-500 mt-1">Book in minutes</p>
                      </div>
                  </div>

                  <div className="flex flex-col items-center text-center gap-3 group">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                          <Globe className="w-6 h-6 text-gray-400 group-hover:text-blue-400" />
                      </div>
                      <div>
                          <h4 className="text-white text-sm font-bold uppercase tracking-wider">Transparent</h4>
                          <p className="text-xs text-gray-500 mt-1">No hidden fees</p>
                      </div>
                  </div>
              </div>
          </div>

      </section>

    </div>
  );
};

export default Home;
