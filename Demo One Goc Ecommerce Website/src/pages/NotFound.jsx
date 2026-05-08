import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-black text-brand-100 font-serif select-none">404</p>
      <h1 className="mt-2 text-2xl font-extrabold text-gray-900">Page Not Found</h1>
      <p className="mt-2 text-sm text-gray-500 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <Link to="/" className="btn-primary">Go Home</Link>
        <Link to="/collections" className="btn-secondary">Browse Books</Link>
      </div>
    </div>
  );
}
