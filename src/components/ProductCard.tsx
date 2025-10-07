import { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <div
      onClick={() => onSelect(product)}
      className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.featured && (
          <div className="absolute top-4 right-4 bg-coral-intense text-white px-3 py-1 rounded-full text-sm font-montserrat font-semibold">
            Destacado
          </div>
        )}
        {product.stock_status === 'limited' && (
          <div className="absolute top-4 left-4 bg-orchid-deep text-white px-3 py-1 rounded-full text-sm font-montserrat font-semibold">
            Últimas Unidades
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-playfair text-xl text-graphite mb-2 group-hover:text-emerald-vibrant transition-colors">
          {product.name}
        </h3>
        <p className="font-montserrat text-sm text-gray-600 mb-4 line-clamp-2">
          {product.short_description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-montserrat text-2xl font-bold text-emerald-vibrant">
            ${product.price.toFixed(2)}
          </span>
          <button className="px-4 py-2 bg-orchid-deep text-white rounded-full font-montserrat text-sm font-semibold hover:bg-orchid-700 transition-colors">
            Ver Detalles
          </button>
        </div>
      </div>
    </div>
  );
}
