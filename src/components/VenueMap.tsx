import React from 'react';
import { motion } from 'framer-motion';
import { type VenueNode } from '../services/venueService';
import { User, Clock } from 'lucide-react';

interface VenueMapProps {
    nodes: VenueNode[];
}

const VenueMap: React.FC<VenueMapProps> = ({ nodes }) => {
    // Mapping node IDs to specific CSS positions on our "stylized" stadium
    const positions: Record<string, { top: string, left: string }> = {
        'gate-a': { top: '15%', left: '20%' },
        'gate-b': { top: '15%', right: '20%' } as any, // Fix for simplified positioning
        'main-hall': { top: '50%', left: '50%' },
        'food-court': { bottom: '20%', left: '30%' } as any,
        'help-desk': { bottom: '20%', right: '30%' } as any,
    };

    return (
        <div className="relative w-full aspect-[16/10] bg-slate-900/50 rounded-3xl border border-white/5 overflow-hidden backdrop-blur-sm">
            {/* Stylized Stadium Outline */}
            <div className="absolute inset-8 border-4 border-dashed border-slate-800 rounded-[3rem] pointer-events-none" />
            <div className="absolute inset-[20%] border-2 border-slate-800/50 rounded-full flex items-center justify-center pointer-events-none">
                <span className="text-[10px] font-bold text-slate-700 tracking-widest uppercase">Center Stage</span>
            </div>

            {/* Live Node Indicators */}
            {nodes.map((node) => {
                const pos = positions[node.id] || { top: '50%', left: '50%' };
                const isHighWait = node.avgWaitTime > 15;

                return (
                    <motion.div
                        key={node.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={pos}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
                    >
                        <div className={`p-2 md:p-3 rounded-2xl glass-dark border transition-all cursor-pointer hover:scale-110 active:scale-95 ${isHighWait ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'border-indigo-500/30'
                            }`}>
                            <div className="flex items-center gap-2 mb-1">
                                <div className={`w-2 h-2 rounded-full animate-pulse ${isHighWait ? 'bg-red-500' : 'bg-emerald-500'}`} />
                                <span className="text-[10px] font-bold whitespace-nowrap">{node.name}</span>
                            </div>
                            <div className="flex gap-2 text-[8px] font-medium text-slate-400">
                                <div className="flex items-center gap-0.5"><User className="w-2 h-2" /> {node.crowdCount}</div>
                                <div className="flex items-center gap-0.5"><Clock className="w-2 h-2" /> {node.avgWaitTime}m</div>
                            </div>
                        </div>

                        {/* Tooltip on hover */}
                        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-slate-900 border border-white/10 rounded-lg p-2 text-[8px] font-bold text-slate-300 shadow-2xl z-20">
                            {node.name} • Status: {isHighWait ? 'CONGESTED' : 'OPTIMAL'}
                        </div>
                    </motion.div>
                );
            })}

            {/* Manual Labels for Halls */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="text-4xl md:text-6xl font-black text-white/[0.03] uppercase tracking-[2em]">VENUE</div>
            </div>
        </div>
    );
};

export default VenueMap;
