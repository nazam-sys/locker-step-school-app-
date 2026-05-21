'use client'

import { useAppStore } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Crown, 
  Calendar, 
  Lock, 
  Footprints,
  Clock,
  Package,
  Truck,
  MapPin,
  CheckCircle2,
  ShoppingBag,
  Sparkles,
  Gift
} from 'lucide-react'

export function DashboardPage() {
  const { user, rentals, setScreen, inventory } = useAppStore()

  // Mock active rental for demo
  const activeRental = rentals[0] || {
    id: 'RENT-001',
    sandal: inventory[1] || {
      id: '2',
      name: 'Fipper Premium',
      brand: 'Fipper',
      price: 10000,
      image: '/sandals/fipper.png',
      color: 'Neon Green',
      sizes: [38, 39, 40, 41, 42, 43, 44],
      description: 'Sandal premium dengan bahan berkualitas tinggi',
      stock: 12
    },
    lockerCode: '#LS-9921',
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    deliveryStatus: 'delivered'
  }

  const deliverySteps = [
    { id: 'ordered', label: 'Pesanan Diterima', icon: Package, completed: true },
    { id: 'preparing', label: 'Sandal Disiapkan', icon: Footprints, completed: true },
    { id: 'delivering', label: 'Menuju Loker/Kamar', icon: Truck, completed: activeRental.deliveryStatus === 'delivering' || activeRental.deliveryStatus === 'delivered' },
    { id: 'delivered', label: 'Sampai', icon: MapPin, completed: activeRental.deliveryStatus === 'delivered' }
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const daysRemaining = Math.ceil(
    (new Date(activeRental.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="min-h-screen pt-20 pb-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">👋</span>
            <h1 className="text-3xl font-bold text-foreground">
              Ahlan wa Sahlan, {user?.name || 'Santri'}!
            </h1>
          </div>
          <p className="text-muted-foreground">
            Selamat datang kembali di dashboard LockerStep
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Membership & Active Rental */}
          <div className="lg:col-span-2 space-y-6">
            {/* Membership Card */}
            <Card className={`overflow-hidden ${user?.isVip ? 'bg-gradient-to-r from-orange/10 via-orange/5 to-transparent border-orange/30' : ''}`}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <User className="text-navy" size={20} />
                      Kartu Keanggotaan
                    </CardTitle>
                    <CardDescription>Status member LockerStep</CardDescription>
                  </div>
                  {user?.isVip && (
                    <Badge className="bg-gradient-to-r from-orange to-orange-light text-navy font-semibold px-3 py-1">
                      <Crown size={14} className="mr-1" />
                      VIP Member
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-navy to-navy-light rounded-xl p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-green/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                  
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-orange rounded-xl flex items-center justify-center">
                          <span className="text-navy font-bold text-lg">LS</span>
                        </div>
                        <div>
                          <p className="font-bold text-lg">{user?.name || 'Santri'}</p>
                          <p className="text-white/60 text-sm">NIS: {user?.nis || '-'}</p>
                        </div>
                      </div>
                      {user?.isVip && (
                        <div className="text-right">
                          <Sparkles className="text-orange" size={24} />
                        </div>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                      <div>
                        <p className="text-white/60 text-xs">Member Sejak</p>
                        <p className="font-medium">{formatDate(user?.memberSince || new Date().toISOString())}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-xs">Status</p>
                        <p className="font-medium text-green">Aktif</p>
                      </div>
                    </div>

                    {user?.isVip && (
                      <div className="mt-4 p-3 bg-orange/20 rounded-lg border border-orange/30">
                        <div className="flex items-center gap-2">
                          <Gift className="text-orange" size={18} />
                          <span className="text-sm font-medium">Diskon Keanggotaan 20% Aktif</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Active Rental */}
            {rentals.length > 0 ? (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Footprints className="text-orange" size={20} />
                        Sandal Aktif
                      </CardTitle>
                      <CardDescription>Sandal yang sedang kamu pinjam</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-green text-green">
                      <CheckCircle2 size={14} className="mr-1" />
                      Aktif
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange/20 to-green/20 rounded-xl flex items-center justify-center">
                        <Footprints size={40} className="text-orange" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">{activeRental.sandal.name}</p>
                        <p className="text-muted-foreground text-sm">{activeRental.sandal.brand}</p>
                        <p className="text-orange font-medium mt-1">{activeRental.sandal.color}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-navy/5 rounded-lg">
                        <Lock className="text-navy" size={20} />
                        <div>
                          <p className="text-xs text-muted-foreground">Kode Loker Digital</p>
                          <p className="font-bold text-navy text-lg font-mono">{activeRental.lockerCode}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-orange/5 rounded-lg">
                        <Calendar className="text-orange" size={20} />
                        <div>
                          <p className="text-xs text-muted-foreground">Batas Pengembalian</p>
                          <p className="font-medium">{formatDate(activeRental.endDate)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-green/5 rounded-lg">
                        <Clock className="text-green" size={20} />
                        <div>
                          <p className="text-xs text-muted-foreground">Sisa Waktu</p>
                          <p className="font-medium text-green">{daysRemaining} hari lagi</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                      <Footprints size={40} className="text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Belum Ada Sandal Aktif</h3>
                    <p className="text-muted-foreground mb-6">
                      Kamu belum memiliki sandal yang sedang dipinjam.
                    </p>
                    <Button 
                      className="bg-orange hover:bg-orange-light text-navy"
                      onClick={() => setScreen('landing')}
                    >
                      <ShoppingBag size={18} className="mr-2" />
                      Sewa Sandal Sekarang
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Delivery Tracking */}
          <div className="space-y-6">
            {/* Delivery Tracking */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="text-orange" size={20} />
                  Tracking Pengiriman
                </CardTitle>
                <CardDescription>Status pengiriman sandal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deliverySteps.map((step, index) => (
                    <div key={step.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed 
                            ? 'bg-green text-white' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {step.completed ? (
                            <CheckCircle2 size={20} />
                          ) : (
                            <step.icon size={20} />
                          )}
                        </div>
                        {index < deliverySteps.length - 1 && (
                          <div className={`w-0.5 h-8 mt-2 ${
                            step.completed ? 'bg-green' : 'bg-muted'
                          }`} />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className={`font-medium ${
                          step.completed ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {step.label}
                        </p>
                        {step.completed && (
                          <p className="text-sm text-muted-foreground">
                            Selesai
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setScreen('landing')}
                >
                  <ShoppingBag size={18} className="mr-2 text-orange" />
                  Sewa Sandal Baru
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setScreen('checkout')}
                >
                  <Lock size={18} className="mr-2 text-navy" />
                  Lihat Kode Loker
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <Calendar size={18} className="mr-2 text-green" />
                  Perpanjang Sewa
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
