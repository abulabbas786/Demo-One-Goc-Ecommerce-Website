import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import CollectionCard from '../components/CollectionCard';
import ProductCard from '../components/ProductCard';
import collections from '../data/collections.json';
import products from '../data/products.json';

const bestSellers = products.filter((p) => p.tags?.includes('bestseller')).slice(0, 4);
const newArrivals = products.filter((p) => p.tags?.includes('new-arrival')).slice(0, 4);
const featuredCollections = collections.slice(0, 6);

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Featured Collections */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif">Featured Collections</h2>
              <p className="mt-1 text-sm text-gray-500">Browse our curated categories</p>
            </div>
            <Link to="/collections" className="text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline hidden sm:inline-flex items-center gap-1">
              View all
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCollections.map((col) => (
              <CollectionCard key={col.id} collection={col} />
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link to="/collections" className="btn-secondary text-sm">View all collections</Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif">Bestsellers</h2>
              <p className="mt-1 text-sm text-gray-500">What readers are buying right now</p>
            </div>
            <Link to="/collections?tag=bestseller" className="text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline hidden sm:inline-flex items-center gap-1">
              See more
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12 bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            🎉 Free Shipping on Orders Over $35
          </h2>
          <p className="mt-2 text-white/80 text-sm">Plus, members get exclusive early access to new releases.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/collections" className="btn-primary bg-white text-amber-700 hover:bg-amber-50 text-sm">
              Start Shopping
            </Link>
            <Link to="/auth" className="btn-secondary border-white/40 bg-white/20 text-white hover:bg-white/30 text-sm">
              Join for Free
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-serif">New Arrivals</h2>
              <p className="mt-1 text-sm text-gray-500">Fresh additions this season</p>
            </div>
            <Link to="/collections?tag=new-arrival" className="text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline hidden sm:inline-flex items-center gap-1">
              See more
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Second promo banner */}
      <section className="py-16 bg-brand-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-300">Reading Culture</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold font-serif leading-snug">
                Building a library<br />one great book at a time.
              </h2>
              <p className="mt-3 text-brand-200 text-sm leading-relaxed">
                Every purchase supports independent publishing. Our curated catalog ensures every title deserves a place on your shelf.
              </p>
              <Link to="/collections" className="btn-primary mt-6 inline-flex bg-white text-brand-700 hover:bg-brand-50">
                Explore the Catalog
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {collections.slice(6, 10).map((col) => (
                <CollectionCard key={col.id} collection={col} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
