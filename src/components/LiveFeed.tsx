import React, { useState } from 'react';
import { Camera, Users, Clock, Maximize2 } from 'lucide-react';
import { type VenueNode } from '../services/venueService';

interface LiveFeedProps {
    nodes: VenueNode[];
    restricted?: boolean;
    insights?: string;
}

const LiveFeed: React.FC<LiveFeedProps> = ({ nodes, restricted = false, insights = "Synthesizing live venue conditions..." }) => {
    const [selectedFeed, setSelectedFeed] = useState(nodes[0]?.id || '');

    const activeNode = nodes.find(n => n.id === selectedFeed) || nodes[0];

    if (restricted) {
        return (
            <div className="flex flex-col h-full bg-slate-900/50 rounded-3xl border border-white/5 overflow-hidden backdrop-blur-sm p-6 md:p-10 text-center">
                <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                    <div className="w-20 h-20 bg-indigo-600/10 rounded-full flex items-center justify-center relative">
                        <Camera className="w-10 h-10 text-indigo-400 opacity-50" />
                        <div className="absolute inset-0 border-2 border-dashed border-indigo-500/30 rounded-full animate-[spin_10s_linear_infinite]" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2 font-display">Restricted Access Mode</h3>
                        <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-2xl mb-4">
                            <p className="text-indigo-300 text-sm font-medium italic">
                                "{insights}"
                            </p>
                        </div>
                        <p className="text-slate-500 text-[10px] max-w-xs mx-auto leading-relaxed uppercase tracking-widest font-bold">
                            Live video feeds are restricted by security. Above insight is AI-generated from current telemetry.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                        <div className="glass p-4 rounded-2xl">
                            <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Avg Dense</div>
                            <div className="text-xl font-bold">Medium</div>
                        </div>
                        <div className="glass p-4 rounded-2xl">
                            <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Security</div>
                            <div className="text-xl font-bold text-emerald-400">ACTIVE</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full gap-4">
            {/* Main Viewfinder */}
            <div className="relative flex-1 bg-black rounded-3xl overflow-hidden border border-white/10 group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                {/* Simulated Feed */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <Camera className="w-32 h-32" />
                </div>
                <img
                    src={`https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1074&auto=format&fit=crop`}
                    className="w-full h-full object-cover mix-blend-overlay opacity-40"
                    alt="Venue Feed"
                />

                {/* Overlay Metadata */}
                <div className="absolute top-6 left-6 flex items-center gap-3">
                    <div className="bg-red-600 px-3 py-1 rounded-md text-[10px] font-black uppercase flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> REC
                    </div>
                    <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-bold text-white/70">
                        CAM_{activeNode?.id.toUpperCase()} • 1080P
                    </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div className="space-y-1">
                        <h3 className="text-lg font-bold text-white">{activeNode?.name}</h3>
                        <div className="flex items-center gap-3 text-white/60 text-[10px] font-bold">
                            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {activeNode?.crowdCount} PEAK</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {activeNode?.avgWaitTime}M WAIT</span>
                        </div>
                    </div>
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl backdrop-blur-xl transition-all">
                        <Maximize2 className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* AI Scanning Effect */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-indigo-400 shadow-[0_0_15px_indigo] animate-[scan_4s_ease-in-out_infinite] opacity-50" />
            </div>

            {/* Quick Switcher */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {nodes.map(node => (
                    <button
                        key={node.id}
                        onClick={() => setSelectedFeed(node.id)}
                        className={`px-4 py-2 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all border ${selectedFeed === node.id
                            ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20'
                            : 'bg-slate-900 border-white/5 text-slate-500 hover:text-slate-300'
                            }`}
                    >
                        {node.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LiveFeed;
