import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Users, DollarSign, Calendar, TrendingUp, Music, Clock, 
  CheckCircle, XCircle, MoreHorizontal, Settings, ExternalLink,
  ChevronRight, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ArtistDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock Data
  const stats = [
    { title: 'Total Earnings', value: '$12,450', change: '+15%', icon: DollarSign, color: 'electric' },
    { title: 'Profile Views', value: '3,240', change: '+8%', icon: Users, color: 'neon' },
    { title: 'Upcoming Gigs', value: '4', change: 'This Month', icon: Calendar, color: 'white' },
    { title: 'Avg. Rating', value: '4.9', change: '(120 reviews)', icon: TrendingUp, color: 'yellow-400' },
  ];

  const earningsData = [
    { name: 'Jan', amount: 1200 }, { name: 'Feb', amount: 1900 },
    { name: 'Mar', amount: 1500 }, { name: 'Apr', amount: 2400 },
    { name: 'May', amount: 2100 }, { name: 'Jun', amount: 3200 },
  ];

  const requests = [
    { id: 1, host: 'Sarah Jenkins', event: 'Summer Rooftop Party', date: 'Jul 15, 2024', offer: '$800', status: 'pending' },
    { id: 2, host: 'TechStart Corp', event: 'Product Launch', date: 'Jul 22, 2024', offer: '$1,500', status: 'pending' },
  ];

  const upcoming = [
    { id: 101, event: 'Wedding Reception', venue: 'The Grand Hotel', date: 'Jun 28, 2024', time: '19:00 - 23:00' },
    { id: 102, event: 'Downtown Jazz Night', venue: 'Blue Note Club', date: 'Jul 05, 2024', time: '20:00 - 22:00' },
  ];

  return (
    <div className="min-h-screen bg-dark pb-20">
      
      {/* Header */}
      <div className="bg-surface border-b border-white/5 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full border-2 border-electric p-1">
                <img 
                  src="https://picsum.photos/200/200?random=1" 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-3xl font-black text-white">Neon Pulse</h1>
                  <CheckCircle className="w-5 h-5 text-neon" />
                </div>
                <p className="text-gray-400 text-sm">Techno / House • Los Angeles, CA</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Link 
                to="/artist/1" 
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 flex items-center gap-2 text-sm font-medium transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> View Public Profile
              </Link>
              <button className="px-4 py-2 bg-electric hover:bg-electric/90 text-white rounded-lg flex items-center gap-2 text-sm font-bold shadow-[0_0_15px_rgba(179,33,255,0.3)] transition-colors">
                <Settings className="w-4 h-4" /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-surface/50 backdrop-blur border border-white/5 p-1 rounded-xl w-fit mb-8">
          {['overview', 'bookings', 'earnings', 'calendar'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-bold capitalize transition-all ${
                activeTab === tab 
                  ? 'bg-white text-dark shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="glass-panel p-5 rounded-xl border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all">
                  <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity text-${stat.color}`}>
                    <stat.icon className="w-12 h-12" />
                  </div>
                  <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">{stat.title}</p>
                  <p className="text-2xl font-black text-white mb-1">{stat.value}</p>
                  <p className={`text-xs font-medium ${stat.change.includes('+') ? 'text-green-400' : 'text-gray-500'}`}>
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Earnings Chart */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-electric" /> Revenue
                </h3>
                <select className="bg-black/50 border border-white/10 text-white text-xs rounded px-2 py-1 outline-none">
                  <option>Last 6 Months</option>
                  <option>This Year</option>
                </select>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={earningsData}>
                    <defs>
                      <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#B321FF" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#B321FF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#666" tick={{fontSize: 12}} />
                    <YAxis stroke="#666" tick={{fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="amount" stroke="#B321FF" strokeWidth={2} fillOpacity={1} fill="url(#colorEarnings)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Booking Requests */}
            <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-neon" /> Pending Requests
                </h3>
                <span className="text-xs font-semibold bg-neon/10 text-neon px-2 py-1 rounded-full">
                  {requests.length} New
                </span>
              </div>
              <div className="divide-y divide-white/5">
                {requests.map((req) => (
                  <div key={req.id} className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-xs font-bold text-white">
                        {req.host.substring(0,2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{req.event}</h4>
                        <p className="text-sm text-gray-400">by <span className="text-white">{req.host}</span> • {req.date}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-right">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Offer</p>
                        <p className="text-lg font-bold text-neon">{req.offer}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors">
                          <XCircle className="w-6 h-6" />
                        </button>
                        <button className="p-2 rounded-full bg-neon text-dark hover:bg-neon/90 transition-colors">
                          <CheckCircle className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Upcoming Schedule */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" /> Upcoming
              </h3>
              <div className="space-y-6">
                {upcoming.map((gig, i) => (
                  <div key={gig.id} className="relative pl-6 border-l-2 border-white/10 last:pb-0">
                    <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-dark ${i === 0 ? 'bg-electric' : 'bg-gray-600'}`}></div>
                    <div className="mb-1">
                      <span className="text-xs font-bold text-electric uppercase tracking-wider">{gig.date}</span>
                    </div>
                    <h4 className="font-bold text-white text-lg leading-tight mb-1">{gig.event}</h4>
                    <p className="text-sm text-gray-400 mb-2">{gig.venue}</p>
                    <div className="inline-flex items-center px-2 py-1 rounded bg-white/5 text-xs text-gray-300">
                      <Clock className="w-3 h-3 mr-1" /> {gig.time}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-semibold text-white transition-colors flex items-center justify-center gap-2">
                View Full Calendar <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5">
               <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
               <div className="space-y-3">
                 <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-electric hover:text-white text-gray-300 transition-all flex items-center justify-between group">
                   <span className="text-sm font-medium">Update Pricing</span>
                   <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </button>
                 <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-electric hover:text-white text-gray-300 transition-all flex items-center justify-between group">
                   <span className="text-sm font-medium">Manage Availability</span>
                   <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </button>
                 <button className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-electric hover:text-white text-gray-300 transition-all flex items-center justify-between group">
                   <span className="text-sm font-medium">Sync Calendar</span>
                   <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </button>
               </div>
            </div>

            {/* Verification Status (if applicable) */}
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-green-400">Profile Verified</h4>
                <p className="text-xs text-green-200/70 mt-1">You have full access to all features and boost visibility.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ArtistDashboard;