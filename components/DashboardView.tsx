import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { UserRole } from '../types';
import { TrendingUp, Briefcase } from './Icons';

interface DashboardViewProps {
  userRole: UserRole;
}

const ENGAGEMENT_DATA = [
  { name: 'Mon', value: 4200 },
  { name: 'Tue', value: 3800 },
  { name: 'Wed', value: 5100 },
  { name: 'Thu', value: 4800 },
  { name: 'Fri', value: 6400 },
  { name: 'Sat', value: 7200 },
  { name: 'Sun', value: 8100 },
];

const PAYOUT_DATA = [
  { category: 'Tech', payout: 4500 },
  { category: 'Gaming', payout: 3800 },
  { category: 'Beauty', payout: 3200 },
  { category: 'Fitness', payout: 2800 },
  { category: 'Lifestyle', payout: 2100 },
];

const RECENT_ACTIVITY = [
  { id: 1, title: 'New Offer from Gymshark', subtitle: 'Reels Campaign - $12k', time: '2h ago', icon: 'GS' },
  { id: 2, title: 'Payment Received', subtitle: 'Samsung S24 Launch', time: '5h ago', icon: 'SS' },
  { id: 3, title: 'Engagement Spike', subtitle: '+45% on latest post', time: '1d ago', icon: <TrendingUp size={16} /> },
];

const RECENT_MATCHES = [
  { id: 1, name: "MKBHD", niche: "Tech", status: "Negotiating", time: "1h ago" },
  { id: 2, name: "Charli D'Amelio", niche: "Lifestyle", status: "Offer Sent", time: "3h ago" },
  { id: 3, name: "MrBeast", niche: "Entertainment", status: "Reviewing", time: "1d ago" },
];

export const DashboardView: React.FC<DashboardViewProps> = ({ userRole }) => {
  const [metrics, setMetrics] = useState({
    followers: 14204000,
    engagement: 4.85,
    roi: 4.2,
    sentiment: 84
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        followers: prev.followers + Math.floor(Math.random() * 25),
        engagement: +(4.5 + Math.random() * 0.7).toFixed(2),
        roi: +(prev.roi + (Math.random() - 0.5) * 0.1).toFixed(2),
        sentiment: Math.min(99, Math.max(75, prev.sentiment + (Math.random() > 0.5 ? 1 : -1)))
      }));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full overflow-y-auto bg-[#020617] p-8 md:p-12 relative">
       {/* Background */}
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <header className="mb-10 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">
             {userRole === 'BRAND' ? 'Command Center' : 'Creator Dashboard'}
          </h2>
          <p className="text-slate-400 font-light text-lg">
            Real-time intelligence and performance metrics.
          </p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-slate-900/80 rounded-full border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
           <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
           <span className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Live Feed</span>
        </div>
      </header>

      {/* Real-time Ticker Strip */}
      <div className="mb-10 relative z-10 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-1 overflow-hidden">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5">
            {[
              { label: 'Live Reach', val: metrics.followers.toLocaleString(), sub: '+124 now', color: 'text-indigo-400' },
              { label: 'Engagement Rate', val: `${metrics.engagement}%`, sub: 'High Activity', color: 'text-emerald-400' },
              { label: 'Sentiment', val: `${metrics.sentiment}%`, sub: 'Positive', color: 'text-purple-400' },
              { label: userRole === 'BRAND' ? 'ROI' : 'Est. Revenue', val: userRole === 'BRAND' ? `${metrics.roi}x` : `$${(metrics.roi * 3000).toLocaleString()}`, sub: 'Updated', color: 'text-yellow-400' }
            ].map((m, i) => (
              <div key={i} className="p-5 flex flex-col items-center md:items-start group hover:bg-white/[0.02] transition-colors">
                 <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">{m.label}</span>
                 <span className={`text-3xl font-mono font-bold text-white mb-1 group-hover:${m.color} transition-colors`}>{m.val}</span>
                 <span className={`text-xs font-medium ${m.color} bg-white/5 px-2 py-0.5 rounded-full`}>{m.sub}</span>
              </div>
            ))}
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 space-y-8">
           {/* Primary Chart */}
           <div className="bg-[#0F172A]/60 backdrop-blur-xl rounded-[32px] p-8 border border-white/5 shadow-xl">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-white">Performance Velocity</h3>
                <div className="flex gap-2">
                   {['1D', '1W', '1M', '1Y'].map(t => (
                     <button key={t} className={`px-3 py-1 rounded-lg text-xs font-bold ${t === '1W' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-white'}`}>
                       {t}
                     </button>
                   ))}
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ENGAGEMENT_DATA}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', color: '#f1f5f9' }}
                      itemStyle={{ color: '#818cf8' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={4} fill="url(#colorVal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Secondary Chart */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#0F172A]/60 backdrop-blur-xl rounded-[32px] p-8 border border-white/5">
                 <h3 className="text-lg font-bold text-white mb-6">Niche Distribution</h3>
                 <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={PAYOUT_DATA}>
                        <XAxis dataKey="category" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none' }} />
                        <Bar dataKey="payout" fill="#8b5cf6" radius={[4, 4, 4, 4]} barSize={32} />
                      </BarChart>
                    </ResponsiveContainer>
                 </div>
              </div>
              
              <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-[32px] p-8 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                 <h3 className="text-lg font-bold mb-2 relative z-10">AI Insight</h3>
                 <p className="text-indigo-100 text-sm mb-6 relative z-10 leading-relaxed">
                   Your engagement is trending <strong className="text-white">15% higher</strong> than the category average on weekends. Suggest scheduling next campaign drop for Saturday 6PM EST.
                 </p>
                 <button className="relative z-10 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-transform">
                   Schedule Now
                 </button>
              </div>
           </div>
        </div>

        {/* Sidebar Activity */}
        <div className="bg-[#0F172A]/60 backdrop-blur-xl rounded-[32px] p-8 border border-white/5 flex flex-col h-full">
           <h3 className="text-xl font-bold text-white mb-8">Recent Activity</h3>
           <div className="space-y-6 flex-1">
             {(userRole === 'BRAND' ? RECENT_MATCHES : RECENT_ACTIVITY).map((item: any, idx) => (
                <div key={idx} className="flex gap-4 group cursor-pointer">
                   <div className="relative">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white font-bold group-hover:border-indigo-500 transition-colors">
                        {typeof item.icon === 'string' ? item.icon : (item.name ? item.name.charAt(0) : <Briefcase size={18} />)}
                      </div>
                      {idx !== (userRole === 'BRAND' ? RECENT_MATCHES : RECENT_ACTIVITY).length - 1 && (
                        <div className="absolute top-12 left-1/2 w-0.5 h-full bg-slate-800 -translate-x-1/2 mt-2"></div>
                      )}
                   </div>
                   <div className="pb-4">
                      <h4 className="text-white font-semibold group-hover:text-indigo-400 transition-colors">{item.title || item.name}</h4>
                      <p className="text-sm text-slate-400 mt-0.5">{item.subtitle || item.status}</p>
                      <p className="text-xs text-slate-600 mt-2 font-medium">{item.time}</p>
                   </div>
                </div>
             ))}
           </div>
           <button className="w-full py-4 rounded-2xl border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors font-semibold mt-4">
             View All Notifications
           </button>
        </div>
      </div>
    </div>
  );
};