// FR2: 좌표를 찾지 못한 카페를 화면에 안내하는 목록.
export default function NotFoundList({ cafes }) {
  if (!cafes || cafes.length === 0) return null

  return (
    <section className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
      <h2 className="mb-2 text-sm font-semibold text-amber-800">
        좌표를 찾지 못한 카페 ({cafes.length}개)
      </h2>
      <ul className="space-y-1">
        {cafes.map((cafe) => (
          <li key={cafe.id} className="text-sm text-amber-700">
            {cafe.cafe_name} — {cafe.cafe_address}
          </li>
        ))}
      </ul>
    </section>
  )
}
