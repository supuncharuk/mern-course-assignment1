import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BatterySection from './components/BatterySection';
import FeaturesSection from './components/FeaturesSection';
import ProductsSection from './components/ProductsSection';
import DeliverySection from './components/DeliverySection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <BatterySection />
      <FeaturesSection />
      <ProductsSection />
      <DeliverySection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;