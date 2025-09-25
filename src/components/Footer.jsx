import React from 'react';
import { FaShoppingBag, FaInstagram } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-socials">
        <a href="https://URL-DE-TIENDANUBE.com" target="_blank" rel="noopener noreferrer" aria-label="Tienda">
          <FaShoppingBag />
        </a>
        <a href="https://instagram.com/TU-USUARIO" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram />
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} MARCA. Todos los derechos reservados.</p>
    </footer>
  );
}

export default Footer;