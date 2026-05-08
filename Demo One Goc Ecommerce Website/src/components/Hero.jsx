import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 text-white">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-36">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-5">
              Spring 2026 Collection
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif leading-tight">
              Stories That<br />
              <span className="text-accent-400">Change Lives.</span>
            </h1>
            <p className="mt-5 text-lg text-brand-200 max-w-md leading-relaxed">
              Discover over 30 hand-curated titles across 15 collections — from timeless classics
              to the latest bestsellers. Free shipping on orders over $35.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/collections" className="btn-primary bg-white text-brand-700 hover:bg-brand-50">
                Shop Now
              </Link>
              <Link to="/collections?tag=new-arrival" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
                New Arrivals
              </Link>
            </div>
            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
              {[
                { label: 'Titles', value: '30+' },
                { label: 'Collections', value: '15' },
                { label: 'Happy Readers', value: '10K+' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-white">{s.value}</p>
                  <p className="text-sm text-brand-300 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stacked book images */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-72 h-80">
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80"
                alt="Featured book"
                className="absolute top-0 left-0 w-48 h-64 object-cover rounded-2xl shadow-2xl rotate-[-6deg]"
              />
              <img
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80"
                alt="Featured book 2"
                className="absolute top-8 left-16 w-48 h-64 object-cover rounded-2xl shadow-2xl"
              />
              <img
                src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80"
                alt="Featured book 3"
                className="absolute top-4 left-32 w-48 h-64 object-cover rounded-2xl shadow-2xl rotate-[6deg]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
