'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  User, 
  Mail, 
  Lock, 
  IdCard,
  ArrowRight,
  Footprints,
  Eye,
  EyeOff
} from 'lucide-react'

export function AuthPage() {
  const { login } = useAppStore()
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    nis: '',
    email: '',
    password: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    login({
      id: Date.now().toString(),
      name: formData.name || 'Santri',
      nis: formData.nis,
      email: formData.email,
      isVip: false,
      memberSince: new Date().toISOString()
    })
    
    setIsLoading(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Quick login options for demo
  const quickLogins = [
    { name: 'Ustadz Ahmad', nis: '2024001' },
    { name: 'Ustadz Zaki', nis: '2024002' },
    { name: 'Admin', nis: 'ADMIN001' },
    { name: 'Santri Baru', nis: '2024100' }
  ]

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-navy via-navy-light to-navy flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-green rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange rounded-2xl mb-4">
            <Footprints size={40} className="text-navy" />
          </div>
          <h1 className="text-3xl font-bold text-white">LockerStep</h1>
          <p className="text-white/60 mt-2">Sistem Peminjaman Sandal Digital</p>
        </div>

        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl">
              {isLogin ? 'Selamat Datang!' : 'Daftar Akun'}
            </CardTitle>
            <CardDescription className="text-base">
              {"Assalamu'alaikum! Silakan "}{isLogin ? 'masuk' : 'daftar'}{' untuk mengelola peminjaman sandalmu.'}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User size={16} className="text-muted-foreground" />
                    Nama Lengkap
                  </Label>
                  <Input
                    id="name"
                    placeholder="Masukkan nama lengkap"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required={!isLogin}
                  />
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="nis" className="flex items-center gap-2">
                  <IdCard size={16} className="text-muted-foreground" />
                  Nomor Induk Santri (NIS)
                </Label>
                <Input
                  id="nis"
                  placeholder="Contoh: 2024001"
                  value={formData.nis}
                  onChange={(e) => handleInputChange('nis', e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail size={16} className="text-muted-foreground" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock size={16} className="text-muted-foreground" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-navy hover:bg-navy-light text-white"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Memproses...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {isLogin ? 'Masuk' : 'Daftar'}
                    <ArrowRight size={18} />
                  </span>
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  atau login cepat (demo)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {quickLogins.map((user) => (
                <Button
                  key={user.nis}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => {
                    setFormData({
                      name: user.name,
                      nis: user.nis,
                      email: `${user.nis.toLowerCase()}@lockerstep.id`,
                      password: 'demo123'
                    })
                  }}
                >
                  {user.name}
                </Button>
              ))}
            </div>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">
                {isLogin ? 'Belum punya akun? ' : 'Sudah punya akun? '}
              </span>
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-orange hover:text-orange-light font-medium"
              >
                {isLogin ? 'Daftar Sekarang' : 'Masuk'}
              </button>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-white/40 text-xs mt-6">
          Dengan masuk, Anda menyetujui Syarat & Ketentuan LockerStep
        </p>
      </div>
    </div>
  )
}
