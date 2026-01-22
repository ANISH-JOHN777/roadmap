'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Rocket, ArrowRight, Zap, Target, Flame, Trophy, Sparkles } from 'lucide-react';

export default function CTA() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();

        setRipples([...ripples, { x, y, id }]);

        setTimeout(() => {
            setRipples(prev => prev.filter(ripple => ripple.id !== id));
        }, 1000);
    };

    return (
        <section className="relative py-40 px-6 overflow-hidden">
            {/* Ultra Animated Background */}
            <div className="absolute inset-0">
                <motion.div
                    className="absolute inset-0 cyber-grid opacity-20"
                    animate={{
                        backgroundPosition: ['0px 0px', '100px 100px'],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <div className="hexagon-pattern opacity-10" />
            </div>

            {/* Mega Floating Orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
                style={{
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.8), transparent)',
                }}
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, 80, 0],
                    y: [0, -80, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
                style={{
                    background: 'radial-gradient(circle, rgba(6, 182, 212, 0.8), transparent)',
                }}
                animate={{
                    scale: [1, 1.4, 1],
                    x: [0, -80, 0],
                    y: [0, 80, 0],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    {/* Ultra Icon */}
                    <motion.div
                        className="inline-block mb-12"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={isInView ? { scale: 1, rotate: 0 } : {}}
                        transition={{ duration: 1, delay: 0.2, type: "spring" }}
                    >
                        <div className="relative">
                            <motion.div
                                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan flex items-center justify-center relative overflow-hidden"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                animate={{
                                    boxShadow: [
                                        '0 0 30px rgba(168, 85, 247, 0.6)',
                                        '0 0 80px rgba(168, 85, 247, 1)',
                                        '0 0 30px rgba(168, 85, 247, 0.6)',
                                    ],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <motion.div
                                    animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <Rocket className="w-16 h-16 text-white drop-shadow-2xl" />
                                </motion.div>

                                {/* Shimmer Effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                />
                            </motion.div>

                            <motion.div
                                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan blur-2xl opacity-60"
                                animate={{ scale: [1, 1.4, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />

                            {/* Corner Accents */}
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-neon-cyan rounded-full animate-pulse" />
                            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-neon-purple rounded-full animate-pulse" />
                        </div>
                    </motion.div>

                    {/* Mega Title */}
                    <motion.h2
                        className="text-6xl md:text-8xl lg:text-9xl font-display font-black mb-8 leading-none"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <motion.span
                            className="gradient-text block mb-4"
                            whileHover={{ scale: 1.05 }}
                        >
                            Next Target:
                        </motion.span>
                        <motion.span
                            className="gradient-text block text-glow"
                            whileHover={{ scale: 1.05 }}
                        >
                            Selection & Victory
                        </motion.span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className="text-2xl md:text-3xl text-text-secondary mb-16 max-w-3xl mx-auto font-light"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        The roadmap is set. The grind is <span className="text-neon-cyan font-bold">real</span>. Victory is <span className="text-neon-purple font-bold">inevitable</span>.
                    </motion.p>

                    {/* Ultra CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
                    >
                        <button
                            onClick={handleClick}
                            className="relative group px-16 py-8 text-2xl font-display font-black text-white rounded-full overflow-hidden magnetic"
                        >
                            {/* Animated Background */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan"
                                animate={{
                                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                style={{ backgroundSize: '200% 200%' }}
                            />

                            {/* Ultra Glow Effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan blur-2xl opacity-60"
                                animate={{
                                    scale: [1, 1.3, 1],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />

                            {/* Shimmer */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Ripple Effects */}
                            {ripples.map(ripple => (
                                <motion.span
                                    key={ripple.id}
                                    className="absolute w-4 h-4 bg-white rounded-full"
                                    style={{
                                        left: ripple.x,
                                        top: ripple.y,
                                    }}
                                    initial={{ scale: 0, opacity: 1 }}
                                    animate={{ scale: 25, opacity: 0 }}
                                    transition={{ duration: 1 }}
                                />
                            ))}

                            {/* Button Content */}
                            <span className="relative z-10 flex items-center gap-4">
                                <Zap className="w-8 h-8" />
                                Let's Make It Happen
                                <motion.div
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    <ArrowRight className="w-8 h-8" />
                                </motion.div>
                            </span>

                            {/* Border Glow */}
                            <div className="absolute inset-0 rounded-full border-2 border-white/20" />
                        </button>
                    </motion.div>

                    {/* Ultra Stats Row */}
                    <motion.div
                        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        {[
                            { icon: Target, emoji: '🎯', label: 'Focus', value: 'Laser Sharp', color: 'from-purple-500 to-pink-500' },
                            { icon: Flame, emoji: '⚡', label: 'Energy', value: 'Maximum', color: 'from-blue-500 to-cyan-500' },
                            { icon: Trophy, emoji: '🏆', label: 'Mindset', value: 'Winner', color: 'from-cyan-500 to-teal-500' },
                        ].map((item, index) => (
                            <motion.div
                                key={item.label}
                                className="glass neon-border rounded-3xl p-8 magnetic spotlight relative overflow-hidden group"
                                whileHover={{ y: -10, scale: 1.05 }}
                                initial={{ opacity: 0, rotateY: -90 }}
                                animate={isInView ? { opacity: 1, rotateY: 0 } : {}}
                                transition={{ delay: 1 + index * 0.15, type: "spring" }}
                            >
                                {/* Background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                                <div className="holographic absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    {/* Icon */}
                                    <motion.div
                                        className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center relative`}
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <item.icon className="w-10 h-10 text-white" />
                                        <motion.div
                                            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} blur-xl opacity-60`}
                                            animate={{ scale: [1, 1.3, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    </motion.div>

                                    {/* Emoji */}
                                    <motion.div
                                        className="text-5xl mb-4"
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                                    >
                                        {item.emoji}
                                    </motion.div>

                                    <h3 className="text-3xl font-bold gradient-text mb-2">{item.value}</h3>
                                    <p className="text-text-secondary uppercase tracking-wider font-semibold">{item.label}</p>
                                </div>

                                {/* Scan Line */}
                                <div className="scan-line absolute inset-0" />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Final Badge */}
                    <motion.div
                        className="mt-16 inline-flex items-center gap-4 glass neon-border px-8 py-4 rounded-full prism"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 1.5, type: "spring" }}
                        whileHover={{ scale: 1.1 }}
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <Sparkles className="w-6 h-6 text-neon-cyan" />
                        </motion.div>
                        <span className="cyber-text text-sm font-bold">MISSION STATUS: ACTIVE</span>
                        <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
