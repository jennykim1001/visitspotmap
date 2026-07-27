export default function CafeCard({ cafe, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(cafe)}
      className="flex w-full flex-col items-start gap-1 rounded-lg border border-gray-200 bg-white p-4 text-left shadow-sm hover:border-gray-300 hover:shadow"
    >
      <div className="flex w-full items-center justify-between">
        <h4 className="font-medium text-gray-900">{cafe.cafe_name}</h4>
        {cafe.visited && (
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
            방문함
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500">{cafe.cafe_address}</p>
      <span className="text-xs text-gray-400">{cafe.category}</span>
      {cafe.comment && (
        <p className="mt-1 text-sm text-gray-600">"{cafe.comment}"</p>
      )}
    </button>
  )
}
