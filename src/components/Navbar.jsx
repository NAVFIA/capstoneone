import { LogOut, Home, Map, Save, User } from 'lucide-react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { isAuthenticated } from '../utils/auth'

export function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const authenticated = isAuthenticated()

  const handleLogout = () => {
    localStorage.removeItem('triptune_auth')
    navigate('/login')
  }

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    ...(authenticated ? [
      { path: '/planner', label: 'Plan Trip', icon: Map },
      { path: '/saved', label: 'Saved Trips', icon: Save },
      { path: '/profile', label: 'Profile', icon: User },
    ] : []),
  ]

  return (
    <header className="w-full">
      <div className="mx-auto w-full max-w-5xl px-4 pt-5 sm:pt-6">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/70 border border-purple-200/60 backdrop-blur-xl shadow-lg px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-md">
              <span className="text-xs font-bold tracking-[0.22em] text-white">
                TT
              </span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-gray-800">
                Triptune
              </p>
              <p className="text-[0.7rem] text-purple-600">
                Tune your journey
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Icon className="w-4 h-4 inline mr-1" />
                {label}
              </Link>
            ))}
          </nav>

          {authenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl bg-white/70 border border-purple-200/60 px-3 py-2 text-xs font-semibold text-gray-800 hover:bg-white hover:shadow-md transition-all"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

