// src/components/WorkCard.jsx
// Displays a portfolio entry with equipment name, problem, repair work, status,
// and equipment image.
// Requirements: 5.2, 5.3, 5.7

function WorkCard({
  id,
  equipmentName,
  problemIdentified,
  repairWorkDone,
  finalStatus,
  image,
  beforeImage,
  afterImage,
  category,
  onClick,
}) {
  // Use the single image field, or fall back to beforeImage for backwards compatibility
  const displayImage = image || beforeImage || '';

  return (
    <article
      className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 cursor-pointer transition-all duration-200"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.(e);
        }
      }}
      aria-label={`View details for ${equipmentName}`}
    >
      {/* Equipment Image */}
      <div className="mb-4">
        <div className="aspect-[4/3] bg-gray-100 rounded-md flex items-center justify-center overflow-hidden border border-gray-200">
          {displayImage ? (
            <img
              src={displayImage}
              alt={`${equipmentName} - laboratory equipment`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <PlaceholderIcon />
          )}
        </div>
      </div>

      {/* Equipment Name */}
      <h3 className="text-lg font-bold text-dark-blue mb-2 line-clamp-1">
        {equipmentName}
      </h3>

      {/* Category Badge */}
      <span className="inline-block text-xs font-medium bg-dark-blue/10 text-dark-blue px-2 py-0.5 rounded mb-3">
        {category}
      </span>

      {/* Problem Identified */}
      <div className="mb-2">
        <p className="text-xs font-semibold text-grey uppercase tracking-wide mb-0.5">Problem</p>
        <p className="text-sm text-gray-700 line-clamp-2">{problemIdentified}</p>
      </div>

      {/* Repair Work Done */}
      <div className="mb-2">
        <p className="text-xs font-semibold text-grey uppercase tracking-wide mb-0.5">Repair Work</p>
        <p className="text-sm text-gray-700 line-clamp-2">{repairWorkDone}</p>
      </div>

      {/* Final Status */}
      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" aria-hidden="true"></span>
        <p className="text-sm font-medium text-green-700">{finalStatus}</p>
      </div>
    </article>
  );
}

function PlaceholderIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-8 h-8 text-gray-300"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default WorkCard;
