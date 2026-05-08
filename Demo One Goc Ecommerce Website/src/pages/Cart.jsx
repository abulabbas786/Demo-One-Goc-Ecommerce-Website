import { Link } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import QuantitySelector from '../components/QuantitySelector';
import { formatPrice } from '../utils/formatters';

export default function Cart() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  const shipping = subtotal >= 35 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-5 text-center px-4">
        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
          <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
          <p className="mt-1 text-sm text-gray-400">Add some books to get started.</p>
        </div>
        <Link to="/collections" className="btn-primary">Browse Collections</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif mb-8">
        Shopping Cart
        <span className="ml-2 text-base font-normal text-gray-400">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Item list */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card flex gap-4 p-4">
              <Link to={`/product/${item.id}`} className="flex-shrink-0">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-20 h-24 object-cover rounded-lg"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/product/${item.id}`}
                      className="text-sm font-semibold text-gray-900 hover:text-brand-600 transition-colors line-clamp-2"
                    >
                      {item.title}
                    </Link>
                    <p className="text-sm font-bold text-gray-900 mt-1">{formatPrice(item.price)}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1 flex-shrink-0"
                    aria-label="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between flex-wrap gap-2 pt-3">
                  <QuantitySelector
                    quantity={item.quantity}
                    onChange={(q) => updateQuantity(item.id, q)}
                    min={1}
                    max={item.inventory ?? 99}
                  />
                  <span className="text-sm font-bold text-gray-800">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <Link to="/collections" className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 hover:underline mt-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Continue shopping
          </Link>
        </div>

        {/* Order summary */}
        <aside className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600 font-medium">Free</span> : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">Add {formatPrice(35 - subtotal)} more for free shipping.</p>
              )}
              <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary w-full mt-5 py-3 text-center text-base">
              Proceed to Checkout
            </Link>
            <p className="mt-3 text-xs text-center text-gray-400">Secure checkout powered by SSL encryption</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
