import { useEffect, useRef } from 'react'
import { loadKakaoMapSdk } from '../lib/kakaoGeo.js'

// 서울시청 좌표. 카페가 없을 때(초기 화면) 기본 중심점으로 사용한다.
const SEOUL_CITY_HALL = { lat: 37.5665, lng: 126.978 }

// FR2/FR3: 지도 위 마커를 그린다. 다시 그릴 때는 기존 마커/말풍선을 모두 지운 뒤 새로 그려서
// 마커가 중복으로 쌓이지 않게 한다. 마커 클릭 시 카페 이름 말풍선(InfoWindow)을 띄운다.
function renderMarkers(kakao, map, cafes, markersRef, infoWindowsRef, onMarkerClick) {
  markersRef.current.forEach((marker) => marker.setMap(null))
  markersRef.current = []
  infoWindowsRef.current.forEach((info) => info.close())
  infoWindowsRef.current = []

  cafes.forEach((cafe) => {
    const marker = new kakao.maps.Marker({
      map,
      position: new kakao.maps.LatLng(cafe.lat, cafe.lng),
      title: cafe.cafe_name,
    })

    const infoWindow = new kakao.maps.InfoWindow({
      content: `<div style="padding:6px 10px;font-size:13px;white-space:nowrap;">${cafe.cafe_name}</div>`,
    })

    kakao.maps.event.addListener(marker, 'click', () => {
      infoWindowsRef.current.forEach((info) => info.close())
      infoWindow.open(map, marker)
      onMarkerClick?.(cafe)
    })

    markersRef.current.push(marker)
    infoWindowsRef.current.push(infoWindow)
  })
}

export default function MapView({ cafes, onMarkerClick, focusLocation }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef([])
  const infoWindowsRef = useRef([])

  useEffect(() => {
    let cancelled = false

    loadKakaoMapSdk()
      .then((kakao) => {
        if (cancelled || !containerRef.current) return

        const map = new kakao.maps.Map(containerRef.current, {
          center: new kakao.maps.LatLng(SEOUL_CITY_HALL.lat, SEOUL_CITY_HALL.lng),
          level: 4,
        })
        mapRef.current = map

        renderMarkers(kakao, map, cafes, markersRef, infoWindowsRef, onMarkerClick)
      })
      .catch((error) => {
        console.error('[카카오맵 로드 실패]', error)
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!mapRef.current || !window.kakao?.maps) return
    renderMarkers(window.kakao, mapRef.current, cafes, markersRef, infoWindowsRef, onMarkerClick)
  }, [cafes, onMarkerClick])

  // FR5: 방문한 카페 목록에서 항목을 클릭하면 지도 중심을 그 카페 위치로 이동한다.
  useEffect(() => {
    if (!focusLocation || !mapRef.current || !window.kakao?.maps) return
    const kakao = window.kakao
    mapRef.current.panTo(new kakao.maps.LatLng(focusLocation.lat, focusLocation.lng))
    mapRef.current.setLevel(3)
  }, [focusLocation])

  return (
    <div
      ref={containerRef}
      className="h-[420px] w-full rounded-lg border border-gray-200 bg-gray-100"
    />
  )
}
