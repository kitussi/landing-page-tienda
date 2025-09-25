import React from 'react';
import { FaShoppingBag, FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion'; // Importamos motion
import './Hero.css';
import heroVideo from '../assets/hero-video.mp4';

// Creamos un objeto con las variantes de la animación para el contenedor
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Crea un retraso entre la animación de cada hijo
    },
  },
};

// Variantes para los elementos hijos (título, p, botones)
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};


function Hero() {
  return (
    <section className="hero-container">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={heroVideo} type="video/mp4" />
      </video>
      {/* Convertimos el div en un componente de motion y le pasamos las variantes */}
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants}>Elegancia Atemporal</motion.h1>
        <motion.p variants={itemVariants}>Diseño y artesanía en cada detalle.</motion.p>
        <motion.div className="hero-buttons" variants={itemVariants}>
          <a href="https://URL-DE-TIENDANUBE.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <FaShoppingBag /> Ver Tienda
          </a>
          <a href="https://instagram.com/TU-USUARIO" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FaInstagram /> Seguir en Instagram
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;