// FR2: 카카오맵 JS SDK를 동적으로 불러온다. libraries=services는 geocodeAddress()에서 쓰는
// 주소 검색(좌표 변환) 서비스를 위해 필요하다.
export function loadKakaoMapSdk() {
  return new Promise((resolve, reject) => {
    if (window.kakao?.maps) {
      resolve(window.kakao)
      return
    }

    const appKey = import.meta.env.VITE_KAKAO_MAP_KEY
    const script = document.createElement('script')
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&libraries=services&autoload=false`
    script.onload = () => window.kakao.maps.load(() => resolve(window.kakao))
    script.onerror = reject
    document.head.appendChild(script)
  })
}

// FR2: 주소 하나를 좌표로 변환한다.
export function geocodeAddress(kakao, address) {
  return new Promise((resolve) => {
    const geocoder = new kakao.maps.services.Geocoder()
    geocoder.addressSearch(address, (result, status) => {
      if (status === kakao.maps.services.Status.OK && result[0]) {
        resolve({ lat: Number(result[0].y), lng: Number(result[0].x) })
      } else {
        resolve(null)
      }
    })
  })
}

// FR2: 카페 목록을 순차적으로(하나씩) 지오코딩한다. 성공/실패를 나눠서 반환한다.
export async function geocodeCafes(kakao, cafes, onProgress) {
  const located = []
  const failed = []

  for (let i = 0; i < cafes.length; i += 1) {
    const cafe = cafes[i]
    const coords = await geocodeAddress(kakao, cafe.cafe_address)
    const id = `${cafe.cafe_name}__${cafe.cafe_address}`

    if (coords) {
      located.push({ ...cafe, id, lat: coords.lat, lng: coords.lng })
    } else {
      failed.push({ ...cafe, id })
    }

    onProgress?.(i + 1, cafes.length)
  }

  return { located, failed }
}
