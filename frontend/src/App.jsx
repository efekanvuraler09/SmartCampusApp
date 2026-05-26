import { useState, useEffect, useCallback } from 'react'

/* ───────── Toast Bileşeni ───────── */
function Toast({ visible, message, type, onClose }) {
  const [progress, setProgress] = useState(100)

  useEffect(() => {
    if (!visible) {
      setProgress(100)
      return
    }
    const duration = 4000
    const interval = 30
    const step = (interval / duration) * 100
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(timer)
          onClose()
          return 0
        }
        return prev - step
      })
    }, interval)
    return () => clearInterval(timer)
  }, [visible, onClose])

  if (!visible) return null

  const isSuccess = type === 'success'
  const bgGradient = isSuccess
    ? 'from-emerald-500/20 to-emerald-600/10'
    : 'from-red-500/20 to-red-600/10'
  const borderColor = isSuccess ? 'border-emerald-500/40' : 'border-red-500/40'
  const iconBg = isSuccess ? 'bg-emerald-500' : 'bg-red-500'
  const barColor = isSuccess ? 'bg-emerald-400' : 'bg-red-400'

  return (
    <div className="fixed top-6 right-6 z-50 animate-slide-in">
      <div
        className={`relative overflow-hidden rounded-2xl border ${borderColor} bg-gradient-to-r ${bgGradient} backdrop-blur-xl shadow-2xl shadow-black/30 min-w-[380px] max-w-[440px]`}
      >
        <div className="flex items-start gap-3 p-5">
          {/* İkon */}
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shadow-lg`}
          >
            {isSuccess ? (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          {/* Mesaj */}
          <div className="flex-1 pt-0.5">
            <p className="text-sm font-semibold text-white/90 leading-relaxed">
              {message}
            </p>
          </div>
          {/* Kapatma */}
          <button
            onClick={onClose}
            className="flex-shrink-0 text-white/40 hover:text-white/80 transition-colors cursor-pointer mt-0.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {/* İlerleme çubuğu */}
        <div className="h-[3px] w-full bg-white/5">
          <div
            className={`h-full ${barColor} transition-none rounded-full`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

/* ───────── Parçacık Animasyonu ───────── */
function Particles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 10,
    opacity: Math.random() * 0.3 + 0.05,
  }))

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-indigo-400"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  )
}

/* ───────── Ana Uygulama ───────── */
export default function App() {
  const [formData, setFormData] = useState({
    courseName: 'Veri Yapıları',
    examDate: '2026-06-15T10:00',
    location: 'Amfi-3',
  })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })

  const closeToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }))
  }, [])

  const showToast = (message, type = 'success') => {
    setToast({ visible: true, message, type })
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const body = {
        courseName: formData.courseName,
        examDate: new Date(formData.examDate).toISOString(),
        location: formData.location,
      }

      const response = await fetch('http://localhost:5000/api/announcement/exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        showToast('Duyuru başarıyla yayınlandı ve abonelere iletildi!', 'success')
      } else {
        showToast(`Sunucu hatası: ${response.status} ${response.statusText}`, 'error')
      }
    } catch {
      showToast('API bağlantısı kurulamadı. Backend çalışıyor mu?', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Particles />

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onClose={closeToast}
      />

      {/* ─── Ana İçerik ─── */}
      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12">

        {/* Arka plan ışıması */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Logo + Başlık */}
        <div className="text-center mb-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-indigo-300 tracking-wide uppercase">
              Sistem Aktif
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
              Smart
            </span>
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Campus
            </span>
          </h1>

          <p className="mt-3 text-base text-slate-400 max-w-md mx-auto leading-relaxed">
            Akıllı kampüs duyuru sistemi — sınav bildirimlerini tüm abonelere anında iletin.
          </p>
        </div>

        {/* Kart */}
        <div className="relative w-full max-w-lg">
          {/* Kart kenarlık ışıması */}
          <div className="absolute -inset-[1px] bg-gradient-to-b from-indigo-500/30 via-transparent to-emerald-500/20 rounded-3xl" />

          <form
            onSubmit={handleSubmit}
            className="relative rounded-3xl bg-surface-900/80 backdrop-blur-xl p-8 md:p-10 space-y-6"
          >
            {/* Başlık */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Sınav Duyurusu Yayınla</h2>
                <p className="text-xs text-slate-500">Formu doldurup duyurunuzu gönderin</p>
              </div>
            </div>

            {/* Ders Adı */}
            <div className="space-y-2">
              <label htmlFor="courseName" className="block text-sm font-medium text-slate-300">
                Ders Adı
              </label>
              <input
                id="courseName"
                name="courseName"
                type="text"
                required
                value={formData.courseName}
                onChange={handleChange}
                placeholder="örn. Veri Yapıları"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
              />
            </div>

            {/* Sınav Tarihi */}
            <div className="space-y-2">
              <label htmlFor="examDate" className="block text-sm font-medium text-slate-300">
                Sınav Tarihi & Saati
              </label>
              <input
                id="examDate"
                name="examDate"
                type="datetime-local"
                required
                value={formData.examDate}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 [color-scheme:dark]"
              />
            </div>

            {/* Konum */}
            <div className="space-y-2">
              <label htmlFor="location" className="block text-sm font-medium text-slate-300">
                Sınav Konumu
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="örn. Amfi-3"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
              />
            </div>

            {/* Gönder Butonu */}
            <button
              id="submit-announcement"
              type="submit"
              disabled={loading}
              className="group relative w-full py-3.5 rounded-xl font-semibold text-sm text-white overflow-hidden transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {/* Buton arka plan gradyan */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_100%] group-hover:animate-shimmer transition-all" />
              {/* Hover ışıma */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 blur-xl -z-10" />

              <span className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Gönderiliyor…
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Duyuruyu Yayınla
                  </>
                )}
              </span>
            </button>

            {/* Bilgi notu */}
            <p className="text-center text-xs text-slate-500 pt-1">
              Bu duyuru, tüm abone öğrenci ve öğretmenlere E-posta, SMS ve Push ile iletilecektir.
            </p>
          </form>
        </div>

        {/* Alt bilgi */}
        <p className="mt-10 text-xs text-slate-600">
          SmartCampus &copy; 2026 — Observer &middot; Factory &middot; Singleton
        </p>
      </div>

      {/* Animasyon stilleri */}
      <style>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .group:hover .group-hover\\:animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
        @keyframes float {
          from { transform: translateY(0px) translateX(0px); }
          to { transform: translateY(-30px) translateX(15px); }
        }
      `}</style>
    </>
  )
}
