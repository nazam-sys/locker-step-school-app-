'use client'

import { useAppStore } from '@/lib/store'
import { Navigation } from '@/components/navigation'
import { LandingPage } from '@/components/screens/landing-page'
import { AuthPage } from '@/components/screens/auth-page'
import { DashboardPage } from '@/components/screens/dashboard-page'
import { CheckoutPage } from '@/components/screens/checkout-page'
import { AdminPage } from '@/components/screens/admin-page'

export default function Home() {
  const { currentScreen } = useAppStore()

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingPage />
      case 'auth':
        return <AuthPage />
      case 'dashboard':
        return <DashboardPage />
      case 'checkout':
        return <CheckoutPage />
      case 'admin':
        return <AdminPage />
      default:
        return <LandingPage />
    }
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      {renderScreen()}
    </main>
  )
}
