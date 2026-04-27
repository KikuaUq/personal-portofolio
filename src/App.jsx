import { lazy, Suspense, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Footer from './components/Footer';

// Lazy load heavy components
const ParticleBackground = lazy(() => import('./components/ParticleBackground'));
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));

// Loading component
const LoadingFallback = () => (
  <div className="fixed inset-0 bg-darker flex items-center justify-center">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gray-400">Loading...</p>
    </div>
  </div>
);

function App() {
  // Performance monitoring
  useEffect(() => {
    // Monitor page load performance
    const handleLoad = () => {
      if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
      }
    };

    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  return (
    <div className="relative">
      <Suspense fallback={<LoadingFallback />}>
        <ParticleBackground />
      </Suspense>
      <Navigation />
      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading section...</div>}>
          <About />
        </Suspense>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading section...</div>}>
          <Experience />
        </Suspense>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading section...</div>}>
          <Projects />
        </Suspense>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading section...</div>}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;