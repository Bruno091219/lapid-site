// Página inicial de vendas, fora do ar enquanto o site está em "em breve".
// Para voltar, renderize <HomePage /> em App.tsx (ou use a branch site-antigo).
import { useEffect } from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { AnchorPhrase } from '../components/AnchorPhrase';
import { BioPage } from '../components/BioPage';
import { CRMSection } from '../components/CRMSection';
import { FeatureCards } from '../components/FeatureCards';
import { Pricing } from '../components/Pricing';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export function HomePage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: '#FAFAF8', overflowX: 'hidden' }}>
      <Header />
      <main>
        <Hero />
        <AnchorPhrase />
        <BioPage />
        <CRMSection />
        <FeatureCards />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
