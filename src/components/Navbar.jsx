import { LogOut } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'

export function Navbar({ showLogout = false }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('triptune_auth')
    navigate('/login')
  }

  return (
    <header className="w-full">
      <div className="mx-auto w-full max-w-5xl px-4 pt-5 sm:pt-6">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/55 border border-white/70 backdrop-blur-xl shadow-2xl shadow-indigo-900/10 px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-white/55 border border-white/70 flex items-center justify-center">
              <span className="text-xs font-semibold tracking-[0.22em] text-slate-900">
                TT
              </span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">
                Triptune
              </p>
              <p className="text-[0.7rem] text-slate-600">
                Tune your journey
              </p>
            </div>
          </Link>

          {showLogout ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl bg-white/55 border border-white/70 px-3 py-2 text-xs font-semibold text-slate-900/90 hover:bg-white/70 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          ) : (
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600">
              Premium planning, no friction
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

