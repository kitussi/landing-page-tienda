import React from 'react';
import { motion } from 'framer-motion'; // Importamos motion
import './FeaturedProducts.css';

import cartera1 from '../assets/cartera1.png';
import cartera2 from '../assets/cartera2.png';
import cartera3 from '../assets/cartera3.png';

function FeaturedProducts() {
  return (
    <motion.section 
      className="featured-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h2>Colección Destacada</h2>
       <div className="products-container">
        {/* Añadimos motion y whileHover a cada tarjeta */}
        <motion.div className="product-card" whileHover={{ scale: 1.05, y: -5 }}>
          <img src={cartera1} alt="Cartera Clásica Negra" />
          <h3>Cartera Clásica</h3>
          <p>Cuero Genuino</p>
        </motion.div>
        <motion.div className="product-card" whileHover={{ scale: 1.05, y: -5 }}>
          <img src={cartera2} alt="Bolso Tote Crema" />
          <h3>Bolso Tote</h3>
          <p>Diseño Versátil</p>
        </motion.div>
        <motion.div className="product-card" whileHover={{ scale: 1.05, y: -5 }}>
          <img src={cartera3} alt="Bolso de Hombro Marrón" />
          <h3>Bolso de Hombro</h3>
          <p>Estilo Compacto</p>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default FeaturedProducts;
