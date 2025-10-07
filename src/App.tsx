import { useState } from 'react';
import WelcomeScene from './components/WelcomeScene';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  if (showWelcome) {
    return <WelcomeScene onEnter={() => setShowWelcome(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductGrid />
      <AboutUs />
      <Contact />

      <footer className="bg-graphite text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="font-playfair text-2xl mb-4">Luka Natural Elegance</h3>
              <p className="font-montserrat text-gray-300">
                La elegancia es el reflejo de tu naturaleza
              </p>
            </div>
            <div>
              <h4 className="font-montserrat font-semibold text-lg mb-4">Contacto</h4>
              <p className="font-montserrat text-gray-300">
                WhatsApp: +54 9 11 1234-5678<br />
                Email: hola@lukaelegance.com
              </p>
            </div>
            <div>
              <h4 className="font-montserrat font-semibold text-lg mb-4">Horarios</h4>
              <p className="font-montserrat text-gray-300">
                Lunes a Viernes: 9:00 - 18:00<br />
                Sábados: 10:00 - 14:00
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center font-montserrat text-gray-400">
            <p>© 2025 Luka Natural Elegance. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
