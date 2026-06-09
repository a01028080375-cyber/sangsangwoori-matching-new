export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-lg p-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">시니어 프로필 등록</h1>
        <p className="text-xl text-gray-500 mb-8">일자리 매칭을 위한 기본 정보를 입력해 주세요.</p>

        <form className="space-y-6">
          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-2">이름</label>
            <input
              type="text"
              placeholder="홍길동"
              className="w-full border-2 border-gray-300 rounded-xl px-5 py-4 text-2xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-2">지역</label>
            <input
              type="text"
              placeholder="서울 강남구"
              className="w-full border-2 border-gray-300 rounded-xl px-5 py-4 text-2xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-2">희망 직종</label>
            <input
              type="text"
              placeholder="경비, 청소, 배달 등"
              className="w-full border-2 border-gray-300 rounded-xl px-5 py-4 text-2xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-2xl font-semibold text-gray-800 mb-2">경력 (년)</label>
            <input
              type="number"
              placeholder="0"
              min={0}
              className="w-full border-2 border-gray-300 rounded-xl px-5 py-4 text-2xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-2xl font-bold py-5 rounded-xl transition-colors"
          >
            등록하기
          </button>
        </form>
      </div>
    </main>
  )
}
