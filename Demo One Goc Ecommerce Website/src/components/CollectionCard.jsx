import { Link } from 'react-router-dom';

export default function CollectionCard({ collection }) {
  return (
    <Link
      to={`/collections?collection=${collection.handle}`}
      className="group relative overflow-hidden rounded-2xl block aspect-[4/3] bg-gray-900"
    >
      {/* Background image */}
      <img
        src={collection.image}
        alt={collection.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-70"
        loading="lazy"
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-base font-bold text-white leading-tight">{collection.title}</h3>
        <p className="mt-1 text-xs text-gray-300 line-clamp-2 leading-relaxed hidden sm:block">
          {collection.description}
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-300 group-hover:text-white transition-colors">
          Shop collection
          <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
