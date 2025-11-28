import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts';
import { MOCK_BOOKINGS, MOCK_ARTISTS } from '../constants';
import { Users, Calendar, DollarSign, Activity, Check, X, Search, MoreVertical, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'verifications'>('overview');
  
  // Local state for handling verification actions in the UI
  const [artists, setArtists] = useState(MOCK_ARTISTS);
  
  const pendingArtists = artists.filter(a => a.verificationStatus === 'pending');

  const handleVerify = (id: string, status: 'verified' | 'rejected') => {
    setArtists(prev => prev.map(a => a.id === id ? { ...a, verificationStatus: status } : a));
    
    // In a real app, you would send an API request here
    if (status === 'verified') {
        alert("Artist verified successfully!");
    } else {
        alert("Artist rejected. Feedback email sent.");
    }
  };

  // Mock Chart Data
  const data = [
    { name: 'Mon', bookings: 4, revenue: 2400 },
    { name: 'Tue', bookings: 3, revenue: 1398 },
    { name: 'Wed', bookings: 9, revenue: 9800 },
    { name: 'Thu', bookings: 6, revenue: 3908 },
    { name: 'Fri', bookings: 12, revenue: 4800 },
    { name: 'Sat', bookings: 15, revenue: 11000 },
    { name: 'Sun', bookings: 10, revenue: 4300 },
  ];

  return (
    <div className="min-h-screen bg-dark p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            
            <div className="flex space-x-2 bg-white/5 p-1 rounded-lg">
                <button 
                    onClick={() => setActiveTab('overview')}
                    className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${activeTab === 'overview' ? 'bg-electric text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                    Overview
                </button>
                <button 
                    onClick={() => setActiveTab('verifications')}
                    className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors flex items-center gap-2 ${activeTab === 'verifications' ? 'bg-electric text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                    Verification Queue
                    {pendingArtists.length > 0 && (
                        <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingArtists.length}</span>
                    )}
                </button>
            </div>
        </div>

        {activeTab === 'overview' ? (
          <div className="animate-fadeIn">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-surface border border-white/5 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-medium">Total Revenue</span>
                  <div className="p-2 bg-electric/20 rounded-lg text-electric"><DollarSign size={20} /></div>
                </div>
                <div className="text-3xl font-bold text-white">$124,500</div>
                <div className="text-sm text-green-400 mt-2">+12.5% from last month</div>
              </div>

              <div className="bg-surface border border-white/5 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-medium">Active Bookings</span>
                  <div className="p-2 bg-neon/20 rounded-lg text-neon"><Calendar size={20} /></div>
                </div>
                <div className="text-3xl font-bold text-white">45</div>
                <div className="text-sm text-green-400 mt-2">+4 new today</div>
              </div>

              <div className="bg-surface border border-white/5 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-medium">Pending Artists</span>
                  <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Users size={20} /></div>
                </div>
                <div className="text-3xl font-bold text-white">{pendingArtists.length}</div>
                <div className="text-sm text-yellow-400 mt-2">Requires Review</div>
              </div>

              <div className="bg-surface border border-white/5 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-medium">Site Activity</span>
                  <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Activity size={20} /></div>
                </div>
                <div className="text-3xl font-bold text-white">1.2k</div>
                <div className="text-sm text-gray-500 mt-2">Daily Visits</div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-surface border border-white/5 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-white mb-6">Revenue Overview</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#B321FF" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#B321FF" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#B321FF" fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-surface border border-white/5 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-white mb-6">Bookings by Day</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip 
                         cursor={{fill: 'rgba(255,255,255,0.05)'}}
                         contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      />
                      <Bar dataKey="bookings" fill="#3BC9FF" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Recent Table */}
            <div className="bg-surface border border-white/5 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-white/5">
                <h3 className="text-lg font-bold text-white">Recent Booking Requests</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-white/5 text-gray-400 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-4">Booking ID</th>
                      <th className="px-6 py-4">Artist</th>
                      <th className="px-6 py-4">Event</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                    {MOCK_BOOKINGS.map((booking) => (
                      <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-mono">{booking.id}</td>
                        <td className="px-6 py-4 font-semibold text-white">{booking.artistName}</td>
                        <td className="px-6 py-4">{booking.eventName}</td>
                        <td className="px-6 py-4">{booking.date}</td>
                        <td className="px-6 py-4 text-white">${booking.amount}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                            booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                            booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            booking.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-neon hover:text-white hover:underline">Manage</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fadeIn">
            {/* Verification Queue */}
            <div className="bg-surface border border-white/5 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg font-bold text-white">Pending Artist Applications</h3>
                        <p className="text-sm text-gray-400">Review profiles and media before approving.</p>
                    </div>
                </div>

                {pendingArtists.length === 0 ? (
                    <div className="p-20 text-center">
                        <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Check className="w-8 h-8 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">All caught up!</h3>
                        <p className="text-gray-500">No pending artist verifications at the moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 p-6">
                        {pendingArtists.map((artist) => (
                            <div key={artist.id} className="bg-black/40 border border-white/10 rounded-xl p-6 flex flex-col lg:flex-row gap-6 items-start lg:items-center">
                                {/* Artist Info */}
                                <div className="flex items-center gap-4 flex-grow">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-white/5">
                                        <img src={artist.image} alt={artist.name} className="w-full h-full object-cover grayscale" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white flex items-center gap-2">
                                            {artist.name}
                                            <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded-full border border-yellow-500/30 uppercase tracking-wide">Pending</span>
                                        </h4>
                                        <div className="flex items-center text-sm text-gray-400 gap-4 mt-1">
                                            <span>{artist.category}</span>
                                            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                            <span>{artist.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Review Actions */}
                                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                                    <Link 
                                        to={`/artist/${artist.id}`}
                                        className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/10 flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <Eye className="w-4 h-4" /> Review Profile
                                    </Link>
                                    <button 
                                        onClick={() => handleVerify(artist.id, 'rejected')}
                                        className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-medium rounded-lg border border-red-500/20 flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <X className="w-4 h-4" /> Reject
                                    </button>
                                    <button 
                                        onClick={() => handleVerify(artist.id, 'verified')}
                                        className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <Check className="w-4 h-4" /> Approve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;