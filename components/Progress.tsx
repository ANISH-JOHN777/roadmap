'use client';

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Code, Briefcase, Trophy, Target, Sparkles, TrendingUp, Zap } from 'lucide-react';

interface StatCardProps {
    icon: any;
    value: number;
    label: string;
    color: string;
    suffix?: string;
    delay: number;
}

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: duration * 1000, stiffness: 50, damping: 20 });
    const rounded = useTransform(springValue, (latest) => Math.round(latest));

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, motionValue, value]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
}

function StatCard({ icon: Icon, value, label, color, suffix = '', delay }: StatCardProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: -90 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
            transition={{ duration: 0.8, delay, type: "spring" }}
            className="relative group transform-3d"
        >
            <div className="glass neon-border rounded-3xl p-8 hover:scale-105 transition-all duration-500 relative overflow-hidden prism spotlight">
                {/* Animated Background Gradient */}
                <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    initial={false}
                />

                {/* Holographic Effect */}
                <div className="holographic absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Scan Line */}
                <div className="scan-line absolute inset-0" />

                {/* Icon with 3D Effect */}
                <motion.div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 relative z-10`}
                    whileHover={{ rotate: [0, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                >
                    <Icon className="w-10 h-10 text-white drop-shadow-2xl" />
                    <motion.div
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} blur-2xl opacity-60`}
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />

                    {/* Corner Accents */}
                    <div className="absolute top-0 right-0 w-3 h-3 bg-white/30 rounded-bl-lg" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 bg-white/30 rounded-tr-lg" />
                </motion.div>

                {/* Counter */}
                <div className="relative z-10">
                    <motion.h3
                        className="text-6xl md:text-7xl font-display font-black gradient-text mb-3"
                        whileHover={{ scale: 1.1 }}
                    >
                        <AnimatedCounter value={value} />
                        {suffix}
                    </motion.h3>
                    <p className="text-text-secondary text-lg font-semibold uppercase tracking-wider">{label}</p>
                </div>

                {/* Enhanced Progress Bar */}
                <motion.div
                    className="mt-6 h-3 bg-white/10 rounded-full overflow-hidden relative"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: delay + 0.3 }}
                >
                    <motion.div
                        className={`h-full bg-gradient-to-r ${color} rounded-full relative`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: '100%' } : {}}
                        transition={{ duration: 1.5, delay: delay + 0.5, ease: "easeOut" }}
                    >
                        {/* Shimmer Effect */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.div>

                    {/* Glow Effect */}
                    <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${color} blur-md opacity-50`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: '100%' } : {}}
                        transition={{ duration: 1.5, delay: delay + 0.5, ease: "easeOut" }}
                    />
                </motion.div>

                {/* Floating Particles */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-neon-cyan rounded-full"
                        style={{
                            left: `${20 + i * 15}%`,
                            top: `${30 + i * 10}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0],
                        }}
                        transition={{
                            duration: 2 + i * 0.5,
                            repeat: Infinity,
                            delay: delay + i * 0.2,
                        }}
                    />
                ))}
            </div>
        </motion.div>
    );
}

export default function Progress() {
    const stats = [
        {
            icon: Code,
            value: 90,
            label: 'LeetCode Problems',
            color: 'from-purple-500 via-pink-500 to-purple-600',
            suffix: '',
        },
        {
            icon: Briefcase,
            value: 6,
            label: 'Freelancing Projects',
            color: 'from-blue-500 via-cyan-500 to-blue-600',
            suffix: '',
        },
        {
            icon: Trophy,
            value: 6,
            label: 'Hackathons',
            color: 'from-cyan-500 via-teal-500 to-cyan-600',
            suffix: '',
        },
        {
            icon: Target,
            value: 3,
            label: 'Certifications',
            color: 'from-pink-500 via-purple-500 to-pink-600',
            suffix: '',
        },
    ];

    return (
        <section className="relative py-20 px-6 overflow-hidden">
            {/* Ultra Background */}
            <div className="absolute inset-0">
                <div className="cyber-grid opacity-20" />
                <motion.div
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-purple to-transparent"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
                    animate={{ x: ['100%', '-100%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        className="inline-flex items-center gap-3 glass neon-border px-6 py-3 rounded-full mb-6 magnetic"
                        whileHover={{ scale: 1.1 }}
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <TrendingUp className="w-5 h-5 text-neon-cyan" />
                        </motion.div>
                        <span className="cyber-text text-sm font-bold">PERFORMANCE METRICS</span>
                    </motion.div>

                    <h2 className="text-6xl md:text-7xl font-display font-black gradient-text mb-6">
                        Progress Metrics
                    </h2>
                    <p className="text-2xl text-text-secondary">
                        Tracking every step of the journey
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <StatCard key={stat.label} {...stat} delay={index * 0.15} />
                    ))}
                </div>

                {/* Ultra Overall Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-20 glass neon-border rounded-3xl p-10 relative overflow-hidden prism"
                >
                    {/* Holographic Background */}
                    <div className="holographic absolute inset-0 opacity-50" />
                    <div className="scan-line absolute inset-0" />

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center"
                                    animate={{ rotate: [0, 360] }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                >
                                    <Sparkles className="w-8 h-8 text-white" />
                                </motion.div>
                                <div>
                                    <h3 className="text-3xl font-display font-bold text-text-primary">
                                        Overall Roadmap Progress
                                    </h3>
                                    <p className="text-text-secondary">January - March 2026</p>
                                </div>
                            </div>

                            <motion.div
                                className="text-6xl font-black gradient-text"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                            >
                                <AnimatedCounter value={33} />%
                            </motion.div>
                        </div>

                        {/* Mega Progress Bar */}
                        <div className="relative h-8 bg-white/10 rounded-full overflow-hidden mb-8">
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan"
                                initial={{ width: 0 }}
                                whileInView={{ width: '33%' }}
                                viewport={{ once: true }}
                                transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
                            >
                                {/* Multiple Shimmer Effects */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                />
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 0.5 }}
                                />
                            </motion.div>

                            {/* Glow Effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan blur-xl opacity-60"
                                initial={{ width: 0 }}
                                whileInView={{ width: '33%' }}
                                viewport={{ once: true }}
                                transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
                            />

                            {/* Percentage Marker */}
                            <motion.div
                                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"
                                initial={{ left: 0 }}
                                whileInView={{ left: '33%' }}
                                viewport={{ once: true }}
                                transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
                            >
                                <motion.div
                                    className="absolute inset-0 bg-white rounded-full blur-md"
                                    animate={{ scale: [1, 1.5, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                />
                            </motion.div>
                        </div>

                        {/* Month Status Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { month: 'January', status: 'Completed', icon: '✓', color: 'text-neon-cyan', bg: 'from-cyan-500/20 to-teal-500/20' },
                                { month: 'February', status: 'In Progress', icon: '⚡', color: 'text-neon-blue', bg: 'from-blue-500/20 to-cyan-500/20' },
                                { month: 'March', status: 'Upcoming', icon: '🎯', color: 'text-text-muted', bg: 'from-purple-500/10 to-pink-500/10' },
                            ].map((item, idx) => (
                                <motion.div
                                    key={item.month}
                                    className={`glass neon-border rounded-2xl p-6 text-center magnetic relative overflow-hidden`}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 1 + idx * 0.1 }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${item.bg}`} />
                                    <div className="relative z-10">
                                        <motion.div
                                            className="text-4xl mb-3"
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                                        >
                                            {item.icon}
                                        </motion.div>
                                        <p className="text-text-secondary text-sm mb-2 uppercase tracking-wider">{item.month}</p>
                                        <p className={`${item.color} font-bold text-lg`}>{item.status}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Achievement Badges */}
                        <motion.div
                            className="mt-8 flex gap-4 justify-center flex-wrap"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1.3 }}
                        >
                            {[
                                { icon: Zap, label: 'Fast Learner', color: 'from-yellow-500 to-orange-500' },
                                { icon: Trophy, label: 'Achiever', color: 'from-purple-500 to-pink-500' },
                                { icon: Target, label: 'Goal Crusher', color: 'from-cyan-500 to-blue-500' },
                            ].map((badge, idx) => (
                                <motion.div
                                    key={badge.label}
                                    className={`glass neon-border px-4 py-2 rounded-full flex items-center gap-2 magnetic`}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 1.5 + idx * 0.1, type: "spring" }}
                                >
                                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center`}>
                                        <badge.icon className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="text-sm font-semibold text-text-primary">{badge.label}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
