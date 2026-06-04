'use client'

import { useState } from 'react'
import { useAppStore, sandals } from '@/lib/store'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus,
  Lock,
  Truck,
  MapPin,
  CreditCard,
  CheckCircle2,
  Footprints,
  Gift,
  ShoppingBag,
  ArrowRight,
  Clock,
  AlertCircle
} from 'lucide-react'

export function CheckoutPage() {
  const { 
    cart, 
    removeFromCart, 
    clearCart, 
    addToCart,
    deliveryOption, 
    setDeliveryOption,
    isPeakHourBooking,
    setPeakHourBooking,
    user,
    addRental,
    setScreen,
    deductStock,
    inventory
  } = useAppStore()
  
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'transfer' | 'cash'>('qris')
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [lockerCode, setLockerCode] = useState('')

  const updateQuantity = (sandalId: string, delta: number) => {
    const item = cart.find(i => i.sandal.id === sandalId)
    if (item) {
      const newMonths = Math.max(1, Math.min(12, item.months + delta))
      addToCart({ ...item, months: newMonths })
    }
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.sandal.price * item.months * item.quantity), 0)
  const deliveryFee = deliveryOption === 'delivery' ? 2000 : 0
  const peakHourFee = isPeakHourBooking ? 2000 : 0
  const totalMonths = cart.reduce((sum, item) => sum + (item.months * item.quantity), 0)
  const vipDiscount = user?.isVip ? subtotal * 0.2 : 0
  const bulkDiscount = totalMonths > 10 ? subtotal * 0.05 : 0
  const total = subtotal + deliveryFee + peakHourFee - vipDiscount - bulkDiscount

  const handleCheckout = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const code = `#LS-${Math.floor(1000 + Math.random() * 9000)}`
    setLockerCode(code)
    
    // Deduct stock for each item in cart
    cart.forEach(item => {
      deductStock(item.sandal.id, item.quantity)
    })
    
    // Add rentals
    cart.forEach(item => {
      addRental({
        id: `RENT-${Date.now()}`,
        sandal: item.sandal,
        lockerCode: code,
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + item.months * 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        deliveryStatus: 'ordered'
      })
    })
    
    clearCart()
    setIsProcessing(false)
    setOrderComplete(true)
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen pt-20 pb-12 bg-background">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardContent className="py-12">
              <div className="w-24 h-24 mx-auto bg-green/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={48} className="text-green" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Pembayaran Berhasil!</h2>
              <p className="text-muted-foreground mb-8">
                Terima kasih! Pesanan sandal kamu sedang diproses.
              </p>
              
              <div className="bg-navy rounded-xl p-6 text-white mb-8">
                <p className="text-white/60 text-sm mb-2">Kode Loker Digital</p>
                <p className="text-4xl font-bold font-mono text-orange">{lockerCode}</p>
                <p className="text-white/60 text-sm mt-4">
                  Gunakan kode ini untuk mengambil sandal di loker station
                </p>
              </div>

              <div className="space-y-3">
                <Button 
                  className="w-full bg-navy hover:bg-navy-light text-white"
                  onClick={() => setScreen('dashboard')}
                >
                  Lihat Dashboard
                  <ArrowRight size={18} className="ml-2" />
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setOrderComplete(false)
                    setScreen('landing')
                  }}
                >
                  Sewa Sandal Lagi
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-12 bg-background">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardContent className="py-12">
              <div className="w-20 h-20 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                <ShoppingCart size={40} className="text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Keranjang Kosong</h3>
              <p className="text-muted-foreground mb-6">
                Belum ada sandal yang dipilih untuk disewa.
              </p>
              <Button 
                className="bg-orange hover:bg-orange-light text-navy"
                onClick={() => setScreen('landing')}
              >
                <ShoppingBag size={18} className="mr-2" />
                Pilih Sandal
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-12 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
          <p className="text-muted-foreground">Selesaikan peminjaman sandal kamu</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items & Options */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="text-orange" size={20} />
                  Keranjang Sewa
                </CardTitle>
                <CardDescription>{cart.length} item dipilih</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.map((item) => (
                  <div key={item.sandal.id} className="flex gap-4 p-4 bg-muted/50 rounded-xl">
                    <div className="w-20 h-20 bg-gradient-to-br from-orange/20 to-green/20 rounded-xl flex items-center justify-center shrink-0">
                      <Footprints size={32} className="text-orange" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-semibold">{item.sandal.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.sandal.brand}</p>
                          <Badge variant="secondary" className="mt-1">{item.sandal.color}</Badge>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.sandal.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Durasi:</span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.sandal.id, -1)}
                              className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-12 text-center font-medium">{item.months} bln</span>
                            <button
                              onClick={() => updateQuantity(item.sandal.id, 1)}
                              className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                        <p className="font-bold text-navy">
                          Rp {(item.sandal.price * item.months).toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Delivery Options */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="text-orange" size={20} />
                  Opsi Pengiriman
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button
                  onClick={() => setDeliveryOption('locker')}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    deliveryOption === 'locker'
                      ? 'border-orange bg-orange/5'
                      : 'border-border hover:border-orange/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      deliveryOption === 'locker' ? 'bg-orange text-navy' : 'bg-muted'
                    }`}>
                      <Lock size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Ambil di Loker Station</p>
                      <p className="text-sm text-muted-foreground">
                        Ambil sendiri di loker dengan kode digital
                      </p>
                    </div>
                    <p className="font-bold text-green">Gratis</p>
                  </div>
                </button>

                <button
                  onClick={() => setDeliveryOption('delivery')}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    deliveryOption === 'delivery'
                      ? 'border-orange bg-orange/5'
                      : 'border-border hover:border-orange/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      deliveryOption === 'delivery' ? 'bg-orange text-navy' : 'bg-muted'
                    }`}>
                      <MapPin size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Pesan Antar (Delivery)</p>
                      <p className="text-sm text-muted-foreground">
                        Diantar langsung ke kamar asrama
                      </p>
                    </div>
                    <p className="font-bold text-navy">Rp 2.000</p>
                  </div>
                </button>

                {deliveryOption === 'delivery' && (
                  <div className="mt-4 space-y-3">
                    <Label>Nomor Kamar</Label>
                    <Input placeholder="Contoh: Asrama A, Kamar 102" />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Peak Hour Booking */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="text-orange" size={20} />
                  Booking Antrean Online
                </CardTitle>
                <CardDescription>
                  Booking di jam sibuk memerlukan biaya tambahan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <button
                  onClick={() => setPeakHourBooking(!isPeakHourBooking)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    isPeakHourBooking
                      ? 'border-orange bg-orange/5'
                      : 'border-border hover:border-orange/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isPeakHourBooking ? 'bg-orange text-navy' : 'bg-muted'
                    }`}>
                      <Clock size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Booking Jam Padat</p>
                      <p className="text-sm text-muted-foreground">
                        Prioritas antrean di jam sibuk (07:00-09:00, 17:00-19:00)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-navy">+ Rp 2.000</p>
                      <p className="text-xs text-muted-foreground">Biaya Jam Padat</p>
                    </div>
                  </div>
                </button>

                {isPeakHourBooking && (
                  <div className="mt-3 p-3 bg-orange/10 rounded-lg border border-orange/20 flex items-start gap-2">
                    <AlertCircle size={16} className="text-orange mt-0.5 shrink-0" />
                    <p className="text-sm text-orange">
                      Biaya Jam Padat sebesar Rp 2.000 akan ditambahkan ke total pembayaran.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="text-orange" size={20} />
                  Metode Pembayaran
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { id: 'qris', label: 'QRIS', desc: 'Scan QR untuk bayar' },
                  { id: 'transfer', label: 'Transfer Bank', desc: 'BCA, Mandiri, BRI' },
                  { id: 'cash', label: 'Bayar Tunai', desc: 'Bayar di loker station' }
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as typeof paymentMethod)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      paymentMethod === method.id
                        ? 'border-orange bg-orange/5'
                        : 'border-border hover:border-orange/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{method.label}</p>
                        <p className="text-sm text-muted-foreground">{method.desc}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        paymentMethod === method.id
                          ? 'border-orange bg-orange'
                          : 'border-muted-foreground'
                      }`}>
                        {paymentMethod === method.id && (
                          <CheckCircle2 size={16} className="text-navy" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Ringkasan Pesanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Biaya Pengiriman</span>
                    <span>{deliveryFee === 0 ? 'Gratis' : `Rp ${deliveryFee.toLocaleString('id-ID')}`}</span>
                  </div>
                  {isPeakHourBooking && (
                    <div className="flex justify-between text-sm text-orange">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        Biaya Jam Padat
                      </span>
                      <span>+ Rp {peakHourFee.toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  {user?.isVip && (
                    <div className="flex justify-between text-sm text-green">
                      <span className="flex items-center gap-1">
                        <Gift size={14} />
                        Diskon VIP (20%)
                      </span>
                      <span>- Rp {vipDiscount.toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  {totalMonths > 10 && (
                    <div className="flex justify-between text-sm text-green">
                      <span className="flex items-center gap-1">
                        <Gift size={14} />
                        Diskon Rental Banyak (10%)
                      </span>
                      <span>- Rp {bulkDiscount.toLocaleString('id-ID')}</span>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl font-bold text-navy">
                      Rp {total.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-orange hover:bg-orange-light text-navy font-semibold"
                  size="lg"
                  onClick={handleCheckout}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                      Memproses...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Bayar Sekarang
                      <ArrowRight size={18} />
                    </span>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
