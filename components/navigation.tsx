'use client'

import { useAppStore } from '@/lib/store'
import { 
  Home, 
  User, 
  ShoppingCart, 
  LayoutDashboard, 
  Shield,
  Menu,
  X,
  LogOut,
  Footprints
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Navigation() {
  const { currentScreen, setScreen, isAuthenticated, user, logout, cart } = useAppStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'landing' as const, label: 'Beranda', icon: Home, auth: false },
    { id: 'auth' as const, label: 'Masuk', icon: User, auth: false, hideWhenAuth: true },
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard, auth: true },
    { id: 'checkout' as const, label: 'Keranjang', icon: ShoppingCart, auth: true, badge: cart.length },
    { id: 'admin' as const, label: 'Admin', icon: Shield, auth: true, adminOnly: true },
  ]

  const filteredItems = navItems.filter(item => {
    if (item.hideWhenAuth && isAuthenticated) return false
    if (item.auth && !isAuthenticated) return false
    if (item.adminOnly && user?.name !== 'Admin') return false
    return true
  })

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => setScreen('landing')}
            className="flex items-center gap-3 hover:opacity-90 transition-opacity group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-orange to-orange-light rounded-xl flex items-center justify-center shadow-lg neon-orange group-hover:scale-105 transition-transform">
              <Footprints className="text-white" size={22} />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl text-white">Locker</span>
              <span className="font-bold text-xl text-orange">Step</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setScreen(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 relative ${
                  currentScreen === item.id
                    ? 'bg-orange text-white font-semibold shadow-lg neon-orange'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-neon-green text-navy text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            {isAuthenticated && (
              <>
                <div className="w-px h-8 bg-white/20 mx-2" />
                <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-white/5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange to-orange-light flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-white/90 text-sm font-medium">{user?.name}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="text-white/70 hover:bg-white/10 hover:text-white ml-1"
                >
                  <LogOut size={18} />
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-dark border-t border-white/10 animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {isAuthenticated && (
              <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange to-orange-light flex items-center justify-center text-white font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="text-white font-medium">{user?.name}</p>
                  <p className="text-white/60 text-sm">{user?.studentId}</p>
                </div>
              </div>
            )}
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setScreen(item.id)
                  setMobileMenuOpen(false)
                }}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
                  currentScreen === item.id
                    ? 'bg-orange text-white font-semibold'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="ml-auto bg-neon-green text-navy text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
            {isAuthenticated && (
              <button
                onClick={() => {
                  logout()
                  setMobileMenuOpen(false)
                }}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-white/10 transition-all text-orange"
              >
                <LogOut size={20} />
                <span>Keluar</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
