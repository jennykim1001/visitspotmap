import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog.jsx'
import { Checkbox } from './ui/checkbox.jsx'
import { Textarea } from './ui/textarea.jsx'
import { Button } from './ui/button.jsx'
import { fetchVisitNote, upsertVisitNote } from '../lib/visitNotes.js'

// FR3/FR4: 마커 클릭 시 뜨는 방문 기록 팝업. visit_notes 테이블과 연동해
// 로그인한 사용자의 기존 기록을 불러오고, 저장 시 upsert한다.
export default function CafeDetailPanel({ cafe, open, onOpenChange, user, onRequireLogin, onVisitSaved }) {
  const [visited, setVisited] = useState(false)
  const [comment, setComment] = useState('')
  const [isLoadingNote, setIsLoadingNote] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [saveNotice, setSaveNotice] = useState(null)

  useEffect(() => {
    if (!cafe || !open) return

    setSaveError(null)
    setSaveNotice(null)

    if (!user) {
      setVisited(false)
      setComment('')
      return
    }

    let cancelled = false
    setIsLoadingNote(true)

    fetchVisitNote(user.id, cafe.cafe_name, cafe.cafe_address)
      .then((note) => {
        if (cancelled) return
        setVisited(Boolean(note?.visited))
        setComment(note?.impression ?? '')
      })
      .catch((error) => {
        console.error('[방문 기록 조회 실패]', error)
        if (!cancelled) {
          setSaveError('이전 기록을 불러오지 못했어요. 잠시 후 다시 시도해주세요.')
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingNote(false)
      })

    return () => {
      cancelled = true
    }
  }, [cafe, user, open])

  const handleSave = async () => {
    if (!user || !cafe) return

    setIsSaving(true)
    setSaveError(null)
    setSaveNotice(null)

    try {
      await upsertVisitNote({
        userId: user.id,
        placeName: cafe.cafe_name,
        address: cafe.cafe_address,
        lat: cafe.lat,
        lng: cafe.lng,
        visited,
        impression: comment,
      })
      setSaveNotice('저장됐어요.')
      onVisitSaved?.()
    } catch (error) {
      console.error('[방문 기록 저장 실패]', error)
      setSaveError('저장에 실패했어요. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        {cafe && (
          <>
            <DialogHeader>
              <DialogTitle>{cafe.cafe_name}</DialogTitle>
              <DialogDescription>{cafe.cafe_address}</DialogDescription>
            </DialogHeader>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <Checkbox
                  checked={visited}
                  disabled={isLoadingNote}
                  onCheckedChange={(checked) => setVisited(checked === true)}
                />
                방문했어요
              </label>

              <Textarea
                rows={3}
                placeholder="한 줄 소감을 남겨보세요"
                value={comment}
                disabled={isLoadingNote}
                onChange={(event) => setComment(event.target.value)}
              />

              {isLoadingNote && (
                <p className="text-sm text-gray-400">이전 기록을 불러오는 중...</p>
              )}
              {saveError && <p className="text-sm text-red-600">{saveError}</p>}
              {saveNotice && <p className="text-sm text-green-700">{saveNotice}</p>}
            </div>

            <DialogFooter>
              {user ? (
                <Button onClick={handleSave} disabled={isSaving || isLoadingNote}>
                  {isSaving ? '저장 중...' : '저장'}
                </Button>
              ) : (
                <p className="text-sm text-gray-500">
                  로그인하면 방문 체크와 소감을 저장할 수 있어요.{' '}
                  <button type="button" className="underline" onClick={onRequireLogin}>
                    로그인
                  </button>
                </p>
              )}
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
