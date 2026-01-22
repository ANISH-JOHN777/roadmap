'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote, Sparkles, Zap, TrendingUp, Target } from 'lucide-react';

export default function Motivation() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const quote = "Consistency beats talent when talent doesn't stay consistent.";
    const words = quote.split(' ');

    return (
        <section className="relative py-32 px-6 overflow-hidden">
            {/* Ultra Animated Background */}
            <div className="absolute inset-0">
                <div className="cyber-grid opacity-20" />
                <div className="hexagon-pattern opacity-10" />

                {/* Mega Particles */}
                {[...Array(40)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            background: `radial-gradient(circle, ${i % 3 === 0 ? 'rgba(168, 85, 247, 0.8)' :
                                    i % 3 === 1 ? 'rgba(6, 182, 212, 0.8)' :
                                        'rgba(236, 72, 153, 0.8)'
                                }, transparent)`,
                        }}
                        animate={{
                            y: [0, -50, 0],
                            opacity: [0, 1, 0],
                            scale: [0, 2, 0],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 3,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    {/* Ultra Quote Card */}
                    <div className="glass neon-border rounded-[3rem] p-12 md:p-20 relative overflow-hidden prism">
                        {/* Holographic Overlay */}
                        <div className="holographic absolute inset-0 opacity-50" />
                        <div className="scan-line absolute inset-0" />

                        {/* Decorative Elements */}
                        <motion.div
                            className="absolute top-8 left-8 text-neon-purple/30"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <Quote className="w-32 h-32" />
                        </motion.div>

                        <motion.div
                            className="absolute bottom-8 right-8 text-neon-cyan/30"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <Quote className="w-32 h-32" />
                        </motion.div>

                        {/* Mega Sparkles */}
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute"
                                style={{
                                    top: `${20 + i * 15}%`,
                                    left: `${10 + i * 15}%`,
                                }}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    rotate: [0, 180, 360],
                                    opacity: [0.3, 1, 0.3],
                                }}
                                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
                            >
                                <Sparkles className={`w-${4 + i} h-${4 + i} ${i % 2 === 0 ? 'text-neon-purple' : 'text-neon-cyan'}`} />
                            </motion.div>
                        ))}

                        {/* Quote Text */}
                        <div className="relative z-10 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="mb-10"
                            >
                                <div className="inline-flex items-center gap-3 glass neon-border px-8 py-4 rounded-full magnetic mb-6">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    >
                                        <Zap className="w-6 h-6 text-neon-cyan" />
                                    </motion.div>
                                    <h2 className="text-2xl md:text-3xl font-display cyber-text">
                                        DAILY MANTRA
                                    </h2>
                                </div>
                            </motion.div>

                            <div className="text-4xl md:text-5xl lg:text-7xl font-display font-black leading-tight mb-8">
                                {words.map((word, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ opacity: 0, y: 30, rotateX: -90 }}
                                        animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                                        transition={{
                                            duration: 0.6,
                                            delay: 0.4 + index * 0.1,
                                            type: "spring",
                                        }}
                                        className="inline-block mr-4 md:mr-5"
                                        whileHover={{ scale: 1.2, color: '#06b6d4' }}
                                    >
                                        <span className="gradient-text text-glow">{word}</span>
                                    </motion.span>
                                ))}
                            </div>

                            {/* Animated Underline */}
                            <motion.div
                                className="mx-auto mb-10"
                                initial={{ width: 0 }}
                                animate={isInView ? { width: '100%' } : {}}
                                transition={{ duration: 1.5, delay: 1.5 }}
                            >
                                <div className="h-2 bg-gradient-to-r from-transparent via-neon-purple to-transparent rounded-full relative">
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-purple to-transparent rounded-full blur-md"
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </div>
                            </motion.div>

                            {/* Author Badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: 2, type: "spring" }}
                                className="inline-flex items-center gap-3 glass neon-border px-6 py-3 rounded-full"
                            >
                                <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse" />
                                <span className="text-text-secondary font-semibold">Personal Mantra</span>
                            </motion.div>
                        </div>
                    </div>

                    {/* Ultra Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {[
                            { label: 'Days of Focus', value: '90', icon: Target, color: 'from-purple-500 to-pink-500' },
                            { label: 'Hours of Grind', value: '500+', icon: TrendingUp, color: 'from-blue-500 to-cyan-500' },
                            { label: 'Success Rate', value: '100%', icon: Sparkles, color: 'from-cyan-500 to-teal-500' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30, rotateY: -90 }}
                                animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                                transition={{ duration: 0.8, delay: 1.8 + index * 0.15, type: "spring" }}
                                className="glass neon-border rounded-3xl p-8 text-center magnetic spotlight relative overflow-hidden group"
                                whileHover={{ scale: 1.05, y: -10 }}
                            >
                                {/* Background Gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                                <div className="holographic absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <motion.div
                                        className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <stat.icon className="w-8 h-8 text-white" />
                                        <motion.div
                                            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.color} blur-xl opacity-60`}
                                            animate={{ scale: [1, 1.3, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    </motion.div>

                                    <motion.h3
                                        className="text-5xl md:text-6xl font-display font-black gradient-text mb-3"
                                        whileHover={{ scale: 1.15 }}
                                    >
                                        {stat.value}
                                    </motion.h3>
                                    <p className="text-text-secondary font-semibold uppercase tracking-wider">{stat.label}</p>
                                </div>

                                {/* Floating Particles */}
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-1 h-1 bg-neon-cyan rounded-full"
                                        style={{
                                            left: `${30 + i * 20}%`,
                                            top: `${40 + i * 10}%`,
                                        }}
                                        animate={{
                                            y: [0, -15, 0],
                                            opacity: [0, 1, 0],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            delay: i * 0.3,
                                        }}
                                    />
                                ))}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
