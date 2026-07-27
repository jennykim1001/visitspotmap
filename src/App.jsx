import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import MapView from './components/MapView.jsx'
import CafeDetailPanel from './components/CafeDetailPanel.jsx'
import CafeList from './components/CafeList.jsx'
import NotFoundList from './components/NotFoundList.jsx'
import VisitedCafeList from './components/VisitedCafeList.jsx'
import AuthDialog from './components/AuthDialog.jsx'
import { parseExcelFile } from './lib/excelParser.js'
import { loadKakaoMapSdk, geocodeCafes } from './lib/kakaoGeo.js'
import { useAuth } from './lib/useAuth.js'
import { fetchVisitedCafes } from './lib/visitNotes.js'

export default function App() {
  const { user, signOut } = useAuth()
  const [cafes, setCafes] = useState([])
  const [notFoundCafes, setNotFoundCafes] = useState([])
  const [uploadError, setUploadError] = useState(null)
  const [isGeocoding, setIsGeocoding] = useState(false)
  const [selectedCafe, setSelectedCafe] = useState(null)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)
  const [visitedCafes, setVisitedCafes] = useState([])
  const [isLoadingVisited, setIsLoadingVisited] = useState(false)
  const [visitedError, setVisitedError] = useState(null)
  const [focusLocation, setFocusLocation] = useState(null)

  const reloadVisitedCafes = async (userId) => {
    setIsLoadingVisited(true)
    setVisitedError(null)
    try {
      const data = await fetchVisitedCafes(userId)
      setVisitedCafes(data)
    } catch (error) {
      console.error('[방문한 카페 목록 조회 실패]', error)
      setVisitedError('방문한 카페 목록을 불러오지 못했어요. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsLoadingVisited(false)
    }
  }

  useEffect(() => {
    if (!user) {
      setVisitedCafes([])
      setVisitedError(null)
      return
    }
    reloadVisitedCafes(user.id)
  }, [user])

  const handleExcelUpload = async (file) => {
    setUploadError(null)
    setNotFoundCafes([])
    setSelectedCafe(null)

    const { cafes: parsedCafes, error } = await parseExcelFile(file)
    if (error) {
      setUploadError(error)
      return
    }

    setIsGeocoding(true)
    try {
      const kakao = await loadKakaoMapSdk()
      const { located, failed } = await geocodeCafes(kakao, parsedCafes)
      setCafes(located)
      setNotFoundCafes(failed)
    } catch (err) {
      console.error('[지오코딩 실패]', err)
      setUploadError('지도를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsGeocoding(false)
    }
  }

  const handleMarkerClick = (cafe) => {
    setSelectedCafe(cafe)
  }

  const handleSelectVisitedCafe = (cafe) => {
    if (cafe.lat == null || cafe.lng == null) return
    setFocusLocation({ lat: cafe.lat, lng: cafe.lng })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onExcelUpload={handleExcelUpload}
        disabled={isGeocoding}
        user={user}
        onLoginClick={() => setIsAuthDialogOpen(true)}
        onLogoutClick={() => signOut()}
      />

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          {isGeocoding && (
            <p className="mb-3 text-sm text-gray-500">주소를 좌표로 변환하는 중입니다...</p>
          )}

          {uploadError && (
            <p className="mb-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {uploadError}
            </p>
          )}

          <MapView cafes={cafes} onMarkerClick={handleMarkerClick} focusLocation={focusLocation} />

          <NotFoundList cafes={notFoundCafes} />

          <CafeDetailPanel
            cafe={selectedCafe}
            open={Boolean(selectedCafe)}
            onOpenChange={(open) => {
              if (!open) setSelectedCafe(null)
            }}
            user={user}
            onRequireLogin={() => setIsAuthDialogOpen(true)}
            onVisitSaved={() => user && reloadVisitedCafes(user.id)}
          />

          <CafeList cafes={cafes} onSelectCafe={handleMarkerClick} />
        </div>

        <VisitedCafeList
          user={user}
          cafes={visitedCafes}
          loading={isLoadingVisited}
          error={visitedError}
          onSelectCafe={handleSelectVisitedCafe}
        />
      </main>

      <AuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </div>
  )
}
