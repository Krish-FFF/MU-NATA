import React, { useState, useRef, useEffect } from 'react';
import { generateChatResponse } from '../services/gemini';
import { ChatMessage, InfluencerProfile } from '../types';
import { Send, Loader, Users, TrendingUp } from './Icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: '1', 
      role: 'model', 
      text: 'Hello! I am your AI Scout. Ask me to "find tech influencers" or "analyze market trends".', 
      timestamp: Date.now() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const rawResponse = await generateChatResponse(history, userMsg.text);
      
      let chartData = undefined;
      let influencerData: InfluencerProfile[] | undefined = undefined;
      let textResponse = rawResponse;

      // JSON Parsing Logic for Structure Responses
      const jsonMatch = rawResponse.match(/```json\n([\s\S]*?)\n```/) || rawResponse.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        try {
          const jsonStr = jsonMatch[1] || jsonMatch[0];
          const parsed = JSON.parse(jsonStr);
          
          if (parsed.type === 'chart' && Array.isArray(parsed.data)) {
            chartData = parsed.data;
            textResponse = rawResponse.replace(jsonMatch[0], '').trim();
          } else if (parsed.type === 'influencers' && Array.isArray(parsed.data)) {
            influencerData = parsed.data;
            textResponse = rawResponse.replace(jsonMatch[0], '').trim();
          }
        } catch (e) {
          console.warn("Failed to parse JSON", e);
        }
      }

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: textResponse || (chartData || influencerData ? "Here is the data you requested:" : rawResponse),
        chartData,
        influencerData,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "Sorry, I encountered an error communicating with the ICY Brain. Please try again.",
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-900 to-slate-900 pointer-events-none"></div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6 z-10 pb-24">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-5 shadow-xl ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'glass-panel text-slate-200'}`}>
              <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
              
              {/* Chart Renderer */}
              {msg.chartData && (
                <div className="mt-4 h-64 w-full bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={msg.chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
                      />
                      <Line type="monotone" dataKey="value" stroke="#818cf8" strokeWidth={3} dot={{ r: 4, fill: '#818cf8' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Influencer Cards Renderer */}
              {msg.influencerData && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {msg.influencerData.map((inf) => (
                    <div key={inf.id} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 hover:border-indigo-500 transition-all flex gap-3 items-center group cursor-pointer hover:shadow-lg hover:shadow-indigo-500/10">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {inf.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white truncate">{inf.name}</h4>
                        <p className="text-xs text-indigo-400">{inf.handle} • {inf.platform}</p>
                        <div className="flex gap-3 mt-1 text-xs text-slate-400">
                           <span className="flex items-center gap-1"><Users size={12} /> {inf.followers}</span>
                           <span className="flex items-center gap-1"><TrendingUp size={12} /> {inf.engagement}</span>
                        </div>
                      </div>
                      <div className="text-right">
                         <div className="text-2xl font-bold text-emerald-400">{inf.score}</div>
                         <div className="text-[10px] text-slate-500 uppercase font-bold">Match</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="glass-panel rounded-2xl p-4 flex items-center gap-3">
              <Loader className="text-indigo-400" />
              <span className="text-slate-400 text-sm">AI Scout is analyzing data...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-900/80 backdrop-blur-md border-t border-slate-800 sticky bottom-0 z-20">
        <div className="max-w-4xl mx-auto relative">
          <input
            type="text"
            className="w-full bg-slate-800 text-white rounded-xl pl-5 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-slate-700 placeholder-slate-500 shadow-lg"
            placeholder="Search influencers or ask for analytics..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white disabled:opacity-50 transition-all hover:scale-105"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};