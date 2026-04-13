import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Clock,
    Map as MapIcon,
    Zap,
    ShieldAlert,
    ChevronRight,
    TrendingDown
} from 'lucide-react';
import {
    listenToVenueState,
    triggerEmergency,
    syncSystemConfig,
    listenToSystemConfig,
    type VenueNode,
    type SystemConfig
} from '../services/venueService';
import { getStaffReassignmentSuggestions } from '../services/aiService';
import VenueMap from '../components/VenueMap';
import LiveFeed from '../components/LiveFeed';

const HostDashboard: React.FC = () => {
    const fallbackNodes: VenueNode[] = [
        { id: '1', name: 'Gate 42 (Main)', avgWaitTime: 22, crowdCount: 800, staffCount: 1, lastUpdated: Date.now() },
        { id: '2', name: 'Gate A (North)', avgWaitTime: 5, crowdCount: 150, staffCount: 2, lastUpdated: Date.now() },
        { id: '3', name: 'Gate B (South)', avgWaitTime: 12, crowdCount: 400, staffCount: 1, lastUpdated: Date.now() }
    ];

    const [nodes, setNodes] = useState<VenueNode[]>(fallbackNodes);
    const [suggestion, setSuggestion] = useState<string>('Redeploy 4 Staff from Sector B to Gate A for optimal throughput.');
    const [isEmergencyActive, setIsEmergencyActive] = useState(false);
    const [config, setConfig] = useState<SystemConfig>({
        mode: 'layout',
        attendeeVisibility: 'restricted',
        lastUpdated: Date.now()
    });

    useEffect(() => {
        const unsubscribeConfig = listenToSystemConfig(setConfig);
        return () => unsubscribeConfig();
    }, []);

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

    const toggleMode = (mode: 'live' | 'layout') => {
        syncSystemConfig({ ...config, mode });
    };

    const toggleVisibility = (visibility: 'restricted' | 'full') => {
        syncSystemConfig({ ...config, attendeeVisibility: visibility });
    };

    return (
        <div className="min-h-screen w-full bg-[#020617] text-slate-100 flex flex-col p-3 md:p-6 gap-4 md:gap-6 overflow-x-hidden">
            {/* Header */}
            <header className="flex items-center justify-between glass p-3 md:p-4 rounded-2xl" role="banner">
                <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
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
                        aria-label={isEmergencyActive ? 'Emergency Active - Click to stop' : 'Trigger Emergency Broadcast'}
                        className={`flex ${isEmergencyActive ? 'bg-red-600 text-white' : 'bg-red-600/10 text-red-500'} border border-red-500/20 px-3 md:px-4 py-2 rounded-xl text-[10px] md:text-sm font-bold items-center gap-2 transition-all shrink-0`}
                    >
                        <ShieldAlert className="w-3 h-3 md:w-4 md:h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">{isEmergencyActive ? 'EMERGENCY ACTIVE' : 'EMERGENCY BROADCAST'}</span>
                        <span className="sm:hidden">{isEmergencyActive ? 'ACTIVE' : 'ALERT'}</span>
                    </button>
                    <div className="flex items-center" aria-label="User profile">
                        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0">JD</div>
                    </div>
                </div>
            </header>

            <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
                {/* Left Sidebar - Metrics & Controls */}
                <aside className="lg:col-span-3 space-y-4 md:space-y-6">
                    <div className="glass p-4 md:p-5 rounded-3xl space-y-4 border-indigo-500/10">
                        <h2 className="text-[10px] md:text-sm font-semibold uppercase tracking-wider text-slate-500">System Mode</h2>
                        <div className="flex p-1 bg-slate-900/50 rounded-xl border border-slate-800">
                            <button
                                onClick={() => toggleMode('layout')}
                                className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${config.mode === 'layout' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                LAYOUT
                            </button>
                            <button
                                onClick={() => toggleMode('live')}
                                className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${config.mode === 'live' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                LIVE FEED
                            </button>
                        </div>

                        <div className="pt-2">
                            <h2 className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Participant View</h2>
                            <div className="flex p-1 bg-slate-900/50 rounded-xl border border-slate-800">
                                <button
                                    onClick={() => toggleVisibility('restricted')}
                                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg transition-all ${config.attendeeVisibility === 'restricted' ? 'bg-amber-600/20 text-amber-500 border border-amber-500/20' : 'text-slate-600 hover:text-slate-400'}`}
                                >
                                    RESTRICTED
                                </button>
                                <button
                                    onClick={() => toggleVisibility('full')}
                                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg transition-all ${config.attendeeVisibility === 'full' ? 'bg-emerald-600/20 text-emerald-500 border border-emerald-500/20' : 'text-slate-600 hover:text-slate-400'}`}
                                >
                                    FULL ACCESS
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="glass p-4 md:p-5 rounded-3xl space-y-4">
                        <h2 className="text-[10px] md:text-sm font-semibold uppercase tracking-wider text-slate-500">Live Metrics</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4" role="list">
                            {nodes.length > 0 ? nodes.map(node => (
                                <div key={node.id} role="listitem" aria-labelledby={`node-name-${node.id}`} className={`${node.avgWaitTime > 15 ? 'bg-red-500/10 border-red-500/20' : 'bg-slate-900/40 border-slate-800/50'} p-3 md:p-4 rounded-2xl border transition-colors`}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span id={`node-name-${node.id}`} className="text-slate-400 text-xs md:text-sm">{node.name}</span>
                                        <Clock className={`w-3 h-3 md:w-4 md:h-4 ${node.avgWaitTime > 15 ? 'text-red-500 font-bold' : 'text-blue-400'}`} aria-hidden="true" />
                                    </div>
                                    <div className="text-xl md:text-2xl font-bold leading-tight" aria-label={`Wait time ${node.avgWaitTime} minutes`}>{node.avgWaitTime} mins</div>
                                    <div className="text-[8px] uppercase tracking-wider text-slate-500 font-bold mb-1">Entry Wait</div>
                                    <div className="text-[9px] md:text-[10px] text-slate-400 font-medium">{node.crowdCount} attendees • {node.staffCount} staff</div>
                                </div>
                            )) : (
                                <div className="text-center py-4 text-slate-600 italic text-xs" role="status">Waiting for venue sync...</div>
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

                {/* Center - Live View */}
                <section className="lg:col-span-6 flex flex-col gap-4 md:gap-6 min-h-[400px]">
                    <div className="flex-1 glass rounded-3xl md:rounded-4xl relative overflow-hidden flex flex-col border-indigo-500/10">
                        <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
                            <div className="bg-[#020617]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/5 flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full animate-pulse ${config.mode === 'live' ? 'bg-red-500' : 'bg-indigo-400'}`} />
                                <span className="text-[10px] font-black tracking-widest uppercase">{config.mode} MODE</span>
                            </div>
                        </div>

                        <div className="flex-1 p-4 md:p-6 mt-12 overflow-hidden">
                            {config.mode === 'layout' ? (
                                <VenueMap nodes={nodes} />
                            ) : (
                                <LiveFeed nodes={nodes} />
                            )}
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
