import React, { useState, useEffect } from 'react';
import {
    Map as MapIcon,
    Calendar,
    AlertCircle,
    MapPin,
    Construction,
    Camera,
    X
} from 'lucide-react';
import { classifyIssue } from '../services/aiService';
import { reportIncident, listenToVenueState, type VenueNode } from '../services/venueService';

const ParticipantDashboard: React.FC = () => {
    const fallbackNodes: VenueNode[] = [
        { id: '1', name: 'Gate 42 (Main)', avgWaitTime: 22, crowdCount: 800, staffCount: 1, lastUpdated: Date.now() },
        { id: '2', name: 'Gate A (North)', avgWaitTime: 5, crowdCount: 150, staffCount: 2, lastUpdated: Date.now() },
        { id: '3', name: 'Gate B (South)', avgWaitTime: 12, crowdCount: 400, staffCount: 1, lastUpdated: Date.now() }
    ];

    const [activeTab, setActiveTab] = useState<'map' | 'schedule' | 'report'>('map');
    const [reportText, setReportText] = useState('');
    const [isReporting, setIsReporting] = useState(false);
    const [reportSuccess, setReportSuccess] = useState(false);
    const [nodes, setNodes] = useState<VenueNode[]>(fallbackNodes);
    const [attachedImage, setAttachedImage] = useState<string | null>(null);

    useEffect(() => {
        const unsubscribe = listenToVenueState((data) => {
            if (data && data.length > 0) {
                setNodes(data);
            }
        });
        return () => unsubscribe();
    }, []);

    const handleReport = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsReporting(true);

        try {
            const triage = await classifyIssue(reportText);
            await reportIncident({
                description: reportText,
                category: triage.category,
                urgency: triage.urgency,
                location: 'Current Location',
            });

            setReportSuccess(true);
            setReportText('');
            setAttachedImage(null);
            setTimeout(() => setReportSuccess(false), 3000);
        } catch (err) {
            console.error(err);
        } finally {
            setIsReporting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#020617] text-slate-100 flex flex-col h-screen overflow-hidden">
            {/* Branding Header */}
            <header className="p-4 glass-dark border-b border-white/5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
                        <MapPin className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">VenueIQ</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-[10px] font-bold text-slate-400">
                    JD
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar pb-24">
                {activeTab === 'map' && (
                    <div className="space-y-6">
                        <div className="glass p-5 rounded-3xl space-y-4 border-indigo-500/20">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">Live Entrances</h2>
                            <div className="space-y-3" role="list">
                                {nodes.map(node => (
                                    <div key={node.id} role="listitem" className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                                        <div>
                                            <div className="text-sm font-semibold">{node.name}</div>
                                            <div className={`text-[10px] ${node.avgWaitTime > 15 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                                                {node.avgWaitTime > 15 ? '• HIGH SURGE' : '• Normal Traffic'}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`text-lg font-bold ${node.avgWaitTime > 15 ? 'text-red-400' : 'text-slate-100'}`} aria-label={`${node.avgWaitTime} minutes wait`}>{node.avgWaitTime} mins</div>
                                            <div className="text-[10px] text-slate-600 uppercase tracking-tighter">Entry Wait</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass aspect-video rounded-3xl bg-slate-900 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                            <div className="flex flex-col items-center gap-4 text-slate-700">
                                <Construction className="w-12 h-12 opacity-20" />
                                <div className="flex items-center gap-2">
                                    <Construction className="w-4 h-4" />
                                    <span className="text-xs font-bold uppercase tracking-widest">Interactive Venue Map (Under Development)</span>
                                    <Construction className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-indigo-500/5 group-hover:bg-transparent transition-colors" />
                        </div>
                    </div>
                )}

                {activeTab === 'schedule' && (
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 px-2">Event Timeline</h2>
                        {[
                            { time: '08:00 PM', event: 'Main Performance Starts' },
                            { time: '09:30 PM', event: 'Half-time Networking' },
                            { time: '11:00 PM', event: 'Closing Ceremony' },
                        ].map((item, idx) => (
                            <div key={idx} className="flex gap-4 p-4 rounded-2xl glass border-white/5">
                                <div className="text-indigo-400 font-mono text-sm border-r border-white/10 pr-4">{item.time}</div>
                                <div className="text-sm font-semibold text-slate-200">{item.event}</div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'report' && (
                    <div className="space-y-6">
                        <div className="glass p-6 rounded-3xl border-indigo-500/30">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                                    <AlertCircle className="text-indigo-400 w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="font-bold">AI Support Portal</h2>
                                    <p className="text-[10px] text-slate-500">Report medical, safety, or facility issues.</p>
                                </div>
                            </div>

                            <form onSubmit={handleReport} className="space-y-4">
                                <div className="relative">
                                    <textarea
                                        value={reportText}
                                        onChange={(e) => setReportText(e.target.value)}
                                        placeholder="Describe the issue... (e.g. 'Water spill at block 3')"
                                        aria-label="Description of the issue"
                                        className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px]"
                                        required
                                    />
                                    <div className="absolute bottom-3 right-3 flex gap-2">
                                        <input
                                            type="file"
                                            id="file-upload"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (e.target.files?.[0]) {
                                                    setAttachedImage(URL.createObjectURL(e.target.files[0]));
                                                }
                                            }}
                                        />
                                        <label
                                            htmlFor="file-upload"
                                            className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl cursor-pointer transition-colors border border-white/5"
                                        >
                                            <Camera className="w-4 h-4 text-slate-400" />
                                        </label>
                                    </div>
                                </div>

                                {attachedImage && (
                                    <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-indigo-500/30">
                                        <img src={attachedImage} className="w-full h-full object-cover" alt="Attached" />
                                        <button
                                            type="button"
                                            onClick={() => setAttachedImage(null)}
                                            className="absolute top-1 right-1 bg-red-500 rounded-full p-1 shadow-lg"
                                        >
                                            <X className="w-3 h-3 text-white" />
                                        </button>
                                    </div>
                                )}

                                <button
                                    disabled={isReporting || reportSuccess}
                                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-600/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                                >
                                    {isReporting ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : reportSuccess ? (
                                        "Report Received"
                                    ) : (
                                        "Submit Report"
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 glass-dark border-t border-white/5 h-20 px-6 flex items-center justify-between z-50" role="navigation" aria-label="Main menu">
                <button
                    onClick={() => setActiveTab('map')}
                    aria-label="Venue Status"
                    aria-current={activeTab === 'map' ? 'page' : undefined}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'map' ? 'text-indigo-400' : 'text-slate-500'}`}
                >
                    <MapIcon className="w-5 h-5" aria-hidden="true" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Status</span>
                </button>
                <button
                    onClick={() => setActiveTab('schedule')}
                    aria-label="Event Schedule"
                    aria-current={activeTab === 'schedule' ? 'page' : undefined}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'schedule' ? 'text-indigo-400' : 'text-slate-500'}`}
                >
                    <Calendar className="w-5 h-5" aria-hidden="true" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Schedule</span>
                </button>
                <button
                    onClick={() => setActiveTab('report')}
                    aria-label="Report Issue"
                    aria-current={activeTab === 'report' ? 'page' : undefined}
                    className={`flex flex-col items-center gap-1 ${activeTab === 'report' ? 'text-indigo-400' : 'text-slate-500'}`}
                >
                    <AlertCircle className="w-5 h-5" aria-hidden="true" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Report</span>
                </button>
            </nav>
        </div>
    );
};

export default ParticipantDashboard;
