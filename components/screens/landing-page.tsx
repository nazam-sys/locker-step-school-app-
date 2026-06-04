'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import type { Sandal } from '@/lib/store'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Footprints,
  Lock,
  Wallet,
  ShoppingBag,
  Star,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Package,
  Search
} from 'lucide-react'

export function LandingPage() {
  const { setScreen, isAuthenticated, addToCart, inventory } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredInventory = inventory.filter((sandal) => {
    const q = searchQuery.toLowerCase()
    return (
      sandal.name.toLowerCase().includes(q) ||
      sandal.brand.toLowerCase().includes(q) ||
      sandal.color.toLowerCase().includes(q)
    )
  })

  const features = [
    {
      icon: Footprints,
      title: 'Sandal Mencolok',
      subtitle: 'Anti-Tukar',
      description: 'Warna neon yang eye-catching, dijamin tidak tertukar!'
    },
    {
      icon: Lock,
      title: 'Sistem Loker Digital',
      subtitle: 'Aman & Praktis',
      description: 'Kode loker digital untuk keamanan sandalmu'
    },
    {
      icon: Wallet,
      title: 'Harga Terjangkau',
      subtitle: 'Mulai Rp 5.000/bln',
      description: 'Solusi hemat untuk kebutuhan sandal asrama'
    }
  ]

  const handleRent = (sandal: Sandal) => {
    if (sandal.stock <= 0) return
    if (!isAuthenticated) {
      setScreen('auth')
      return
    }
    addToCart({ sandal, quantity: 1, months: 1, size: sandal.sizes[2] })
    setScreen('checkout')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy via-navy-light to-navy overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="inline-flex items-center gap-2 bg-orange/20 border border-orange/30 rounded-full px-4 py-2">
                <Sparkles className="text-orange" size={16} />
                <span className="text-sm font-medium text-orange">Solusi Anti-Ghosop #1</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                LockerStep:
                <span className="block text-orange">Langkah Aman,</span>
                <span className="block">Bebas Ghosop!</span>
              </h1>
              
              <p className="text-lg text-white/80 max-w-xl leading-relaxed">
                Sistem peminjaman sandal digital pertama untuk asrama. 
                Sandal neon anti-tukar dengan loker pintar yang aman dan praktis.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-orange hover:bg-orange-light text-navy font-semibold px-8"
                  onClick={() => setScreen(isAuthenticated ? 'dashboard' : 'auth')}
                >
                  Mulai Sekarang
                  <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white"
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Lihat Produk
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-orange">500+</p>
                  <p className="text-sm text-white/60">Santri Aktif</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-orange">0</p>
                  <p className="text-sm text-white/60">Kasus Ghosop</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-orange">4.9</p>
                  <p className="text-sm text-white/60">Rating</p>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-orange/30 to-green/30 rounded-3xl transform rotate-6" />
                <div className="absolute inset-0 bg-gradient-to-tl from-orange/20 to-green/20 rounded-3xl transform -rotate-3" />
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-orange/20 rounded-full flex items-center justify-center">
                      <Footprints size={64} className="text-orange" />
                    </div>
                    <p className="text-white/80 text-lg font-medium">Sandal Neon Premium</p>
                    <div className="flex justify-center gap-2">
                      {['bg-orange', 'bg-green', 'bg-yellow-400', 'bg-pink-500'].map((color, i) => (
                        <div key={i} className={`w-6 h-6 rounded-full ${color}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Kenapa LockerStep?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Solusi lengkap untuk masalah sandal di asrama. Tidak perlu khawatir lagi!
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-orange/50 transition-colors group">
                <CardHeader>
                  <div className="w-16 h-16 bg-orange/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-orange/20 transition-colors">
                    <feature.icon className="text-orange" size={32} />
                  </div>
                  <CardTitle className="text-xl">
                    {feature.title}
                    <span className="block text-sm font-normal text-orange mt-1">
                      {feature.subtitle}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Pilihan Sandal Tersedia
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Berbagai pilihan sandal berkualitas dengan harga terjangkau
            </p>
          </div>

          <div className="relative max-w-md mx-auto mb-10">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari sandal (nama, merek, warna)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {filteredInventory.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              Tidak ada produk yang cocok dengan pencarian &quot;{searchQuery}&quot;.
            </p>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInventory.map((sandal) => (
              <Card key={sandal.id} className={`overflow-hidden hover:shadow-xl transition-shadow group ${sandal.stock === 0 ? 'opacity-60' : ''}`}>
                <div className="aspect-square bg-gradient-to-br from-orange/10 to-green/10 flex items-center justify-center relative overflow-hidden">
                  <Footprints size={80} className="text-orange/50 group-hover:scale-110 transition-transform" />
                  <div className="absolute top-4 right-4 bg-orange text-navy text-xs font-bold px-2 py-1 rounded-full">
                    {sandal.color}
                  </div>
                  {sandal.stock === 0 && (
                    <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                      <Badge variant="destructive" className="text-sm px-3 py-1">Stok Habis</Badge>
                    </div>
                  )}
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-orange text-orange" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{sandal.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{sandal.brand}</p>
                </CardHeader>
                <CardContent className="pb-2 space-y-2">
                  <p className="text-2xl font-bold text-navy">
                    Rp {sandal.price.toLocaleString('id-ID')}
                    <span className="text-sm font-normal text-muted-foreground">/bln</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <Package size={14} className={sandal.stock > 0 ? 'text-green' : 'text-destructive'} />
                    <Badge 
                      variant={sandal.stock > 5 ? 'default' : sandal.stock > 0 ? 'secondary' : 'destructive'}
                      className={sandal.stock > 5 ? 'bg-green/10 text-green border-green/20' : sandal.stock > 0 ? 'bg-orange/10 text-orange border-orange/20' : ''}
                    >
                      Stok Tersedia: {sandal.stock} pasang
                    </Badge>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className={`w-full ${sandal.stock > 0 ? 'bg-navy hover:bg-navy-light text-white' : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
                    onClick={() => handleRent(sandal)}
                    disabled={sandal.stock === 0}
                  >
                    <ShoppingBag size={18} className="mr-2" />
                    {sandal.stock > 0 ? 'Sewa Sekarang' : 'Stok Habis'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Siap Bergabung dengan LockerStep?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Daftar sekarang dan nikmati kemudahan sistem peminjaman sandal digital!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            {['Gratis pendaftaran', 'Tanpa deposit', 'Bisa batal kapan saja'].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="text-green" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          
          <Button 
            size="lg" 
            className="bg-orange hover:bg-orange-light text-navy font-semibold px-12"
            onClick={() => setScreen('auth')}
          >
            Daftar Gratis Sekarang
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-light text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center">
                  <span className="text-navy font-bold text-xl">LS</span>
                </div>
                <span className="font-bold text-xl">LockerStep</span>
              </div>
              <p className="text-white/60 text-sm">
                Solusi peminjaman sandal digital untuk asrama modern.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>Sewa Sandal</li>
                <li>Loker Digital</li>
                <li>Antar ke Kamar</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>support@lockerstep.id</li>
                <li>+62 812-3456-7890</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Lokasi</h4>
              <p className="text-white/60 text-sm">
                Pondok Pesantren Modern<br />
                Jl. Santri Berjaya No. 123
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/40 text-sm">
            © 2024 LockerStep. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
