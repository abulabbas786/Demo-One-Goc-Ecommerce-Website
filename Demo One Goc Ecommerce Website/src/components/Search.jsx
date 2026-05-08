import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products.json';
import { formatPrice } from '../utils/formatters';

export default function Search({ onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const q = query.toLowerCase().trim();
    if (!q) { setResults([]); return; }
    const filtered = products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.includes(q))
    ).slice(0, 6);
    setResults(filtered);
  }, [query]);

  return (
    <div className="relative mx-auto max-w-2xl">
      <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 shadow-sm">
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books, authors, or topics…"
          className="flex-1 text-sm bg-transparent outline-none placeholder-gray-400 text-gray-900"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        {onClose && (
          <button onClick={onClose} className="ml-1 text-xs text-gray-400 hover:text-gray-600 border border-gray-200 rounded px-1.5 py-0.5">
            Esc
          </button>
        )}
      </div>

      {/* Results dropdown */}
      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 rounded-xl bg-white shadow-xl ring-1 ring-gray-100 overflow-hidden z-50">
          {results.map((p) => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
            >
              <img src={p.images?.[0]} alt={p.title} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{p.title}</p>
                <p className="text-xs text-gray-400">{formatPrice(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {query && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 rounded-xl bg-white shadow-xl ring-1 ring-gray-100 px-4 py-4 text-sm text-gray-400 text-center z-50">
          No results for &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}
