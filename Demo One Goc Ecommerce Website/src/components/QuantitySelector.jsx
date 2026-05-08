export default function QuantitySelector({ quantity, onChange, min = 1, max = 99 }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-gray-200 overflow-hidden">
      <button
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-lg leading-none"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="px-4 py-1.5 text-sm font-semibold text-gray-900 border-x border-gray-200 min-w-[2.5rem] text-center">
        {quantity}
      </span>
      <button
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-lg leading-none"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
