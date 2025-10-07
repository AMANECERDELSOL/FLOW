import { X } from 'lucide-react';
import { Product, supabase } from '../lib/supabase';
import { useState, FormEvent } from 'react';

interface OrderModalProps {
  product: Product;
  onClose: () => void;
}

export default function OrderModal({ product, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: 1,
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('orders').insert({
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        product_id: product.id,
        product_name: product.name,
        product_price: product.price,
        quantity: formData.quantity,
        notes: formData.notes,
        status: 'pending',
      });

      if (error) throw error;

      const whatsappMessage = encodeURIComponent(
        `${product.whatsapp_tip}\n\n` +
        `📦 *Detalles del pedido:*\n` +
        `Producto: ${product.name}\n` +
        `Cantidad: ${formData.quantity}\n` +
        `Precio: $${(product.price * formData.quantity).toFixed(2)}\n\n` +
        `👤 *Datos del cliente:*\n` +
        `Nombre: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Teléfono: ${formData.phone}\n\n` +
        (formData.notes ? `📝 *Notas:* ${formData.notes}\n\n` : '') +
        `¿Te gustaría proceder con tu pedido? Estoy aquí para ayudarte 🌺`
      );

      const whatsappNumber = '5491112345678';
      window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Hubo un error al crear el pedido. Por favor intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center animate-fadeIn">
          <div className="w-16 h-16 bg-emerald-vibrant rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-playfair text-2xl text-graphite mb-2">
            ¡Pedido Enviado!
          </h3>
          <p className="font-montserrat text-gray-600">
            Abriendo WhatsApp para continuar con tu compra...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-md w-full my-8 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-graphite" />
        </button>

        <div className="p-8">
          <h3 className="font-playfair text-3xl text-graphite mb-2">
            Completar Pedido
          </h3>
          <p className="font-montserrat text-gray-600 mb-6">
            Completa tus datos y te contactaremos por WhatsApp
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-montserrat text-sm font-semibold text-graphite mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-vibrant focus:border-transparent outline-none font-montserrat"
                placeholder="María García"
              />
            </div>

            <div>
              <label className="block font-montserrat text-sm font-semibold text-graphite mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-vibrant focus:border-transparent outline-none font-montserrat"
                placeholder="maria@ejemplo.com"
              />
            </div>

            <div>
              <label className="block font-montserrat text-sm font-semibold text-graphite mb-2">
                Teléfono (WhatsApp) *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-vibrant focus:border-transparent outline-none font-montserrat"
                placeholder="+54 9 11 1234-5678"
              />
            </div>

            <div>
              <label className="block font-montserrat text-sm font-semibold text-graphite mb-2">
                Cantidad
              </label>
              <input
                type="number"
                min="1"
                required
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-vibrant focus:border-transparent outline-none font-montserrat"
              />
            </div>

            <div>
              <label className="block font-montserrat text-sm font-semibold text-graphite mb-2">
                Notas adicionales (opcional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-vibrant focus:border-transparent outline-none font-montserrat resize-none"
                placeholder="¿Alguna preferencia o pregunta?"
              />
            </div>

            <div className="bg-cream-light rounded-lg p-4">
              <div className="flex justify-between items-center font-montserrat">
                <span className="text-graphite">Subtotal:</span>
                <span className="text-xl font-bold text-emerald-vibrant">
                  ${(product.price * formData.quantity).toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-emerald-vibrant text-white font-montserrat font-semibold text-lg rounded-full hover:bg-emerald-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
            >
              {isSubmitting ? 'Procesando...' : 'Continuar por WhatsApp'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
