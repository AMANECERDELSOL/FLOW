import { Heart, Leaf, Sparkles } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-emerald-50 to-cream-light">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl text-graphite mb-4">
              Nuestra Historia
            </h2>
            <div className="w-24 h-1 bg-emerald-vibrant mx-auto mb-6"></div>
            <p className="font-montserrat text-xl text-gray-600 leading-relaxed">
              Luka Natural Elegance nace de la pasión por fusionar la elegancia de la naturaleza con la innovación del presente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-emerald-vibrant rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-playfair text-2xl text-graphite mb-3">
                100% Natural
              </h3>
              <p className="font-montserrat text-gray-600">
                Ingredientes cuidadosamente seleccionados de la naturaleza para cuidar tu piel
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-orchid-deep rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-playfair text-2xl text-graphite mb-3">
                Con Amor
              </h3>
              <p className="font-montserrat text-gray-600">
                Cada producto es creado con dedicación y atención personalizada
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-coral-intense rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-playfair text-2xl text-graphite mb-3">
                Resultados
              </h3>
              <p className="font-montserrat text-gray-600">
                Fórmulas efectivas que realzan tu belleza natural desde el primer uso
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <p className="font-montserrat text-lg text-gray-700 leading-relaxed mb-6">
              En <span className="font-semibold text-emerald-vibrant">Luka Natural Elegance</span>, creemos que la verdadera belleza surge cuando respetamos nuestra esencia natural. Por eso, cada uno de nuestros productos está formulado con ingredientes de origen natural, combinando la sabiduría ancestral con la ciencia moderna.
            </p>
            <p className="font-montserrat text-lg text-gray-700 leading-relaxed">
              Nuestro compromiso va más allá de crear productos excepcionales: queremos acompañarte en tu viaje hacia el bienestar, ofreciéndote una atención personalizada que hace de cada compra una experiencia única y especial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
