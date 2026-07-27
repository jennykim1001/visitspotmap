import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog.jsx'
import { Input } from './ui/input.jsx'
import { Label } from './ui/label.jsx'
import { Button } from './ui/button.jsx'
import { useAuth } from '../lib/useAuth.js'

// FR4: 이메일/비밀번호 회원가입 및 로그인 폼.
export default function AuthDialog({ open, onOpenChange }) {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState('signIn') // 'signIn' | 'signUp'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [notice, setNotice] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const resetForm = () => {
    setEmail('')
    setPassword('')
    setError(null)
    setNotice(null)
  }

  const handleOpenChange = (nextOpen) => {
    if (!nextOpen) resetForm()
    onOpenChange?.(nextOpen)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)
    setNotice(null)
    setSubmitting(true)

    const { error: authError } =
      mode === 'signIn' ? await signIn(email, password) : await signUp(email, password)

    setSubmitting(false)

    if (authError) {
      setError(authError.message)
      return
    }

    if (mode === 'signUp') {
      setNotice('회원가입이 완료되었습니다. 이메일 확인이 필요할 수 있습니다.')
      return
    }

    handleOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === 'signIn' ? '로그인' : '회원가입'}</DialogTitle>
          <DialogDescription>
            이메일과 비밀번호로 {mode === 'signIn' ? '로그인' : '회원가입'}합니다.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <Label htmlFor="auth-email">이메일</Label>
            <Input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="auth-password">비밀번호</Label>
            <Input
              id="auth-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {notice && <p className="text-sm text-green-700">{notice}</p>}

          <DialogFooter className="items-center justify-between sm:justify-between">
            <button
              type="button"
              className="text-sm text-gray-500 hover:text-gray-700"
              onClick={() => {
                setMode(mode === 'signIn' ? 'signUp' : 'signIn')
                setError(null)
                setNotice(null)
              }}
            >
              {mode === 'signIn' ? '계정이 없으신가요? 회원가입' : '이미 계정이 있으신가요? 로그인'}
            </button>
            <Button type="submit" disabled={submitting}>
              {mode === 'signIn' ? '로그인' : '회원가입'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
