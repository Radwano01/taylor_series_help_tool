import { useRef } from 'react';
import HeroSection from './components/HeroSection';
import WhatsTheSection from './components/WhatsTheSection';
import FunctionVisualizer from './components/FunctionVisualizer';
import ExampleSection from './components/ExampleSection';
import ComparisonSection from './components/ComparisonSection';
import ApplicationsSection from './components/ApplicationsSection';
import GamingDemo from './components/GamingDemo';
import ErrorSection from './components/ErrorSection';
import Footer from './components/Footer';

export default function App() {
  const visualizerRef = useRef(null);

  const scrollToVisualizer = () => {
    visualizerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection scrollToVisualizer={scrollToVisualizer} />

      {/* What is Taylor Series */}
      <WhatsTheSection />

      {/* Interactive Visualizer */}
      <div ref={visualizerRef}>
        <FunctionVisualizer />
      </div>

      {/* Error & Accuracy */}
      <ErrorSection />

      {/* Example: e^1 */}
      <ExampleSection />

      {/* Before vs After */}
      <ComparisonSection />

      {/* Applications */}
      <ApplicationsSection />

      {/* Gaming Demo */}
      <GamingDemo />


      {/* Footer */}
      <Footer />
    </div>
  );
}
