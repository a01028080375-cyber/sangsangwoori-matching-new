const COLUMNS = [
  { label: '미매칭', color: 'bg-red-100 text-red-700 border-red-200' },
  { label: '매칭 대기', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { label: '배정 완료', color: 'bg-green-100 text-green-700 border-green-200' },
]

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">담당자 대시보드</h1>
        <p className="text-xl text-gray-500 mb-8">시니어 매칭 현황을 한눈에 확인하세요.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLUMNS.map(({ label, color }) => (
            <div key={label} className={`rounded-2xl border-2 p-6 ${color}`}>
              <h2 className="text-2xl font-bold mb-4">{label}</h2>
              {/* 카드 목록 자리 (기능 구현 예정) */}
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="h-5 w-32 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
