import CafeCard from './CafeCard.jsx'

// FR5: 방문한 카페 모아보기 화면에서는 이 목록을 fetchVisitedCafes() 결과로 채우고
// 여기서는 지도용 전체 카페 목록을 그대로 카드로 보여준다.
export default function CafeList({ cafes, onSelectCafe }) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 text-sm font-semibold text-gray-700">카페 목록</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cafes.map((cafe) => (
          <CafeCard key={cafe.id} cafe={cafe} onSelect={onSelectCafe} />
        ))}
      </div>
    </section>
  )
}
