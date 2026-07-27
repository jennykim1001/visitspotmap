// FR5: 로그인한 사용자가 방문 체크(visited=true)한 카페만 모아보는 사이드 목록.
// 엑셀 업로드 여부와 무관하게, 로그인만 되어 있으면 보인다.
export default function VisitedCafeList({ user, cafes, loading, error, onSelectCafe }) {
  if (!user) {
    return (
      <section className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="mb-2 text-sm font-semibold text-gray-700">방문한 카페</h2>
        <p className="text-sm text-gray-500">로그인하면 방문한 카페를 모아볼 수 있어요.</p>
      </section>
    )
  }

  return (
    <section className="rounded-lg border border-gray-200 bg-white p-4">
      <h2 className="mb-3 text-sm font-semibold text-gray-700">방문한 카페</h2>

      {loading && <p className="text-sm text-gray-400">불러오는 중...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && !error && cafes.length === 0 && (
        <p className="text-sm text-gray-500">아직 방문 체크한 카페가 없어요.</p>
      )}

      <ul className="space-y-2">
        {cafes.map((cafe) => (
          <li key={`${cafe.place_name}__${cafe.address}`}>
            <button
              type="button"
              onClick={() => onSelectCafe?.(cafe)}
              className="w-full rounded-md border border-gray-200 p-3 text-left hover:border-gray-300 hover:bg-gray-50"
            >
              <p className="font-medium text-gray-900">{cafe.place_name}</p>
              <p className="text-sm text-gray-500">{cafe.address}</p>
              {cafe.impression && (
                <p className="mt-1 text-sm text-gray-600">"{cafe.impression}"</p>
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
