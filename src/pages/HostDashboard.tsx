import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Clock,
    Map as MapIcon,
    Zap,
    ShieldAlert,
    ChevronRight,
    TrendingDown,
    Construction
} from 'lucide-react';
import { listenToVenueState, triggerEmergency, type VenueNode } from '../services/venueService';
import { getStaffReassignmentSuggestions } from '../services/aiService';

const HostDashboard: React.FC = () => {
    const fallbackNodes: VenueNode[] = [
        { id: '1', name: 'Gate 42 (Main)', avgWaitTime: 22, crowdCount: 800, staffCount: 1, lastUpdated: Date.now() },
        { id: '2', name: 'Gate A (North)', avgWaitTime: 5, crowdCount: 150, staffCount: 2, lastUpdated: Date.now() },
        { id: '3', name: 'Gate B (South)', avgWaitTime: 12, crowdCount: 400, staffCount: 1, lastUpdated: Date.now() }
    ];

    const [nodes, setNodes] = useState<VenueNode[]>(fallbackNodes);
    const [suggestion, setSuggestion] = useState<string>('Redeploy 4 Staff from Sector B to Gate A for optimal throughput.');
    const [isEmergencyActive, setIsEmergencyActive] = useState(false);

    useEffect(() => {
        const unsubscribe = listenToVenueState((data) => {
            if (data && data.length > 0) {
                setNodes(data);
                getStaffReassignmentSuggestions(data).then(setSuggestion);
            }
        });
        return () => unsubscribe();
    }, []);

    const handleEmergency = () => {
        const msg = "IMMEDIATE EVACUATION: Please follow staff to nearest exit.";
        triggerEmergency(msg);
        setIsEmergencyActive(true);
    };

    return (
        <div className="min-h-screen w-full bg-[#020617] text-slate-100 flex flex-col p-3 md:p-6 gap-4 md:gap-6 overflow-x-hidden">
            {/* Header */}
            <header className="flex items-center justify-between glass p-3 md:p-4 rounded-2xl">
                <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                        <MapIcon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                        <h1 className="text-base md:text-xl font-bold truncate">VenueIQ Command</h1>
                        <p className="text-[10px] md:text-xs text-slate-400 truncate">Stadium Alpha • Block 4</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 md:gap-4">
                    <button
                        onClick={handleEmergency}
                        className={`flex ${isEmergencyActive ? 'bg-red-600 text-white' : 'bg-red-600/10 text-red-500'} border border-red-500/20 px-3 md:px-4 py-2 rounded-xl text-[10px] md:text-sm font-bold items-center gap-2 transition-all shrink-0`}
                    >
                        <ShieldAlert className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="hidden sm:inline">{isEmergencyActive ? 'EMERGENCY ACTIVE' : 'EMERGENCY BROADCAST'}</span>
                        <span className="sm:hidden">{isEmergencyActive ? 'ACTIVE' : 'ALERT'}</span>
                    </button>
                    <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0">JD</div>
                    </div>
                </div>
            </header>

            <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
                {/* Left Sidebar - Metrics */}
                <aside className="lg:col-span-3 space-y-4 md:space-y-6">
                    <div className="glass p-4 md:p-5 rounded-3xl space-y-4">
                        <h2 className="text-[10px] md:text-sm font-semibold uppercase tracking-wider text-slate-500">Live Metrics</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4">
                            {nodes.length > 0 ? nodes.map(node => (
                                <div key={node.id} className={`${node.avgWaitTime > 15 ? 'bg-red-500/10 border-red-500/20' : 'bg-slate-900/40 border-slate-800/50'} p-3 md:p-4 rounded-2xl border transition-colors`}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-slate-400 text-xs md:text-sm">{node.name}</span>
                                        <Clock className={`w-3 h-3 md:w-4 md:h-4 ${node.avgWaitTime > 15 ? 'text-red-500 font-bold' : 'text-blue-400'}`} />
                                    </div>
                                    <div className="text-xl md:text-2xl font-bold leading-tight">{node.avgWaitTime} mins</div>
                                    <div className="text-[8px] uppercase tracking-wider text-slate-500 font-bold mb-1">Entry Wait</div>
                                    <div className="text-[9px] md:text-[10px] text-slate-400 font-medium">{node.crowdCount} attendees • {node.staffCount} staff</div>
                                </div>
                            )) : (
                                <div className="text-center py-4 text-slate-600 italic text-xs">Waiting for venue sync...</div>
                            )}
                        </div>
                    </div>

                    <div className="glass p-4 md:p-5 rounded-3xl">
                        <h2 className="text-[10px] md:text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Active Staff</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2 md:grid-cols-1 md:space-y-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold shrink-0">S{i}</div>
                                        <span className="text-[10px] md:text-xs font-medium truncate">Sec {String.fromCharCode(64 + i)}</span>
                                    </div>
                                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Center - Map View */}
                <section className="lg:col-span-6 glass rounded-3xl md:rounded-4xl relative overflow-hidden flex flex-col min-h-[300px] md:min-h-0">
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <button className="bg-slate-900/80 backdrop-blur border border-slate-700 px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs font-medium shadow-xl">Heatmap</button>
                        <button className="bg-slate-800/40 backdrop-blur border border-slate-700/50 px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs text-slate-400 hover:bg-slate-800/80 transition-all font-medium">3D View</button>
                    </div>

                    <div className="flex-1 bg-slate-900 flex items-center justify-center relative">
                        <div className="flex flex-col items-center gap-3">
                            <Construction className="w-16 h-16 md:w-20 md:h-20 text-slate-800/40" />
                            <div className="flex items-center gap-2 text-slate-700">
                                <Construction className="w-3 h-3" />
                                <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-center">Map System (Under Development)</span>
                                <Construction className="w-3 h-3" />
                            </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/50 pointer-events-none" />

                        {/* Pulsing Hotspot Marker Example */}
                        <div className="absolute top-1/3 left-1/4 w-8 h-8 md:w-12 md:h-12 bg-red-500/20 rounded-full flex items-center justify-center border border-red-500/50 animate-pulse">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-red-500 rounded-full shadow-[0_0_10px_#ef4444]" />
                        </div>
                        <div className="absolute top-1/2 left-1/2 w-6 h-6 md:w-8 md:h-8 bg-indigo-500/20 rounded-full flex items-center justify-center border border-indigo-500/50 animate-pulse">
                            <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_#6366f1]" />
                        </div>
                    </div>

                    <div className="h-16 md:h-20 glass border-t border-white/5 flex items-center justify-between px-4 md:px-6 shrink-0">
                        <div className="text-[10px] md:text-sm font-medium">Node: <span className="text-indigo-400 font-bold ml-1 uppercase">Gate A-North</span></div>
                        <div className="flex gap-3 md:gap-4">
                            <div className="text-center">
                                <div className="text-[9px] md:text-[10px] text-slate-500 uppercase">Wait</div>
                                <div className="text-xs md:text-sm font-bold text-red-400">22 mins</div>
                            </div>
                            <div className="text-center border-l border-white/10 pl-3 md:pl-4">
                                <div className="text-[9px] md:text-[10px] text-slate-500 uppercase">Input</div>
                                <div className="text-xs md:text-sm font-bold text-slate-200">800/m</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Right Sidebar - AI Insights */}
                <aside className="lg:col-span-3 space-y-6">
                    <div className="glass p-5 rounded-3xl border-indigo-500/30 ring-1 ring-indigo-500/20 shadow-lg shadow-indigo-500/5 h-full flex flex-col">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                                <Zap className="w-5 h-5 text-indigo-400" />
                            </div>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-indigo-300">Gemini Insight</h2>
                        </div>

                        <div className="flex-1 space-y-6">
                            <motion.div
                                key={suggestion}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-indigo-500/5 border border-indigo-500/20 p-4 rounded-2xl"
                            >
                                <h3 className="text-sm font-bold text-indigo-300 mb-2">Current Recommendation</h3>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    {suggestion}
                                </p>
                            </motion.div>

                            <div className="space-y-3">
                                <h4 className="text-[10px] font-bold text-slate-500 uppercase">Suggested Action</h4>
                                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/50 group hover:border-indigo-500/40 cursor-pointer transition-all">
                                    <p className="text-xs font-semibold mb-3">Redeploy 4 Staff from Sector B to Gate A</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <TrendingDown className="w-3 h-3 text-emerald-400" />
                                            <span className="text-[10px] text-emerald-400">-12 mins wait time</span>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-2xl mt-4 shadow-lg shadow-indigo-600/20 active:scale-95 transition-all text-sm">
                            EXECUTE SUGGESTION
                        </button>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default HostDashboard;
