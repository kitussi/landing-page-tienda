import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <title>MARCA - Carteras de Cuero Artesanales y de Diseño</title>
      <meta name="description" content="Descubre colecciones exclusivas de carteras y bolsos de cuero hechos a mano. Diseño atemporal y elegancia para la mujer moderna." />
      
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <Footer />
    </>
  );
}

export default App;