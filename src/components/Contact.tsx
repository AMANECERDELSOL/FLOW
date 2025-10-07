import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl md:text-5xl text-graphite mb-4">
              Contáctanos
            </h2>
            <div className="w-24 h-1 bg-orchid-deep mx-auto mb-6"></div>
            <p className="font-montserrat text-xl text-gray-600">
              Estamos aquí para ayudarte y responder todas tus consultas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-vibrant rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-lg text-graphite mb-2">
                    WhatsApp
                  </h3>
                  <p className="font-montserrat text-gray-600">
                    +54 9 11 1234-5678
                  </p>
                  <p className="font-montserrat text-sm text-gray-500 mt-1">
                    Respuesta inmediata y atención personalizada
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orchid-deep rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-lg text-graphite mb-2">
                    Email
                  </h3>
                  <p className="font-montserrat text-gray-600">
                    hola@lukaelegance.com
                  </p>
                  <p className="font-montserrat text-sm text-gray-500 mt-1">
                    Respuesta en menos de 24 horas
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-coral-intense rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-lg text-graphite mb-2">
                    Horario de Atención
                  </h3>
                  <p className="font-montserrat text-gray-600">
                    Lunes a Viernes: 9:00 - 18:00
                  </p>
                  <p className="font-montserrat text-gray-600">
                    Sábados: 10:00 - 14:00
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-vibrant rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-montserrat font-semibold text-lg text-graphite mb-2">
                    Ubicación
                  </h3>
                  <p className="font-montserrat text-gray-600">
                    Buenos Aires, Argentina
                  </p>
                  <p className="font-montserrat text-sm text-gray-500 mt-1">
                    Envíos a todo el país
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cream-light to-emerald-50 rounded-2xl p-8 shadow-lg">
              <h3 className="font-playfair text-2xl text-graphite mb-4">
                ¿Por qué elegirnos?
              </h3>
              <ul className="space-y-4 font-montserrat text-gray-700">
                <li className="flex items-start">
                  <span className="text-emerald-vibrant mr-2">✓</span>
                  <span>Asesoramiento personalizado para tu tipo de piel</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-vibrant mr-2">✓</span>
                  <span>Productos 100% naturales y efectivos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-vibrant mr-2">✓</span>
                  <span>Atención directa por WhatsApp</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-vibrant mr-2">✓</span>
                  <span>Envíos rápidos y seguros</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-vibrant mr-2">✓</span>
                  <span>Garantía de satisfacción</span>
                </li>
              </ul>

              <div className="mt-8">
                <a
                  href="https://wa.me/5491112345678?text=Hola!%20Me%20gustaría%20recibir%20más%20información"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 bg-emerald-vibrant text-white text-center font-montserrat font-semibold text-lg rounded-full hover:bg-emerald-600 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  Chatea con Nosotros
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
