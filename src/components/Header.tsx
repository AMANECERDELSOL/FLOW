import { ShoppingBag } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-8 h-8 text-orchid-deep" />
            <h1 className="font-playfair text-2xl md:text-3xl text-graphite">
              Luka Natural Elegance
            </h1>
          </div>
          <nav className="hidden md:flex space-x-6 font-montserrat">
            <a href="#productos" className="text-graphite hover:text-emerald-vibrant transition-colors">
              Productos
            </a>
            <a href="#nosotros" className="text-graphite hover:text-emerald-vibrant transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-graphite hover:text-emerald-vibrant transition-colors">
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
