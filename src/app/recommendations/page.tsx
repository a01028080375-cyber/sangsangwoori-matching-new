export default function RecommendationsPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">자동 매칭 추천 목록</h1>
        <p className="text-xl text-gray-500 mb-8">점수 높은 순으로 추천된 일자리입니다.</p>

        {/* 추천 카드 자리 (기능 구현 예정) */}
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-8 flex items-center justify-between"
            >
              <div className="space-y-2">
                <div className="h-7 w-48 bg-gray-200 rounded animate-pulse" />
                <div className="h-5 w-32 bg-gray-100 rounded animate-pulse" />
              </div>
              <div className="text-4xl font-bold text-blue-600">—</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
