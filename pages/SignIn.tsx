import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mic, Search, ArrowRight, Lock, Mail } from 'lucide-react';
import Logo from '../components/Logo';

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'artist' | 'host'>('artist');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      if (role === 'artist') {
        navigate('/artist-dashboard');
      } else {
        navigate('/artists'); // Redirect hosts to directory for now
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-dark">
      {/* Left Panel - Visual */}
      <div className="hidden md:flex w-1/2 bg-surface relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-electric/20 via-dark to-dark opacity-70"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        
        <div className="relative z-10 max-w-lg">
          <Logo className="mb-8 scale-125 origin-left" />
          <h2 className="text-4xl font-black text-white mb-6 leading-tight">
            Manage your <span className="text-electric">career</span>.<br />
            Control your <span className="text-neon">sound</span>.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Join thousands of artists using BookMyBeat to secure gigs, manage payments, and grow their fanbase without the hassle.
          </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-24 relative">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-gray-400">Please enter your details to sign in.</p>
          </div>

          {/* Role Toggle */}
          <div className="bg-white/5 p-1 rounded-lg flex mb-8">
            <button
              onClick={() => setRole('artist')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md text-sm font-semibold transition-all ${
                role === 'artist' 
                  ? 'bg-electric text-white shadow-[0_0_20px_rgba(179,33,255,0.3)]' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Mic className="w-4 h-4" /> I'm an Artist
            </button>
            <button
              onClick={() => setRole('host')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md text-sm font-semibold transition-all ${
                role === 'host' 
                  ? 'bg-neon text-dark shadow-[0_0_20px_rgba(59,201,255,0.3)]' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" /> I'm a Host
            </button>
          </div>

          <form onSubmit={handleSignIn} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition-all"
                  placeholder="••••••••"
                />
              </div>
              <div className="flex justify-end mt-2">
                <a href="#" className="text-xs text-electric hover:text-electric/80">Forgot password?</a>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2 ${
                role === 'artist' 
                  ? 'bg-electric hover:bg-electric/90 shadow-[0_0_20px_rgba(179,33,255,0.4)]' 
                  : 'bg-neon text-dark hover:bg-neon/90 shadow-[0_0_20px_rgba(59,201,255,0.4)]'
              }`}
            >
              {isLoading ? (
                <span className="animate-pulse">Signing in...</span>
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link to={role === 'artist' ? "/artist-onboard" : "/"} className="text-white font-semibold hover:underline">
                Join as {role === 'artist' ? 'Artist' : 'Host'}
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignIn;