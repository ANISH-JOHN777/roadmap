'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, Circle, Trophy, Zap, Code, Award, Rocket, Target, Flame } from 'lucide-react';

const roadmapData = [
    {
        month: 'January',
        color: 'from-purple-500 via-pink-500 to-purple-600',
        glowColor: 'shadow-purple-500/50',
        accentColor: 'text-purple-400',
        borderGlow: '0 0 30px rgba(168, 85, 247, 0.6)',
        goals: [
            { text: 'Solve 30 LeetCode problems', icon: Code, completed: true },
            { text: 'Complete AWS Cloud Practitioner / AV-10 certification', icon: Award, completed: true },
            { text: 'Finish internship', icon: Rocket, completed: true },
            { text: 'Finish 2 freelancing projects', icon: Zap, completed: true },
            { text: 'Participate in 2 hackathons', icon: Trophy, completed: false },
        ],
        hackathons: [
            { name: 'Hackathon 1', status: 'First round participated', badge: '🎯', level: 'bronze' },
            { name: 'Hackathon 2 (Odoo)', status: 'First round cleared', badge: '✅', level: 'silver' },
        ]
    },
    {
        month: 'February',
        color: 'from-blue-500 via-cyan-500 to-blue-600',
        glowColor: 'shadow-blue-500/50',
        accentColor: 'text-blue-400',
        borderGlow: '0 0 30px rgba(59, 130, 246, 0.6)',
        goals: [
            { text: 'Complete AV-10 certification', icon: Award, completed: false },
            { text: 'Solve 30 LeetCode problems', icon: Code, completed: false },
            { text: 'Finish cohort project', icon: Rocket, completed: false },
            { text: 'Finish 2 freelancing projects for startup', icon: Zap, completed: false },
            { text: 'Participate in 2 hackathons', icon: Trophy, completed: false },
        ],
        hackathons: [
            { name: 'Odoo Hackathon', status: 'Final round (Feb 7-8)', badge: '🔥', level: 'gold' },
        ]
    },
    {
        month: 'March',
        color: 'from-cyan-500 via-teal-500 to-cyan-600',
        glowColor: 'shadow-cyan-500/50',
        accentColor: 'text-cyan-400',
        borderGlow: '0 0 30px rgba(6, 182, 212, 0.6)',
        goals: [
            { text: 'Complete AV-10 certification', icon: Award, completed: false },
            { text: 'Solve 30 LeetCode problems', icon: Code, completed: false },
            { text: 'Publish paper on cohort project', icon: Rocket, completed: false },
            { text: 'Finish 2 freelancing projects for startup', icon: Zap, completed: false },
            { text: 'Participate in 2 hackathons', icon: Trophy, completed: false },
        ],
        hackathons: [
            { name: 'Goal', status: 'Need to get selected / win', badge: '🏆', level: 'platinum' },
        ]
    },
];

interface TimelineCardProps {
    month: string;
    color: string;
    glowColor: string;
    accentColor: string;
    borderGlow: string;
    goals: Array<{ text: string; icon: any; completed: boolean }>;
    hackathons: Array<{ name: string; status: string; badge: string; level: string }>;
    index: number;
}

function TimelineCard({ month, color, glowColor, accentColor, borderGlow, goals, hackathons, index }: TimelineCardProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const completedCount = goals.filter(g => g.completed).length;
    const progress = (completedCount / goals.length) * 100;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: index % 2 === 0 ? -15 : 15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2, type: "spring" }}
            className="relative transform-3d"
        >
            {/* Enhanced Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 hidden md:block overflow-hidden">
                <motion.div
                    className="w-full h-full bg-gradient-to-b from-neon-purple via-neon-blue to-neon-cyan"
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : {}}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    style={{ transformOrigin: 'top' }}
                />
                <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-neon-purple via-neon-blue to-neon-cyan blur-md opacity-50"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
            </div>

            {/* Ultra Timeline Dot */}
            <motion.div
                className={`absolute left-1/2 top-8 w-8 h-8 rounded-full bg-gradient-to-r ${color} transform -translate-x-1/2 z-10 hidden md:block`}
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3, type: "spring" }}
            >
                <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${color} blur-lg`}
                    animate={{ scale: [1, 1.8, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="absolute inset-1 rounded-full bg-primary flex items-center justify-center">
                    <Target className="w-4 h-4 text-neon-cyan" />
                </div>
            </motion.div>

            {/* Card */}
            <div className={`md:w-[calc(50%-3rem)] ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'} mb-20`}>
                <motion.div
                    className={`glass neon-border rounded-3xl p-8 hover:shadow-2xl ${glowColor} transition-all duration-500 relative overflow-hidden group prism`}
                    whileHover={{ y: -10, scale: 1.02 }}
                    style={{ boxShadow: borderGlow }}
                >
                    {/* Holographic Overlay */}
                    <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Scan Line */}
                    <div className="scan-line absolute inset-0" />

                    {/* Month Header */}
                    <div className="mb-6 relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <motion.h3
                                className={`text-5xl md:text-6xl font-display font-black bg-gradient-to-r ${color} bg-clip-text text-transparent`}
                                whileHover={{ scale: 1.05 }}
                            >
                                {month}
                            </motion.h3>

                            {/* Progress Ring */}
                            <div className="relative w-16 h-16">
                                <svg className="transform -rotate-90 w-16 h-16">
                                    <circle
                                        cx="32"
                                        cy="32"
                                        r="28"
                                        stroke="rgba(255,255,255,0.1)"
                                        strokeWidth="4"
                                        fill="none"
                                    />
                                    <motion.circle
                                        cx="32"
                                        cy="32"
                                        r="28"
                                        stroke="url(#gradient)"
                                        strokeWidth="4"
                                        fill="none"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0 }}
                                        animate={isInView ? { pathLength: progress / 100 } : {}}
                                        transition={{ duration: 1.5, delay: index * 0.2 + 0.5 }}
                                        strokeDasharray="175.93"
                                    />
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#a855f7" />
                                            <stop offset="100%" stopColor="#06b6d4" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-xs font-bold gradient-text">{Math.round(progress)}%</span>
                                </div>
                            </div>
                        </div>

                        <motion.div
                            className="h-1 w-24 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan rounded-full relative"
                            initial={{ width: 0 }}
                            animate={isInView ? { width: 96 } : {}}
                            transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                        >
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan rounded-full blur-sm"
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                        </motion.div>
                    </div>

                    {/* Goals */}
                    <div className="space-y-4 mb-6 relative z-10">
                        {goals.map((goal, idx) => {
                            const Icon = goal.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: index * 0.2 + idx * 0.1 }}
                                    className="flex items-start gap-4 group/item hover:bg-white/5 p-3 rounded-xl transition-all duration-300"
                                    whileHover={{ x: 10 }}
                                >
                                    <div className="mt-1 relative">
                                        {goal.completed ? (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ delay: index * 0.2 + idx * 0.1 + 0.3, type: "spring" }}
                                            >
                                                <CheckCircle2 className="w-6 h-6 text-neon-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                                            </motion.div>
                                        ) : (
                                            <Circle className="w-6 h-6 text-text-muted group-hover/item:text-neon-purple transition-colors" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <motion.div
                                                whileHover={{ rotate: 360, scale: 1.2 }}
                                                transition={{ duration: 0.5 }}
                                            >
                                                <Icon className={`w-5 h-5 ${goal.completed ? 'text-neon-cyan' : accentColor}`} />
                                            </motion.div>
                                            <p className={`text-text-primary font-medium ${goal.completed ? 'line-through opacity-60' : ''}`}>
                                                {goal.text}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Hackathons */}
                    {hackathons.length > 0 && (
                        <div className="mt-6 pt-6 border-t border-white/10 relative z-10">
                            <h4 className="text-lg font-bold text-neon-cyan mb-4 flex items-center gap-3">
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <Trophy className="w-6 h-6" />
                                </motion.div>
                                <span className="cyber-text text-sm">Hackathon Milestones</span>
                            </h4>
                            <div className="space-y-3">
                                {hackathons.map((hackathon, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.8, rotateX: -90 }}
                                        animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
                                        transition={{ delay: index * 0.2 + 0.7 + idx * 0.1, type: "spring" }}
                                        className="glass neon-border rounded-2xl p-5 hover:bg-white/10 transition-all duration-300 group/badge relative overflow-hidden"
                                        whileHover={{ scale: 1.05, y: -5 }}
                                    >
                                        {/* Badge Level Indicator */}
                                        <div className={`absolute top-0 right-0 w-20 h-20 opacity-20 ${hackathon.level === 'platinum' ? 'bg-gradient-to-br from-cyan-400 to-blue-600' :
                                                hackathon.level === 'gold' ? 'bg-gradient-to-br from-yellow-400 to-orange-600' :
                                                    hackathon.level === 'silver' ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                                                        'bg-gradient-to-br from-orange-600 to-red-600'
                                            } blur-2xl`} />

                                        <div className="flex items-center gap-4 relative z-10">
                                            <motion.span
                                                className="text-4xl"
                                                animate={{ scale: [1, 1.2, 1] }}
                                                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                                            >
                                                {hackathon.badge}
                                            </motion.span>
                                            <div className="flex-1">
                                                <p className="font-bold text-text-primary text-lg flex items-center gap-2">
                                                    {hackathon.name}
                                                    {hackathon.level === 'gold' && <Flame className="w-4 h-4 text-orange-500" />}
                                                    {hackathon.level === 'platinum' && <Flame className="w-4 h-4 text-cyan-400" />}
                                                </p>
                                                <p className="text-sm text-text-secondary mt-1">{hackathon.status}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </motion.div>
    );
}

export default function Timeline() {
    return (
        <section id="timeline" className="relative py-20 px-6 overflow-hidden">
            {/* Enhanced Background */}
            <div className="absolute inset-0 cyber-grid opacity-20" />
            <div className="absolute inset-0 hexagon-pattern opacity-10" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <motion.div
                        className="inline-block mb-6"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan p-1">
                            <div className="w-full h-full rounded-full bg-primary flex items-center justify-center">
                                <Rocket className="w-10 h-10 text-neon-cyan" />
                            </div>
                        </div>
                    </motion.div>

                    <h2 className="text-6xl md:text-7xl font-display font-black gradient-text mb-6">
                        The Journey
                    </h2>
                    <p className="text-2xl text-text-secondary cyber-text">
                        A 90-day mission to level up
                    </p>

                    {/* Timeline Stats */}
                    <motion.div
                        className="mt-8 flex gap-6 justify-center flex-wrap"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        {[
                            { label: 'Total Goals', value: '15', icon: Target },
                            { label: 'Completed', value: '4', icon: CheckCircle2 },
                            { label: 'In Progress', value: '11', icon: Zap },
                        ].map((stat, idx) => (
                            <motion.div
                                key={stat.label}
                                className="glass neon-border px-6 py-4 rounded-xl flex items-center gap-3 magnetic"
                                whileHover={{ scale: 1.1 }}
                            >
                                <stat.icon className="w-5 h-5 text-neon-cyan" />
                                <div>
                                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                                    <div className="text-xs text-text-secondary uppercase">{stat.label}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                <div className="relative">
                    {roadmapData.map((data, index) => (
                        <TimelineCard key={data.month} {...data} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
