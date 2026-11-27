import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { MaterialsGallerySection } from './components/MaterialsGallerySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ClassroomShowcaseSection } from './components/ClassroomShowcaseSection';
import { StoriesReviewsSection } from './components/StoriesReviewsSection';
import { VslSection } from './components/VslSection';
import { OfferSection } from './components/OfferSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { PromoRouletteModal } from './components/PromoRouletteModal';

const sectionTransition = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 as const },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const heroTriggerRef = useRef<HTMLDivElement>(null);
  const [showMobileSticky, setShowMobileSticky] = useState(false);

  useEffect(() => {
    const target = heroTriggerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowMobileSticky(
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        );
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#17452D] overflow-x-clip">
        <Navbar />

        <main className="flex-1">
          {/* Seção 1: VSL no topo da página */}
          <div ref={heroTriggerRef}>
            <VslSection />
          </div>

          {/* Seção 2: Apresentação visual do Kit */}
          <HeroSection />

          {/* Seção 3: Identificação com a Professora */}
          <motion.div {...sectionTransition}>
            <ProblemSection />
          </motion.div>

          {/* Seção 4: Apresentação do Produto + 8 Categorias + 6 Personagens */}
          <motion.div {...sectionTransition}>
            <SolutionSection />
          </motion.div>

          {/* Seção 5: Mostre o que a Professora Recebe (Páginas por dentro) */}
          <motion.div {...sectionTransition}>
            <MaterialsGallerySection />
          </motion.div>

          {/* Seção 6: Como Funciona (4 Etapas) */}
          <motion.div {...sectionTransition}>
            <HowItWorksSection />
          </motion.div>

          {/* Seção 7: Benefícios (6 Cards) */}
          <motion.div {...sectionTransition}>
            <BenefitsSection />
          </motion.div>

          {/* Seção 8: Demonstração do Resultado em Sala de Aula */}
          <motion.div {...sectionTransition}>
            <ClassroomShowcaseSection />
          </motion.div>

          {/* Seção 9: Avaliações e Inspirações em formato Stories */}
          <motion.div {...sectionTransition}>
            <StoriesReviewsSection />
          </motion.div>

          {/* Seção 10: Oferta Oficial (R$ 24,90) */}
          <motion.div {...sectionTransition}>
            <OfferSection />
          </motion.div>

          {/* Seção 9: Perguntas Frequentes (7 Dúvidas) */}
          <motion.div {...sectionTransition}>
            <FaqSection />
          </motion.div>

          {/* Seção 10: Chamada Final */}
          <motion.div {...sectionTransition}>
            <FinalCtaSection />
          </motion.div>
        </main>

        <Footer />

        <MobileStickyBar visible={showMobileSticky} />

        <PromoRouletteModal />
      </div>
    </MotionConfig>
  );
}
