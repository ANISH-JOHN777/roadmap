import Hero from '@/components/Hero';
import Timeline from '@/components/Timeline';
import Progress from '@/components/Progress';
import Motivation from '@/components/Motivation';
import CTA from '@/components/CTA';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-primary overflow-hidden">
      {/* Animated Background */}
      <ParticleBackground />
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <Timeline />
        <Progress />
        <Motivation />
        <CTA />
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-text-secondary">
            Built with 🔥 by a mission-driven developer
          </p>
          <p className="text-text-muted text-sm mt-2">
            January - March 2026 • The Journey to Excellence
          </p>
        </div>
      </footer>
    </main>
  );
}
