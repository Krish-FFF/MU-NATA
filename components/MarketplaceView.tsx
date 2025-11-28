import React, { useState } from 'react';
import { Search, Filter, Zap } from './Icons';
import { UserRole, InfluencerProfile } from '../types';

interface MarketplaceViewProps {
  userRole: UserRole;
}

const CATEGORIES = ["All", "Tech", "Lifestyle", "Gaming", "Beauty", "Business", "Fitness"];

const MOCK_INFLUENCERS: InfluencerProfile[] = [
  { 
    id: "1", name: "Marques Brownlee", handle: "@MKBHD", niche: "Tech", platform: "YouTube", 
    followers: "18.2M", engagement: "4.8%", score: 99, hourlyRate: "$25k",
    bio: "Quality Tech Videos. The best in consumer electronics reviews.",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500&h=500&fit=crop&q=80", 
    tags: ["Tech", "Reviews", "Premium"]
  },
  { 
    id: "2", name: "Sarah Jenkins", handle: "@sarah.joy", niche: "Lifestyle", platform: "TikTok", 
    followers: "2.1M", engagement: "8.2%", score: 96, hourlyRate: "$8k",
    bio: "Daily vlogs, fashion hauls, and aesthetic living.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop&q=80", 
    tags: ["Vlog", "Fashion", "Trends"]
  },
  { 
    id: "3", name: "Alex Rivera", handle: "@arivera_fit", niche: "Fitness", platform: "Instagram", 
    followers: "850K", engagement: "12.5%", score: 94, hourlyRate: "$3.5k",
    bio: "Hybrid athlete. Helping you build muscle & lose fat.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop&q=80", 
    tags: ["Fitness", "Health", "Coaching"]
  },
  { 
    id: "4", name: "Elena Kosh", handle: "@elenamakeup", niche: "Beauty", platform: "Instagram", 
    followers: "3.4M", engagement: "3.1%", score: 92, hourlyRate: "$12k",
    bio: "Professional MUA. Tutorials every Tuesday.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop&q=80", 
    tags: ["Makeup", "Tutorials", "Beauty"]
  },
  { 
    id: "5", name: "David Chen", handle: "@chen.gaming", niche: "Gaming", platform: "Twitch", 
    followers: "1.2M", engagement: "15.5%", score: 95, hourlyRate: "$5k",
    bio: "FPS Pro Player turned Streamer. Live daily at 6PM EST.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&q=80", 
    tags: ["Esports", "FPS", "Live"]
  },
  { 
    id: "6", name: "Jessica Wu", handle: "@jess.eats", niche: "Lifestyle", platform: "TikTok", 
    followers: "900K", engagement: "6.7%", score: 89, hourlyRate: "$2.5k",
    bio: "Foodie exploring NYC one bite at a time.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=500&fit=crop&q=80", 
    tags: ["Food", "Travel", "NYC"]
  },
  { 
    id: "7", name: "Marcus Strom", handle: "@marcus.biz", niche: "Business", platform: "LinkedIn", 
    followers: "450K", engagement: "2.2%", score: 91, hourlyRate: "$10k",
    bio: "Scaling SaaS companies to $10M ARR. Angel Investor.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop&q=80", 
    tags: ["SaaS", "Startup", "Investing"]
  },
  { 
    id: "8", name: "Chloe O'Brian", handle: "@chloefit", niche: "Fitness", platform: "YouTube", 
    followers: "1.5M", engagement: "5.9%", score: 93, hourlyRate: "$6k",
    bio: "Yoga teacher and wellness advocate. Breathwork sessions.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop&q=80", 
    tags: ["Yoga", "Wellness", "Mindfulness"]
  },
];

const MOCK_CAMPAIGNS = [
  { id: 1, brand: "Gymshark", title: "66 Days Challenge", budget: "$15k", deadline: "Oct 15", type: "Reels", niche: "Fitness", logo: "https://images.unsplash.com/photo-1620288627223-537a5bbd1345?w=100&h=100&fit=crop&q=80" },
  { id: 2, brand: "Squarespace", title: "Create Your Portfolio", budget: "$8k", deadline: "Nov 01", type: "Integration", niche: "Tech", logo: "https://images.unsplash.com/photo-1662947036644-8022b30091bb?w=100&h=100&fit=crop&q=80" },
  { id: 3, brand: "Sephora", title: "Holiday Glam 2024", budget: "$5k", deadline: "Dec 05", type: "TikTok", niche: "Beauty", logo: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=100&h=100&fit=crop&q=80" },
  { id: 4, brand: "NordVPN", title: "Cyber Sec Month", budget: "$10k", deadline: "Oct 30", type: "Ad Read", niche: "Tech", logo: "https://images.unsplash.com/photo-1614064641938-3e852997b777?w=100&h=100&fit=crop&q=80" },
];

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({ userRole }) => {
  const [filter, setFilter] = useState('');
  const [category, setCategory] = useState("All");

  const filteredInfluencers = MOCK_INFLUENCERS.filter(inf => 
    (category === "All" || inf.niche === category) &&
    (inf.name.toLowerCase().includes(filter.toLowerCase()) || inf.handle.toLowerCase().includes(filter.toLowerCase()))
  );

  const filteredCampaigns = MOCK_CAMPAIGNS.filter(camp => 
    (category === "All" || camp.niche === category) &&
    (camp.brand.toLowerCase().includes(filter.toLowerCase()) || camp.title.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div className="h-full overflow-y-auto bg-[#020617] p-8 md:p-12 relative">
      {/* Ambient Background Lights */}
      <div className="fixed top-0 left-1/4 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/2"></div>
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-violet-900/10 rounded-full blur-[100px] pointer-events-none translate-y-1/3"></div>
      
      {/* Header Section */}
      <header className="relative z-10 mb-12 flex flex-col xl:flex-row items-start xl:items-end justify-between gap-8">
        <div>
          <h2 className="text-5xl font-extrabold text-white tracking-tight mb-3">
             {userRole === 'BRAND' ? 'Explore Creators' : 'Find Campaigns'}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl font-light">
             {userRole === 'BRAND' 
               ? 'Discover high-performing talent verified by our AI intelligence engine.' 
               : 'Browse exclusive brand deals curated for your niche and audience size.'}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full xl:w-auto">
           <div className="relative group w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
              </div>
              <input 
                 type="text"
                 placeholder="Search by name, tag, or niche..."
                 className="w-full bg-slate-900/50 border border-slate-700/50 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 backdrop-blur-sm transition-all shadow-lg"
                 value={filter}
                 onChange={(e) => setFilter(e.target.value)}
              />
           </div>
           <button className="px-6 py-4 bg-slate-900/50 border border-slate-700/50 rounded-2xl text-slate-300 font-semibold hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center gap-2 backdrop-blur-sm">
             <Filter size={20} /> <span className="hidden md:inline">Filters</span>
           </button>
        </div>
      </header>

      {/* Categories */}
      <div className="relative z-10 flex gap-3 overflow-x-auto pb-6 mb-2 scrollbar-hide">
         {CATEGORIES.map(cat => (
           <button
             key={cat}
             onClick={() => setCategory(cat)}
             className={`
               px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 border
               ${category === cat 
                 ? 'bg-white text-slate-950 border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                 : 'bg-slate-900/40 text-slate-400 border-slate-800 hover:border-slate-600 hover:text-white'
               }
             `}
           >
             {cat}
           </button>
         ))}
      </div>

      {/* Grid Content */}
      {userRole === 'BRAND' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 relative z-10">
           {filteredInfluencers.map((inf) => (
             <div key={inf.id} className="group relative bg-[#0F172A]/60 backdrop-blur-xl rounded-[32px] p-5 border border-white/5 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.2)] flex flex-col">
                
                {/* Profile Header */}
                <div className="relative mb-5">
                   <div className="aspect-[4/3] rounded-[24px] overflow-hidden relative">
                      <img src={inf.image} alt={inf.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                         <div>
                            <h3 className="text-white font-bold text-xl leading-tight">{inf.name}</h3>
                            <p className="text-slate-300 text-xs font-medium opacity-90">{inf.handle}</p>
                         </div>
                         <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-lg border border-white/10">
                            {inf.platform === 'YouTube' && <div className="w-5 h-5 bg-red-500 rounded-full" />}
                            {inf.platform === 'Instagram' && <div className="w-5 h-5 bg-pink-500 rounded-full" />}
                            {inf.platform === 'TikTok' && <div className="w-5 h-5 bg-black border border-white/20 rounded-full" />}
                            {inf.platform === 'Twitch' && <div className="w-5 h-5 bg-purple-500 rounded-full" />}
                            {inf.platform === 'LinkedIn' && <div className="w-5 h-5 bg-blue-600 rounded-full" />}
                         </div>
                      </div>
                   </div>
                   
                   {/* Score Badge */}
                   <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-xl">
                      <Zap size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-white font-bold text-sm">{inf.score}</span>
                   </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                   <div className="bg-slate-900/50 rounded-2xl p-4 border border-white/5">
                      <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Followers</p>
                      <p className="text-white font-bold text-lg">{inf.followers}</p>
                   </div>
                   <div className="bg-slate-900/50 rounded-2xl p-4 border border-white/5">
                      <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Engage</p>
                      <p className="text-emerald-400 font-bold text-lg">{inf.engagement}</p>
                   </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                   {inf.tags?.map(tag => (
                     <span key={tag} className="px-3 py-1 rounded-lg bg-white/5 text-slate-400 text-xs border border-white/5">
                       #{tag}
                     </span>
                   ))}
                </div>

                {/* Action */}
                <button className="mt-auto w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]">
                   View Profile
                </button>
             </div>
           ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
           {filteredCampaigns.map((camp) => (
             <div key={camp.id} className="group bg-[#0F172A]/60 backdrop-blur-xl rounded-[32px] p-6 border border-white/5 hover:border-indigo-500/50 transition-all hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.15)]">
                <div className="flex justify-between items-start mb-6">
                   <img src={camp.logo} alt={camp.brand} className="w-16 h-16 rounded-2xl shadow-lg object-cover" />
                   <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                      <span className="text-emerald-400 font-bold">{camp.budget}</span>
                   </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{camp.title}</h3>
                <p className="text-slate-400 text-sm mb-6">{camp.brand} • {camp.niche}</p>

                <div className="space-y-4 mb-8">
                   <div className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                      <span className="text-slate-500">Format</span>
                      <span className="text-white font-medium">{camp.type}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                      <span className="text-slate-500">Deadline</span>
                      <span className="text-white font-medium">{camp.deadline}</span>
                   </div>
                </div>

                <button className="w-full py-4 rounded-2xl bg-white text-slate-950 font-bold hover:bg-slate-200 transition-colors">
                   Apply Now
                </button>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};