'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ChevronDown, Sparkles, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [time, setTime] = useState(new Date());

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
    const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

    const springConfig = { stiffness: 100, damping: 30 };
    const rotateXSpring = useSpring(rotateX, springConfig);
    const rotateYSpring = useSpring(rotateY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = clientX - innerWidth / 2;
            const y = clientY - innerHeight / 2;
            setMousePosition({ x, y });
            mouseX.set(x);
            mouseY.set(y);
        };

        window.addEventListener('mousemove', handleMouseMove);

        const timer = setInterval(() => setTime(new Date()), 1000);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            clearInterval(timer);
        };
    }, [mouseX, mouseY]);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Ultra Dynamic Background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Animated Orbs with 3D Effect */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
                    style={{
                        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.6), transparent)',
                        rotateX: rotateXSpring,
                        rotateY: rotateYSpring,
                    }}
                    animate={{
                        x: [0, 100, -50, 0],
                        y: [0, -100, 50, 0],
                        scale: [1, 1.3, 1.1, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-40"
                    style={{
                        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.6), transparent)',
                        rotateX: rotateXSpring,
                        rotateY: rotateYSpring,
                    }}
                    animate={{
                        x: [0, -100, 50, 0],
                        y: [0, 100, -50, 0],
                        scale: [1, 1.4, 1.2, 1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full blur-3xl opacity-30"
                    style={{
                        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.6), transparent)',
                    }}
                    animate={{
                        x: [0, 50, -25, 0],
                        y: [0, -50, 25, 0],
                        scale: [1, 1.2, 1.1, 1],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Cyber Grid */}
                <div className="absolute inset-0 cyber-grid opacity-30" />

                {/* Floating Particles */}
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-neon-cyan rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -100, 0],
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

            {/* Content with 3D Transform */}
            <motion.div
                className="relative z-10 text-center px-6 transform-3d"
                style={{
                    rotateX: rotateXSpring,
                    rotateY: rotateYSpring,
                }}
            >
                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 inline-flex items-center gap-3"
                >
                    <div className="glass neon-border px-6 py-3 rounded-full flex items-center gap-3 energy-pulse">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <Sparkles className="w-5 h-5 text-neon-cyan" />
                        </motion.div>
                        <span className="cyber-text text-sm font-bold">MISSION ACTIVE</span>
                        <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                    </div>
                </motion.div>

                {/* Main Title with Ultra Effects */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.h1
                        className="text-7xl md:text-8xl lg:text-[10rem] font-display font-black mb-6 leading-none"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <motion.span
                            className="gradient-text block mb-4"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            My 3-Month
                        </motion.span>
                        <motion.span
                            className="gradient-text block relative"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            Career Roadmap
                            {/* Scan Line Effect */}
                            <span className="scan-line absolute inset-0" />
                        </motion.span>
                    </motion.h1>
                </motion.div>

                {/* Subtitle with Neon Effects */}
                <motion.div
                    className="text-2xl md:text-4xl font-light mb-12 flex items-center justify-center gap-4 flex-wrap"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <motion.span
                        className="text-neon-purple font-bold text-glow neon-underline"
                        whileHover={{ scale: 1.1 }}
                    >
                        Learning
                    </motion.span>
                    <Zap className="w-6 h-6 text-neon-cyan" />
                    <motion.span
                        className="text-neon-blue font-bold text-glow neon-underline"
                        whileHover={{ scale: 1.1 }}
                    >
                        Building
                    </motion.span>
                    <Zap className="w-6 h-6 text-neon-pink" />
                    <motion.span
                        className="text-neon-cyan font-bold text-glow neon-underline"
                        whileHover={{ scale: 1.1 }}
                    >
                        Winning
                    </motion.span>
                </motion.div>

                {/* Info Cards */}
                <motion.div
                    className="flex gap-6 justify-center items-center flex-wrap"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <motion.div
                        className="glass neon-border px-8 py-4 rounded-2xl holographic magnetic spotlight"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-neon-purple rounded-full animate-pulse" />
                            <span className="text-text-secondary font-semibold">January - March 2026</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className="glass neon-border px-8 py-4 rounded-2xl holographic magnetic spotlight"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse" />
                            <span className="text-text-secondary font-semibold">90 Days of Excellence</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Live Stats */}
                <motion.div
                    className="mt-12 glass neon-border px-8 py-6 rounded-2xl inline-block prism"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <div className="grid grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-3xl font-bold gradient-text mb-1">90</div>
                            <div className="text-xs text-text-secondary uppercase tracking-wider">LeetCode</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text mb-1">6</div>
                            <div className="text-xs text-text-secondary uppercase tracking-wider">Projects</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold gradient-text mb-1">6</div>
                            <div className="text-xs text-text-secondary uppercase tracking-wider">Hackathons</div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Enhanced Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-3 cursor-pointer group"
                    onClick={() => {
                        document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                >
                    <span className="text-text-secondary text-sm font-semibold uppercase tracking-wider">Explore Journey</span>
                    <div className="glass neon-border p-3 rounded-full energy-pulse group-hover:scale-110 transition-transform">
                        <ChevronDown className="w-6 h-6 text-neon-cyan" />
                    </div>
                </motion.div>
            </motion.div>

            {/* Ambient Light Effect */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    className="absolute w-full h-full"
                    style={{
                        background: `radial-gradient(circle at ${mousePosition.x + 50}% ${mousePosition.y + 50}%, rgba(168, 85, 247, 0.15), transparent 50%)`,
                    }}
                />
            </div>
        </section>
    );
}
