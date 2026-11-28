import { useEffect, useState } from 'react'
import type { User } from 'firebase/auth'
import { Footer } from '../components/Footer'
import {
  cardClass,
  dangerLinkButtonClass,
  inputClass,
  pageHeaderClass,
  primaryButtonClass,
  secondaryButtonClass,
} from '../lib/uiClasses'
import type { ThemePreference } from '../hooks/useTheme'
import type { Profile } from '../types'

interface ProfilePageProps {
  profile: Profile
  updateProfile: (profile: Profile) => void
  themePreference: ThemePreference
  setThemePreference: (next: ThemePreference) => void
  user: User | null
  authLoading: boolean
  authError: string | null
  signInWithGoogle: () => void
  signUpWithEmail: (email: string, password: string) => void
  signInWithEmail: (email: string, password: string) => void
  resetPassword: (email: string) => Promise<boolean>
  signOutUser: () => void
  clearAuthError: () => void
}

const themeOptions: { value: ThemePreference; label: string; icon: string }[] = [
  { value: 'light', label: 'สว่าง', icon: '☀️' },
  { value: 'dark', label: 'มืด', icon: '🌙' },
  { value: 'system', label: 'ตามระบบ', icon: '💻' },
]

export function ProfilePage({
  profile,
  updateProfile,
  themePreference,
  setThemePreference,
  user,
  authLoading,
  authError,
  signInWithGoogle,
  signUpWithEmail,
  signInWithEmail,
  resetPassword,
  signOutUser,
  clearAuthError,
}: ProfilePageProps) {
  const [form, setForm] = useState<Profile>(profile)
  const [saved, setSaved] = useState(false)

  // Sprint 14: อีเมล/รหัสผ่าน เป็นวิธีล็อกอินที่สอง คู่กับ Google Sign-In (Business Rule 1)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const [emailInput, setEmailInput] = useState('')
  const [passwordInput, setPasswordInput] = useState('')
  const [resetSent, setResetSent] = useState(false)

  const emailFormatValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)
  const passwordLengthValid = passwordInput.length >= 6
  const emailFormCanSubmit = emailFormatValid && passwordLengthValid

  function handleEmailAuthSubmit(e: React.FormEvent) {
    e.preventDefault()
    setResetSent(false)
    if (!emailFormCanSubmit) return
    if (authMode === 'signup') {
      signUpWithEmail(emailInput, passwordInput)
    } else {
      signInWithEmail(emailInput, passwordInput)
    }
  }

  async function handleForgotPassword() {
    setResetSent(false)
    if (!emailFormatValid) return
    const ok = await resetPassword(emailInput)
    if (ok) setResetSent(true)
  }

  useEffect(() => {
    setForm(profile)
  }, [profile])

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0]
    if (!picked) return
    const reader = new FileReader()
    reader.onload = () => {
      setForm((f) => ({ ...f, profileImage: String(reader.result) }))
    }
    reader.readAsDataURL(picked)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <header className={pageHeaderClass}>
        <h1 className="text-xl font-semibold">ข้อมูลส่วนตัว (Personal Profile)</h1>
      </header>

      {/* Sprint 12 (Version 3): Cloud Sync เป็น optional add-on — ปิดอยู่โดย default
          แม้ signed in แล้วก็ตาม (Business Rule 2) ผู้ใช้ที่ไม่สนใจฟีเจอร์นี้จะไม่เห็น
          ความเปลี่ยนแปลงพฤติกรรมใดๆ นอกจากการ์ดนี้ */}
      <div className="px-4 pt-4 sm:px-6">
        <div className={`${cardClass} mb-4`}>
          <h2 className="text-sm font-semibold text-slate-900">ธีม</h2>
          <p className="mt-1 text-xs text-slate-500">เลือกการแสดงผลที่สบายตา — ค่านี้เก็บไว้เฉพาะในเครื่องนี้</p>
          <div role="radiogroup" aria-label="ธีม" className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
            {themeOptions.map((opt) => {
              const selected = themePreference === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setThemePreference(opt.value)}
                  className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    selected
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <span aria-hidden>{opt.icon}</span>
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className={cardClass}>
          <h2 className="text-sm font-semibold text-slate-900">บัญชีผู้ใช้</h2>
          <p className="mt-1 text-xs text-slate-500">
            ลงชื่อเข้าใช้เพื่อใช้สแกนจากรูปภาพ — ข้อมูลของคุณยังอยู่ในเครื่องนี้เสมอ
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700 ring-1 ring-rose-200"
            >
              <div className="flex items-start justify-between gap-2">
                <span>{authError}</span>
                <button type="button" onClick={clearAuthError} className={dangerLinkButtonClass}>
                  ปิด
                </button>
              </div>

              {/* ทางออกจาก error ที่พบบ่อยที่สุด: กรอกถูกทุกอย่างแต่ผิดโหมด
                  ("เข้าสู่ระบบ" ทั้งที่ยังไม่เคยสมัคร หรือ "สมัครสมาชิก" ด้วยอีเมลที่มีบัญชีแล้ว)
                  ข้อความ error จาก Firebase อย่างเดียวไม่ได้บอกว่าต้องทำอะไรต่อ */}
              {!user && (
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode(authMode === 'signin' ? 'signup' : 'signin')
                    setResetSent(false)
                    clearAuthError()
                  }}
                  className="mt-2 text-xs font-medium text-rose-800 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  {authMode === 'signin'
                    ? 'ยังไม่เคยสมัคร? กดที่นี่เพื่อสมัครสมาชิกด้วยอีเมลนี้'
                    : 'มีบัญชีอยู่แล้ว? กดที่นี่เพื่อเข้าสู่ระบบแทน'}
                </button>
              )}
            </div>
          )}

          {!user ? (
            <div className="mt-3 space-y-3">
              <button
                type="button"
                onClick={signInWithGoogle}
                disabled={authLoading}
                className={`w-full ${secondaryButtonClass}`}
              >
                {authLoading ? 'กำลังตรวจสอบ...' : 'Sign in ด้วย Google'}
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <div className="h-px flex-1 bg-slate-200" />
                หรือ
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              {/* แท็บเลือกโหมด: เดิมเป็นลิงก์ข้อความสองอันคั่นด้วย "/" ซึ่งอันที่ไม่ได้เลือก
                  เป็นสีเทาจางจนดูเหมือนปุ่มที่กดไม่ได้ ผู้ใช้จึงไม่รู้ว่าตัวเองอยู่โหมดไหน
                  แล้วกรอกอีเมลใหม่ทั้งที่ยังอยู่โหมด "เข้าสู่ระบบ" จนได้ error ว่ารหัสผ่านไม่ถูกต้อง
                  ทั้งที่ความจริงคือยังไม่มีบัญชีนั้น */}
              <div
                role="tablist"
                aria-label="เลือกระหว่างเข้าสู่ระบบและสมัครสมาชิก"
                className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
              >
                {(
                  [
                    ['signin', 'เข้าสู่ระบบ'],
                    ['signup', 'สมัครสมาชิก'],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={authMode === mode}
                    onClick={() => {
                      setAuthMode(mode)
                      setResetSent(false)
                      clearAuthError()
                    }}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      authMode === mode
                        ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200'
                        : 'text-slate-600 hover:bg-white/60'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-slate-500">
                {authMode === 'signup'
                  ? 'ยังไม่มีบัญชี — กรอกอีเมลและตั้งรหัสผ่านใหม่อย่างน้อย 6 ตัวอักษร'
                  : 'มีบัญชีอยู่แล้ว — กรอกอีเมลและรหัสผ่านที่เคยตั้งไว้'}
              </p>

              <form onSubmit={handleEmailAuthSubmit} className="space-y-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="อีเมล"
                  autoComplete="email"
                  className={inputClass}
                />
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)"
                  autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                  className={inputClass}
                />
                <button
                  type="submit"
                  disabled={authLoading || !emailFormCanSubmit}
                  className={`w-full ${primaryButtonClass}`}
                >
                  {authMode === 'signup' ? 'สมัครสมาชิก' : 'เข้าสู่ระบบด้วยอีเมล'}
                </button>
              </form>

              {authMode === 'signin' && (
                <button type="button" onClick={handleForgotPassword} className="text-xs text-blue-600 underline">
                  ลืมรหัสผ่าน?
                </button>
              )}

              {resetSent && (
                <p className="text-xs text-emerald-600">ส่งอีเมลรีเซ็ตรหัสผ่านแล้ว กรุณาตรวจสอบกล่องจดหมายของคุณ</p>
              )}
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <p className="text-sm text-slate-700">
                ลงชื่อเข้าใช้แล้ว: <span className="font-medium">{user.displayName ?? user.email}</span>
              </p>

              <button type="button" onClick={signOutUser} className={`w-full ${secondaryButtonClass}`}>
                ออกจากระบบ
              </button>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 px-4 py-4 sm:px-6">
        <div className={cardClass}>
          <div className="flex items-center gap-3">
            {form.profileImage ? (
              <img src={form.profileImage} alt="Profile" className="h-16 w-16 rounded-full object-cover" />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">👤</div>
            )}
            <div>
              <label htmlFor="profile-image" className="text-xs font-medium text-slate-500">
                รูปโปรไฟล์ (ไม่บังคับ)
              </label>
              <input
                id="profile-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="mt-1 rounded text-xs text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              />
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <label htmlFor="profile-name" className="text-xs font-medium text-slate-500">
                ชื่อ *
              </label>
              <input
                id="profile-name"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="ชื่อของคุณ"
                className={`mt-1 ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="profile-preferred-name" className="text-xs font-medium text-slate-500">
                ชื่อที่อยากให้เรียก (Preferred Name)
              </label>
              <input
                id="profile-preferred-name"
                value={form.preferredName}
                onChange={(e) => setForm((f) => ({ ...f, preferredName: e.target.value }))}
                className={`mt-1 ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="profile-email" className="text-xs font-medium text-slate-500">
                อีเมล
              </label>
              <input
                id="profile-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className={`mt-1 ${inputClass}`}
              />
            </div>
          </div>
        </div>

        <button type="submit" className={`w-full ${primaryButtonClass}`}>
          {saved ? 'บันทึกแล้ว ✓' : 'บันทึกข้อมูล'}
        </button>
      </form>

      <Footer />
    </main>
  )
}
