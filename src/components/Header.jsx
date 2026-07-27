// FR1(엑셀 업로드)과 로그인/로그아웃 진입점을 담는 헤더.
export default function Header({ onExcelUpload, disabled, user, onLoginClick, onLogoutClick }) {
  const handleExcelUpload = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    onExcelUpload?.(file)
  }

  return (
    <header className="flex items-center justify-between gap-4 border-b bg-white px-6 py-4">
      <h1 className="text-xl font-bold text-gray-900">우리 동네 카페 지도</h1>

      <div className="flex items-center gap-2">
        <label
          className={`cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 ${disabled ? 'pointer-events-none opacity-50' : ''}`}
        >
          엑셀 업로드
          <input
            type="file"
            accept=".xlsx"
            className="hidden"
            onChange={handleExcelUpload}
            disabled={disabled}
          />
        </label>

        {user ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">{user.email}</span>
            <button
              type="button"
              onClick={onLogoutClick}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              로그아웃
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onLoginClick}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            로그인
          </button>
        )}
      </div>
    </header>
  )
}
