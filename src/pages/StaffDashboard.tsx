import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    MessageSquare,
    MapPin,
    CheckCircle2,
    Navigation,
    MoreVertical,
    ArrowLeft,
    Send,
    Construction
} from 'lucide-react';

interface Message {
    id: string;
    sender: string;
    role: string;
    content: string;
    time: string;
}

interface Task {
    id: number;
    type: string;
    location: string;
    issue: string;
    time: string;
    messages: Message[];
}

const StaffDashboard: React.FC = () => {
    const [assignments, setAssignments] = useState<Task[]>([
        {
            id: 1,
            type: 'Urgent',
            location: 'Gate 42',
            issue: 'Scanning system lag',
            time: '2m ago',
            messages: [
                { id: 'm1', sender: 'HQ', role: 'HOST CONTROL', content: 'Scanning metrics showing 1.2s lag at Gate 42. Field unit 04, please investigate.', time: '02:14 AM' },
                { id: 'm2', sender: 'ME', role: 'FIELD UNIT', content: 'On it. Re-syncing localized nodes now.', time: '02:15 AM' }
            ]
        },
        {
            id: 2,
            type: 'Info',
            location: 'Section B',
            issue: 'Crowd redistribution',
            time: '15m ago',
            messages: [
                { id: 'm3', sender: 'HQ', role: 'HOST CONTROL', content: 'Section B is nearing 80% capacity. Ready to divert?', time: '02:00 AM' }
            ]
        },
    ]);

    const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
    const [input, setInput] = useState('');

    const activeTask = assignments.find(t => t.id === selectedTaskId);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !selectedTaskId) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            sender: 'ME',
            role: 'FIELD UNIT',
            content: input,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setAssignments(prev => prev.map(t =>
            t.id === selectedTaskId ? { ...t, messages: [...t.messages, newMessage] } : t
        ));
        setInput('');
    };

    return (
        <div className="min-h-screen w-full bg-[#020617] text-slate-100 flex h-screen overflow-hidden">
            {/* Master List (Tasks) - Fixed side on डेस्कटॉप, Full on mobile when no task selected */}
            <aside className={`w-full lg:w-80 border-r border-white/5 flex flex-col glass shrink-0 transition-all duration-300 ${selectedTaskId ? 'hidden lg:flex' : 'flex'
                }`}>
                <div className="p-4 md:p-6 border-b border-white/5">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                            <Navigation className="w-5 h-5" />
                        </div>
                        <h1 className="font-bold">Field Tasks</h1>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl">
                        <div className="text-[10px] uppercase font-bold text-blue-400 mb-1">Active Unit</div>
                        <div className="text-sm font-semibold">Field Unit #04</div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar" role="list" aria-label="Priority threads">
                    <h2 className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-4 px-2">Priority Threads</h2>
                    {assignments.map(item => (
                        <motion.div
                            key={item.id}
                            role="listitem"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedTaskId(item.id)}
                            aria-selected={selectedTaskId === item.id}
                            className={`p-4 rounded-2xl cursor-pointer group transition-all border ${selectedTaskId === item.id
                                ? 'bg-blue-600/20 border-blue-500/30'
                                : 'bg-white/5 border-transparent hover:bg-white/10'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.type === 'Urgent' ? 'bg-red-500/20 text-red-400' : 'bg-slate-500/20 text-slate-400'}`}>
                                    {item.type}
                                </span>
                                <span className="text-[10px] text-slate-600" aria-label={`Received ${item.time}`}>{item.time}</span>
                            </div>
                            <div className="text-sm font-medium truncate">{item.issue}</div>
                            <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                                <MapPin className="w-3 h-3" aria-hidden="true" /> {item.location}
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div className="p-4 border-t border-white/5 opacity-40 grayscale transition-all cursor-not-allowed group/map">
                    <div className="flex items-center gap-2 mb-2">
                        <Construction className="w-4 h-4 text-slate-500 group-hover/map:text-amber-500 transition-colors" />
                        <span className="text-[10px] font-bold uppercase text-slate-500">Venue Map</span>
                    </div>
                    <div className="text-[9px] text-slate-600 italic flex items-center gap-1">
                        <Construction className="w-3 h-3" /> Under Development
                    </div>
                </div>
            </aside>

            {/* Detail View (Chat) */}
            <main className={`flex-1 flex flex-col relative bg-slate-950/40 transition-all duration-300 ${!selectedTaskId ? 'hidden lg:flex' : 'flex'
                }`}>
                {activeTask ? (
                    <>
                        <div className="p-3 md:p-4 border-b border-white/5 glass flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedTaskId(null)}
                                    aria-label="Back to task list"
                                    className="lg:hidden p-2 hover:bg-white/5 rounded-full transition-colors"
                                >
                                    <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                                </button>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                        <span className="text-sm font-bold">{activeTask.issue}</span>
                                    </div>
                                    <span className="text-[10px] text-slate-500 ml-4 font-mono uppercase">{activeTask.location}</span>
                                </div>
                            </div>
                            <button className="p-2 hover:bg-white/5 rounded-lg">
                                <MoreVertical className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar bg-slate-900/10" role="log" aria-label="Chat messages">
                            {activeTask.messages.map(msg => (
                                <div key={msg.id} className={`flex gap-3 ${msg.sender === 'ME' ? 'flex-row-reverse' : ''}`} aria-label={`Message from ${msg.sender === 'ME' ? 'you' : msg.sender}`}>
                                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold ${msg.sender === 'ME' ? 'bg-blue-600' : 'bg-slate-800'
                                        }`} aria-hidden="true">
                                        {msg.sender}
                                    </div>
                                    <div className={`space-y-1 max-w-[80%] ${msg.sender === 'ME' ? 'text-right' : ''}`}>
                                        <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.sender === 'ME'
                                            ? 'bg-blue-600 rounded-tr-none text-left'
                                            : 'bg-slate-800 rounded-tl-none'
                                            }`}>
                                            {msg.sender !== 'ME' && (
                                                <span className="text-indigo-400 font-bold block text-[10px] mb-1">{msg.role}</span>
                                            )}
                                            {msg.content}
                                        </div>
                                        <span className="text-[10px] text-slate-600 px-1">{msg.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-4 md:p-6 bg-[#020617]/80 backdrop-blur-xl border-t border-white/5 shrink-0">
                            <form onSubmit={handleSendMessage} className="flex gap-2 md:gap-3 max-w-4xl mx-auto w-full" aria-label="Send message">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Message thread..."
                                    aria-label="Message text"
                                    className="flex-1 bg-slate-900 border border-white/10 rounded-2xl px-4 py-2 md:py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                />
                                <button
                                    type="submit"
                                    aria-label="Send"
                                    className="bg-blue-600 hover:bg-blue-500 text-white w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-blue-600/20 shrink-0"
                                >
                                    <Send className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-600 bg-slate-900/5">
                        <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-white/5 flex items-center justify-center mb-4">
                            <MessageSquare className="w-8 h-8 opacity-20" />
                        </div>
                        <p className="text-sm font-medium">Select a thread to start coordinating</p>
                        <p className="text-[10px] uppercase tracking-widest mt-2 opacity-50">VenueIQ Field Ops v1.0</p>
                    </div>
                )}

                {/* Quick Actions (Floating) */}
                {selectedTaskId && (
                    <div className="absolute top-20 right-6 hidden sm:flex flex-col gap-3">
                        <button className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shadow-2xl backdrop-blur-xl hover:bg-emerald-500/20 transition-all">
                            <CheckCircle2 className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default StaffDashboard;

