import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import products from '../data/products.json';
import collections from '../data/collections.json';

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
];

function parsePriceRange(str) {
  if (!str) return null;
  const [min, max] = str.split('-').map(Number);
  return { min, max: max === Infinity || isNaN(max) ? Infinity : max };
}

export default function Collections() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    collection: searchParams.get('collection') || '',
    priceRange: '',
    tag: searchParams.get('tag') || '',
  });

  // Sync URL params into filters on mount / param change
  useEffect(() => {
    setFilters((f) => ({
      ...f,
      collection: searchParams.get('collection') || '',
      tag: searchParams.get('tag') || '',
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()]);

  function handleFiltersChange(newFilters) {
    setFilters(newFilters);
    const params = {};
    if (newFilters.collection) params.collection = newFilters.collection;
    if (newFilters.tag) params.tag = newFilters.tag;
    setSearchParams(params, { replace: true });
  }

  const filtered = useMemo(() => {
    let list = [...products];

    // Collection filter
    if (filters.collection) {
      const col = collections.find((c) => c.handle === filters.collection);
      if (col) list = list.filter((p) => p.collectionIds?.includes(col.id));
    }

    // Tag filter
    if (filters.tag) {
      list = list.filter((p) => p.tags?.includes(filters.tag));
    }

    // Price range filter
    if (filters.priceRange) {
      const range = parsePriceRange(filters.priceRange);
      if (range) list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }

    // Sort
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [filters, sort]);

  const currentCollectionTitle = filters.collection
    ? collections.find((c) => c.handle === filters.collection)?.title
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif">
          {currentCollectionTitle || 'All Books'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? 'title' : 'titles'} found
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar: desktop */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <Filters filters={filters} onChange={handleFiltersChange} />
        </aside>

        {/* Mobile: filter toggle + sort bar */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3 mb-6">
            {/* Mobile filter button */}
            <button
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden btn-secondary text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 000 2h18a1 1 0 000-2H3zM6 10a1 1 0 000 2h12a1 1 0 000-2H6zM9 16a1 1 0 000 2h6a1 1 0 000-2H9z" />
              </svg>
              Filters
            </button>

            {/* Sort */}
            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="sort" className="text-sm text-gray-500 hidden sm:inline">Sort by:</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input py-2 text-sm w-auto pr-8"
                style={{ width: 'auto' }}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-medium text-gray-500">No books found</p>
              <p className="text-sm mt-1">Try adjusting or clearing your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-50 lg:hidden"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-xl flex flex-col lg:hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <span className="font-semibold text-gray-900">Filters</span>
              <button onClick={() => setFiltersOpen(false)} className="btn-ghost p-1.5 rounded-lg">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <Filters filters={filters} onChange={(f) => { handleFiltersChange(f); setFiltersOpen(false); }} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
