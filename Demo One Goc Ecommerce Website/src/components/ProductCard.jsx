import { Link } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { formatPrice, discountPercent, truncate } from '../utils/formatters';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const discount = discountPercent(product.compareAtPrice, product.price);

  return (
    <div className="card group flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative overflow-hidden rounded-t-xl block">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.tags?.includes('new-arrival') && (
            <span className="inline-block rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold text-white">New</span>
          )}
          {product.tags?.includes('bestseller') && (
            <span className="inline-block rounded-full bg-accent-500 px-2.5 py-0.5 text-xs font-semibold text-white">Bestseller</span>
          )}
          {discount > 0 && (
            <span className="inline-block rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-semibold text-white">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4">
        <Link to={`/product/${product.id}`} className="hover:text-brand-600 transition-colors">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">{product.title}</h3>
        </Link>
        <p className="mt-1.5 text-xs text-gray-500 line-clamp-2 flex-1">
          {truncate(product.description, 90)}
        </p>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-base font-bold text-gray-900">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-gray-400 line-through">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={() => addItem(product)}
          className="btn-primary mt-3 w-full text-xs py-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
