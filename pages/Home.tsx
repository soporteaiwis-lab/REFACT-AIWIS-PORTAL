import React from 'react';
import Hero from '../components/Hero';
import ProductsSection from '../components/ProductsSection';
import ConsultingSection from '../components/ConsultingSection';
import ClientSolutionsSection from '../components/ClientSolutionsSection';
import PortfolioSection from '../components/PortfolioSection';
import PhilosophySection from '../components/PhilosophySection';
import TechStackSection from '../components/TechStackSection';
import ContactSection from '../components/ContactSection';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
        
      {/* Bloque 1: Soluciones/Productos (Destacado) */}
      <ProductsSection />

      {/* Bloque 2: Metodología */}
      <ConsultingSection />
      
      {/* Bloque 3: Acceso Clientes (B2B) */}
      <ClientSolutionsSection />
      
      {/* Bloque 4: I+D (Netflix Style) */}
      <PortfolioSection />
      
      <PhilosophySection />
      <TechStackSection />
      <ContactSection />
    </>
  );
};

export default Home;