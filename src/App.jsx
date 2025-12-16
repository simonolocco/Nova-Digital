import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <ParticleBackground />
      <Hero />
      <Services />
      <Process />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
