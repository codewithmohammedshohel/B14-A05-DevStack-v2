export default function YourStack({ stack, onRemove, onRemoveAll }) {
  const count = stack.length;
  const label = count === 1 ? 'Technology Selected' : 'Technologies Selected';

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900">Your Stack</h3>
      <p className="text-sm text-gray-500 mt-0.5">
        {count === 0 ? 'No technologies selected yet.' : `${count} ${label}`}
      </p>

      {count === 0 ? (
        <div className="mt-4 border border-dashed border-gray-200 rounded-xl py-10 text-center text-gray-400 text-sm">
          Your stack is empty.
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {stack.map((tech) => (
            <li
              key={tech.id}
              className="flex items-center gap-3 border border-gray-100 rounded-xl p-3"
            >
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden shrink-0">
                <img src={tech.icon} alt={tech.name} className="w-6 h-6 object-contain" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">{tech.name}</p>
                <p className="text-xs text-gray-500 truncate">{tech.category}</p>
              </div>
              <button
                onClick={() => onRemove(tech.id)}
                aria-label={`Remove ${tech.name}`}
                className="text-gray-400 hover:text-red-500 text-lg leading-none px-1"
                title="Remove"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {count > 0 && (
        <button
          onClick={onRemoveAll}
          className="mt-4 w-full py-2.5 rounded-xl font-semibold text-sm text-red-500 border border-red-200 bg-white hover:bg-red-50 transition"
        >
          Remove All
        </button>
      )}
    </div>
  );
}
