import React from 'react';
import { motion } from 'framer-motion';
import {
    MessageSquare,
    MapPin,
    CheckCircle2,
    AlertCircle,
    Navigation,
    MoreVertical
} from 'lucide-react';

const StaffDashboard: React.FC = () => {
    const assignments = [
        { id: 1, type: 'Urgent', location: 'Gate 42', issue: 'Scanning system lag', time: '2m ago' },
        { id: 2, type: 'Info', location: 'Section B', issue: 'Crowd redistribution', time: '15m ago' },
    ];

    return (
        <div className="min-h-screen w-full bg-[#020617] text-slate-100 flex flex-col lg:flex-row h-screen overflow-hidden">
            {/* Sidebar - Assignments & Navigation */}
            <aside className="w-full lg:w-80 border-b lg:border-r lg:border-b-0 border-white/5 flex flex-col glass shrink-0 max-h-[40vh] lg:max-h-none overflow-y-auto">
                <div className="p-4 md:p-6 border-b border-white/5">
                    <div className="flex items-center gap-3 mb-4 md:mb-6">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                            <Navigation className="w-5 h-5" />
                        </div>
                        <h1 className="font-bold text-sm md:text-base">Field Unit #04</h1>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 p-3 md:p-4 rounded-2xl">
                        <div className="text-[9px] md:text-[10px] uppercase font-bold text-blue-400 mb-1">Current Assignment</div>
                        <div className="text-xs md:text-sm font-semibold">Monitor Gate A-North</div>
                        <div className="text-[9px] md:text-[10px] text-blue-400/70 flex items-center gap-1 mt-2">
                            <MapPin className="w-3 h-3" /> Zone 1 • Sector A
                        </div>
                    </div>
                </div>

                <div className="flex-1 p-4 md:p-6 space-y-4 md:space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[9px] md:text-[10px] uppercase font-bold text-slate-500 tracking-widest">Priority Tasks</h2>
                        <span className="text-[9px] md:text-[10px] bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full font-bold">2 NEW</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4">
                        {assignments.map(item => (
                            <motion.div
                                key={item.id}
                                whileHover={{ x: 4 }}
                                className="bg-white/5 border border-white/5 p-3 md:p-4 rounded-2xl cursor-pointer group"
                            >
                                <div className="flex justify-between items-start mb-1 md:mb-2">
                                    <span className={`text-[9px] md:text-[10px] font-bold px-2 py-0.5 rounded ${item.type === 'Urgent' ? 'bg-red-500/10 text-red-400' : 'bg-slate-500/10 text-slate-400'}`}>
                                        {item.type}
                                    </span>
                                    <span className="text-[9px] md:text-[10px] text-slate-600">{item.time}</span>
                                </div>
                                <div className="text-xs md:text-sm font-medium group-hover:text-blue-400 transition-colors">{item.issue}</div>
                                <div className="text-[9px] md:text-[10px] text-slate-500 mt-1">{item.location}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content - Shared Brain (Chat) */}
            <main className="flex-1 flex flex-col relative min-h-0 bg-slate-900/20">
                <div className="p-3 md:p-4 border-b border-white/5 glass flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs md:text-sm font-medium">Shared Brain • Sector A</span>
                    </div>
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 custom-scrollbar">
                    <div className="flex gap-2 md:gap-3">
                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center text-[9px] md:text-[10px] font-bold">HQ</div>
                        <div className="space-y-1 max-w-[85%] md:max-w-[80%]">
                            <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none text-xs md:text-sm leading-relaxed">
                                <span className="text-indigo-400 font-bold block text-[9px] md:text-[10px] mb-1">HOST CONTROL</span>
                                Gate A peak density. Suggest re-routing B-South scan units to assist.
                            </div>
                            <span className="text-[9px] md:text-[10px] text-slate-600 ml-1">02:14 AM</span>
                        </div>
                    </div>

                    <div className="flex gap-2 md:gap-3 flex-row-reverse">
                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center text-[9px] md:text-[10px] font-bold">ME</div>
                        <div className="space-y-1 max-w-[85%] md:max-w-[80%] text-right">
                            <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-none text-xs md:text-sm leading-relaxed text-left">
                                Copy that. Moving unit 04 to Gate A North stairs. ETA 2 mins.
                            </div>
                            <span className="text-[9px] md:text-[10px] text-slate-600 mr-1">02:15 AM</span>
                        </div>
                    </div>
                </div>

                <div className="p-4 md:p-6 bg-[#020617]/50 backdrop-blur-xl border-t border-white/5 shrink-0">
                    <div className="flex gap-2 md:gap-3 max-w-4xl mx-auto w-full">
                        <input
                            type="text"
                            placeholder="Shared Brain message..."
                            className="flex-1 bg-slate-900 border border-white/10 rounded-2xl px-4 py-2 md:py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                        <button className="bg-blue-600 hover:bg-blue-500 text-white w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-blue-600/20 shrink-0">
                            <MessageSquare className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                    </div>
                </div>

                {/* Quick Tools Floating Action - Hidden on very small screens to avoid overlap */}
                <div className="hidden sm:flex absolute top-20 right-6 flex-col gap-3">
                    <button className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shadow-2xl backdrop-blur-xl hover:bg-emerald-500/20 transition-all">
                        <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center shadow-2xl backdrop-blur-xl hover:bg-red-500/20 transition-all">
                        <AlertCircle className="w-5 h-5" />
                    </button>
                </div>
            </main>
        </div>
    );
};

export default StaffDashboard;
