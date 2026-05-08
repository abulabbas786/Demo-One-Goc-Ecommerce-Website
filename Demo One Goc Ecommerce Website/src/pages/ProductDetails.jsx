import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import ProductCard from '../components/ProductCard';
import QuantitySelector from '../components/QuantitySelector';
import { formatPrice, discountPercent } from '../utils/formatters';
import products from '../data/products.json';
import collections from '../data/collections.json';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-xl font-semibold text-gray-500">Product not found.</p>
        <Link to="/collections" className="mt-4 btn-primary text-sm">Browse Collections</Link>
      </div>
    );
  }

  const productCollections = collections.filter((c) => product.collectionIds?.includes(c.id));
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.collectionIds?.some((cid) => product.collectionIds?.includes(cid))
    )
    .slice(0, 4);

  const discount = discountPercent(product.compareAtPrice, product.price);

  function handleAddToCart() {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-1 flex-wrap">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span>/</span>
        <Link to="/collections" className="hover:text-brand-600">Collections</Link>
        {productCollections[0] && (
          <>
            <span>/</span>
            <Link to={`/collections?collection=${productCollections[0].handle}`} className="hover:text-brand-600">
              {productCollections[0].title}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-gray-800 truncate max-w-[200px]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-3">
          <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3]">
            <img
              src={product.images?.[activeImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-brand-500' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {product.tags?.map((tag) => (
              <span key={tag} className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif leading-tight">
            {product.title}
          </h1>

          {/* Collections */}
          <div className="mt-2 flex flex-wrap gap-1">
            {productCollections.map((col) => (
              <Link
                key={col.id}
                to={`/collections?collection=${col.handle}`}
                className="text-xs font-medium text-brand-600 hover:text-brand-700 hover:underline"
              >
                {col.title}
              </Link>
            ))}
          </div>

          {/* Price */}
          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-gray-900">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.compareAtPrice)}</span>
                {discount > 0 && (
                  <span className="inline-block rounded-full bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-0.5">
                    Save {discount}%
                  </span>
                )}
              </>
            )}
          </div>

          {/* Inventory notice */}
          {product.inventory != null && product.inventory < 20 && (
            <p className="mt-2 text-xs font-medium text-amber-600">
              ⚠ Only {product.inventory} left in stock!
            </p>
          )}

          {/* Description */}
          <p className="mt-5 text-sm text-gray-600 leading-relaxed">{product.description}</p>

          {/* Quantity + Add to cart */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-medium text-gray-700">Qty:</span>
              <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.inventory ?? 99} />
            </div>
            <button
              onClick={handleAddToCart}
              className={`btn-primary w-full sm:w-auto px-8 py-3 text-base transition-all ${
                added ? 'bg-green-600 hover:bg-green-700' : ''
              }`}
            >
              {added ? (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Added to Cart!
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
            <Link to="/cart" className="btn-secondary w-full sm:w-auto px-8 py-3 text-base text-center block sm:inline-flex">
              View Cart
            </Link>
          </div>

          {/* Shipping info */}
          <div className="mt-8 rounded-xl bg-green-50 border border-green-100 p-4 text-sm text-green-700 flex items-start gap-2">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Free shipping on all orders over $35. Ships within 2–4 business days.
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 font-serif mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
