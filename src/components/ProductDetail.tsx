import { X, Check, MessageCircle } from 'lucide-react';
import { Product } from '../lib/supabase';
import { useState } from 'react';
import OrderModal from './OrderModal';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [showOrderModal, setShowOrderModal] = useState(false);

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl max-w-4xl w-full my-8 relative animate-fadeIn">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-graphite" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div>
              <div className="relative rounded-lg overflow-hidden mb-4">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
                {product.featured && (
                  <div className="absolute top-4 right-4 bg-coral-intense text-white px-3 py-1 rounded-full text-sm font-montserrat font-semibold">
                    Destacado
                  </div>
                )}
              </div>
              {product.gallery_images && product.gallery_images.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {product.gallery_images.slice(0, 3).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="font-playfair text-4xl text-graphite mb-2">
                  {product.name}
                </h2>
                <p className="font-montserrat text-lg text-gray-600">
                  {product.short_description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-b border-gray-200 py-4">
                <span className="font-montserrat text-4xl font-bold text-emerald-vibrant">
                  ${product.price.toFixed(2)}
                </span>
                {product.stock_status === 'in_stock' && (
                  <span className="text-emerald-vibrant font-montserrat text-sm flex items-center">
                    <Check className="w-5 h-5 mr-1" />
                    En Stock
                  </span>
                )}
                {product.stock_status === 'limited' && (
                  <span className="text-coral-intense font-montserrat text-sm font-semibold">
                    Últimas Unidades
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-montserrat font-semibold text-lg text-graphite mb-3">
                  Descripción
                </h3>
                <p className="font-montserrat text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.benefits && product.benefits.length > 0 && (
                <div>
                  <h3 className="font-montserrat font-semibold text-lg text-graphite mb-3">
                    Beneficios
                  </h3>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start font-montserrat text-gray-600">
                        <Check className="w-5 h-5 text-emerald-vibrant mr-2 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.usage_instructions && (
                <div>
                  <h3 className="font-montserrat font-semibold text-lg text-graphite mb-3">
                    Modo de Uso
                  </h3>
                  <p className="font-montserrat text-gray-600 leading-relaxed">
                    {product.usage_instructions}
                  </p>
                </div>
              )}

              <button
                onClick={() => setShowOrderModal(true)}
                className="w-full py-4 bg-emerald-vibrant text-white font-montserrat font-semibold text-lg rounded-full hover:bg-emerald-600 transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105 hover:shadow-xl"
              >
                <MessageCircle className="w-6 h-6" />
                <span>Iniciar Compra por WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showOrderModal && (
        <OrderModal
          product={product}
          onClose={() => setShowOrderModal(false)}
        />
      )}
    </>
  );
}
