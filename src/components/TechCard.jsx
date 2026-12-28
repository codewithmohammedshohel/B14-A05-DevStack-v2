const badgeColors = {
  Popular: 'bg-blue-50 text-blue-600',
  Versatile: 'bg-green-50 text-green-600',
  Fast: 'bg-orange-50 text-orange-600',
  'Full-Stack': 'bg-purple-50 text-purple-600',
  Standard: 'bg-green-50 text-green-600',
  Minimal: 'bg-gray-100 text-gray-600',
  'Top SQL': 'bg-blue-50 text-blue-600',
  Cache: 'bg-orange-50 text-orange-600',
  NoSQL: 'bg-green-50 text-green-600',
  Ubiquitous: 'bg-yellow-50 text-yellow-700',
  Essential: 'bg-blue-50 text-blue-600',
  Robust: 'bg-blue-50 text-blue-600',
  Modern: 'bg-blue-50 text-blue-600',
  Containers: 'bg-blue-50 text-blue-600',
};

export default function TechCard({ tech, isAdded, onAdd }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
          <img src={tech.icon} alt={tech.name} className="w-8 h-8 object-contain" />
        </div>
        {tech.badge && (
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              badgeColors[tech.badge] || 'bg-gray-100 text-gray-600'
            }`}
          >
            {tech.badge}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-gray-900">{tech.name}</h3>
      <p className="text-sm text-gray-600 flex-1">{tech.description}</p>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
          {tech.category}
        </span>
        <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
          {tech.difficulty}
        </span>
        <span className="flex items-center gap-1 text-gray-700 font-medium">
          <span className="text-yellow-400">★</span> {tech.rating}
        </span>
      </div>

      <button
        onClick={() => onAdd(tech)}
        disabled={isAdded}
        className={`mt-1 w-full py-2.5 rounded-xl font-semibold text-sm transition ${
          isAdded
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'brand-gradient text-white hover:opacity-90 shadow-sm'
        }`}
      >
        {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
      </button>
    </div>
  );
}
