import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { useAuth } from '../store/AuthContext';
import Search from './Search';
import collections from '../data/collections.json';

export default function Header() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const collectionsRef = useRef(null);
  const userMenuRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handler(e) {
      if (collectionsRef.current && !collectionsRef.current.contains(e.target)) {
        setCollectionsOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Collections', to: '/collections' },
  ];

  // Show up to 6 collection quick-links in nav (remaining in dropdown)
  const navCollections = collections.slice(0, 6);

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <span className="text-xl font-extrabold tracking-tight text-brand-700 font-serif">
                Rizvi Publish Co Ltd.
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}

              {/* Collections mega-link */}
              <div className="relative" ref={collectionsRef}>
                <button
                  onClick={() => setCollectionsOpen((o) => !o)}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                  Browse
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {collectionsOpen && (
                  <div className="absolute top-full left-0 mt-1 w-64 rounded-xl bg-white shadow-xl ring-1 ring-gray-100 p-2 z-50">
                    {navCollections.map((col) => (
                      <Link
                        key={col.id}
                        to={`/collections?collection=${col.handle}`}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                        onClick={() => setCollectionsOpen(false)}
                      >
                        <img
                          src={col.image}
                          alt={col.title}
                          className="w-8 h-8 rounded-md object-cover flex-shrink-0"
                        />
                        {col.title}
                      </Link>
                    ))}
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <Link
                        to="/collections"
                        className="block px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                        onClick={() => setCollectionsOpen(false)}
                      >
                        View all collections →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen((o) => !o)}
                className="btn-ghost p-2 rounded-lg"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Account */}
              <div className="relative hidden md:block" ref={userMenuRef}>
                <button
                  onClick={() => {
                    if (!user) navigate('/auth');
                    else setUserMenuOpen((o) => !o);
                  }}
                  className="btn-ghost p-2 rounded-lg"
                  aria-label="Account"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                {userMenuOpen && user && (
                  <div className="absolute right-0 mt-1 w-52 rounded-xl bg-white shadow-xl ring-1 ring-gray-100 p-2 z-50">
                    <p className="px-3 py-1.5 text-xs text-gray-400 font-medium truncate">{user.email}</p>
                    <Link
                      to="/cart"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      My Cart
                    </Link>
                    <button
                      onClick={() => { logout(); setUserMenuOpen(false); navigate('/'); }}
                      className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link to="/cart" className="btn-ghost relative p-2 rounded-lg" aria-label="Cart">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {itemCount > 0 && (
                  <span className="badge absolute -top-1 -right-1 w-5 h-5 text-xs">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>

              {/* Mobile hamburger */}
              <button
                className="md:hidden btn-ghost p-2 rounded-lg"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Open menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 sm:px-6 lg:px-8">
            <Search onClose={() => setSearchOpen(false)} />
          </div>
        )}
      </header>

      {/* Mobile slide-out menu */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-50 md:hidden"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl flex flex-col md:hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <span className="text-lg font-extrabold text-brand-700 font-serif">Rizvi Publish Co Ltd.</span>
              <button onClick={() => setMenuOpen(false)} className="btn-ghost p-1.5 rounded-lg">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              <NavLink to="/" end onClick={() => setMenuOpen(false)} className={({ isActive }) => `block px-4 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50'}`}>Home</NavLink>
              <NavLink to="/collections" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block px-4 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50'}`}>All Collections</NavLink>
              <NavLink to="/cart" onClick={() => setMenuOpen(false)} className={({ isActive }) => `block px-4 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50'}`}>Cart {itemCount > 0 && <span className="ml-1 bg-brand-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{itemCount}</span>}</NavLink>
              <div className="pt-2 pb-1 px-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Collections</p>
              </div>
              {collections.slice(0, 10).map((col) => (
                <NavLink key={col.id} to={`/collections?collection=${col.handle}`} onClick={() => setMenuOpen(false)} className="block px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                  {col.title}
                </NavLink>
              ))}
            </nav>
            <div className="px-3 py-4 border-t border-gray-100 space-y-1">
              {user ? (
                <>
                  <p className="px-4 py-2 text-xs text-gray-400 truncate">{user.name}</p>
                  <button onClick={() => { logout(); setMenuOpen(false); navigate('/'); }} className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50">Sign Out</button>
                </>
              ) : (
                <NavLink to="/auth" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-brand-600 hover:bg-brand-50">Sign In / Sign Up</NavLink>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
