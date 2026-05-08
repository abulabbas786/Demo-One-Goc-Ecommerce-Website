import collections from '../data/collections.json';

const PRICE_RANGES = [
  { label: 'All prices', min: 0, max: Infinity },
  { label: 'Under $12', min: 0, max: 12 },
  { label: '$12 – $18', min: 12, max: 18 },
  { label: '$18 – $25', min: 18, max: 25 },
  { label: 'Over $25', min: 25, max: Infinity },
];

export default function Filters({ filters, onChange }) {
  const { collection, priceRange, tag } = filters;

  function setCollection(val) { onChange({ ...filters, collection: val }); }
  function setPriceRange(val) { onChange({ ...filters, priceRange: val }); }
  function setTag(val) { onChange({ ...filters, tag: val === tag ? '' : val }); }

  return (
    <aside className="space-y-6">
      {/* Collections */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Collection</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setCollection('')}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                !collection ? 'bg-brand-50 text-brand-700 font-medium' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              All Collections
            </button>
          </li>
          {collections.map((col) => (
            <li key={col.id}>
              <button
                onClick={() => setCollection(collection === col.handle ? '' : col.handle)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  collection === col.handle
                    ? 'bg-brand-50 text-brand-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {col.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price range */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Price</h3>
        <ul className="space-y-1">
          {PRICE_RANGES.map((r) => {
            const key = `${r.min}-${r.max}`;
            const selected = priceRange === key;
            return (
              <li key={key}>
                <button
                  onClick={() => setPriceRange(selected ? '' : key)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    selected ? 'bg-brand-50 text-brand-700 font-medium' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {r.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Tags */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {['bestseller', 'new-arrival', 'classic', 'fiction', 'science'].map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                tag === t
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-brand-400 hover:text-brand-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Clear */}
      {(collection || priceRange || tag) && (
        <button
          onClick={() => onChange({ collection: '', priceRange: '', tag: '' })}
          className="text-sm text-brand-600 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </aside>
  );
}
