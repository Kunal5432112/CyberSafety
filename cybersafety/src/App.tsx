import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Matters } from './components/Matters';
import { ThreatsSection } from './components/Threats';
import { TipsSection } from './components/Tips';
import { InteractiveFeatures } from './components/Interactive';
import { StatsSection } from './components/Stats';
import { Timeline } from './components/Timeline';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen text-white font-sans selection:bg-[#00D4FF]/30 selection:text-white">
      <Navbar />
      <Hero />
      <Matters />
      <ThreatsSection />
      <TipsSection />
      <InteractiveFeatures />
      <StatsSection />
      <Timeline />
      <Footer />
    </div>
  );
}
