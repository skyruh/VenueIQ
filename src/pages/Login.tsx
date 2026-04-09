import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Shield, Users, MapPin } from 'lucide-react';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (err: any) {
            setError(err.message || 'Failed to login');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#020617] relative overflow-hidden px-4">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass w-full max-w-md p-6 md:p-8 rounded-3xl relative z-10"
            >
                <div className="text-center mb-6 md:mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-tr from-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg shadow-indigo-500/20"
                    >
                        <MapPin className="text-white w-6 h-6 md:w-8 md:h-8" />
                    </motion.div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">VenueIQ</h1>
                    <p className="text-sm md:text-base text-slate-400">Intelligent Coordination Platform</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm text-center"
                        >
                            {error}
                        </motion.div>
                    )}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@venue.com"
                            className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1">Access Token / Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 disabled:opacity-50"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <LogIn className="w-5 h-5" />
                                Access Dashboard
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-slate-800/50">
                    <div className="grid grid-cols-3 gap-4">
                        <div
                            onClick={() => window.location.href = '/host'}
                            className="text-center group cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center mx-auto mb-2 text-slate-500 group-hover:text-indigo-400 group-hover:bg-indigo-400/10 transition-colors">
                                <Shield className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Host</span>
                        </div>
                        <div
                            onClick={() => window.location.href = '/staff'}
                            className="text-center group cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center mx-auto mb-2 text-slate-500 group-hover:text-blue-400 group-hover:bg-blue-400/10 transition-colors">
                                <Users className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Staff</span>
                        </div>
                        <div
                            onClick={() => window.location.href = '/participant'}
                            className="text-center group cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center mx-auto mb-2 text-slate-500 group-hover:text-emerald-400 group-hover:bg-emerald-400/10 transition-colors">
                                <Users className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Attendee</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
