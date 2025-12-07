import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { RefreshCw, TrendingUp, AlertCircle, PieChart } from 'lucide-react';
import { generateAnalyticsData } from '../services/gemini';
import { AnalyticsReport } from '../types';

const DataModule: React.FC = () => {
  const [topic, setTopic] = useState('Global AI Adoption Rates 2025');
  const [data, setData] = useState<AnalyticsReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'bar' | 'area'>('area');

  const fetchData = async () => {
    setLoading(true);
    try {
      const report = await generateAnalyticsData(topic);
      setData(report);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-white">Live Analytics</h2>
            <p className="text-slate-400">Real-time data generation powered by structured JSON outputs.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
            <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-white px-4 py-2 rounded-lg w-full md:w-64 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Enter topic..."
            />
            <button 
                onClick={fetchData}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-lg transition-colors disabled:opacity-50"
            >
                <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-y-auto pr-2">
        {/* Main Chart Card */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col min-h-[400px]">
           <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-xl font-bold text-white">{data ? data.title : "Loading..."}</h3>
                    <p className="text-sm text-slate-400">Generated Report</p>
                </div>
                <div className="flex bg-slate-800 rounded-lg p-1">
                    <button 
                        onClick={() => setViewMode('area')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'area' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        <TrendingUp size={16} />
                    </button>
                    <button 
                        onClick={() => setViewMode('bar')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'bar' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        <PieChart size={16} />
                    </button>
                </div>
           </div>

           <div className="flex-1 w-full min-h-[300px]">
                {loading ? (
                    <div className="h-full w-full flex items-center justify-center">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-slate-500 text-sm animate-pulse">Analyzing Data Streams...</p>
                        </div>
                    </div>
                ) : data ? (
                    <ResponsiveContainer width="100%" height="100%">
                        {viewMode === 'area' ? (
                            <AreaChart data={data.data}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f8fafc' }}
                                    itemStyle={{ color: '#60a5fa' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        ) : (
                            <BarChart data={data.data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                                <Tooltip 
                                    cursor={{fill: '#1e293b', opacity: 0.5}}
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f8fafc' }}
                                />
                                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        )}
                    </ResponsiveContainer>
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-500">No Data Available</div>
                )}
           </div>
        </div>

        {/* Insight Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col">
            <h3 className="text-xl font-bold text-white mb-4">AI Insights</h3>
            <div className="flex-1 overflow-y-auto">
                {loading ? (
                    <div className="space-y-4 animate-pulse">
                        <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                        <div className="h-20 bg-slate-800 rounded w-full"></div>
                    </div>
                ) : data ? (
                    <div className="space-y-4">
                        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                            <h4 className="text-blue-400 text-sm font-semibold mb-2 flex items-center gap-2">
                                <AlertCircle size={14} /> Executive Summary
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                {data.summary}
                            </p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="text-white text-sm font-semibold">Key Metrics</h4>
                            {data.data.slice(0, 4).map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                                    <span className="text-slate-400 text-sm">{item.name}</span>
                                    <span className="text-white font-mono font-bold">{item.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-slate-500">Generate a report to see insights.</p>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default DataModule;