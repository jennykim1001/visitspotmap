import { supabase } from './supabaseClient.js'

// (user_id, place_name, address) 조합으로 저장된 방문 기록 한 건을 조회한다.
export async function fetchVisitNote(userId, placeName, address) {
  const { data, error } = await supabase
    .from('visit_notes')
    .select('visited, impression')
    .eq('user_id', userId)
    .eq('place_name', placeName)
    .eq('address', address)
    .maybeSingle()

  if (error) throw error
  return data
}

// FR5: 로그인한 사용자가 방문 체크(visited=true)한 카페만 모아서 불러온다.
// RLS 정책(auth.uid() = user_id)이 본인 행만 반환되도록 강제한다.
export async function fetchVisitedCafes(userId) {
  const { data, error } = await supabase
    .from('visit_notes')
    .select('place_name, address, lat, lng, impression, updated_at')
    .eq('user_id', userId)
    .eq('visited', true)
    .order('updated_at', { ascending: false })

  if (error) throw error
  return data
}

// 같은 (user_id, place_name, address) 조합이면 새 행을 만들지 않고 기존 행을 갱신한다.
export async function upsertVisitNote({ userId, placeName, address, lat, lng, visited, impression }) {
  const { error } = await supabase.from('visit_notes').upsert(
    {
      user_id: userId,
      place_name: placeName,
      address,
      lat,
      lng,
      visited,
      impression,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,place_name,address' },
  )

  if (error) throw error
}
