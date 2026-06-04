'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  BarChart3, 
  Users, 
  Footprints,
  DollarSign,
  TrendingUp,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Plus,
  Package,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Download,
  Lock,
  Unlock,
  RefreshCw,
  Power
} from 'lucide-react'

// Mock data for admin
const mockUsers = [
  { id: '1', name: 'Ahmad Fauzan', nis: '2024001', email: 'ahmad@email.com', status: 'active', rentals: 2 },
  { id: '2', name: 'Zaki Rahman', nis: '2024002', email: 'zaki@email.com', status: 'active', rentals: 1 },
  { id: '3', name: 'Ridho Pratama', nis: '2024003', email: 'ridho@email.com', status: 'inactive', rentals: 0 },
  { id: '4', name: 'Fauzi Akbar', nis: '2024004', email: 'fauzi@email.com', status: 'active', rentals: 3 },
  { id: '5', name: 'Hamzah Yusuf', nis: '2024005', email: 'hamzah@email.com', status: 'active', rentals: 1 },
]

const mockRentals = [
  { id: 'R001', user: 'Ahmad Fauzan', sandal: 'Fipper Premium', locker: '#LS-9921', status: 'active', dueDate: '2024-02-15' },
  { id: 'R002', user: 'Zaki Rahman', sandal: 'Swallow Classic', locker: '#LS-8832', status: 'active', dueDate: '2024-02-20' },
  { id: 'R003', user: 'Fauzi Akbar', sandal: 'Skechers Comfort', locker: '#LS-7743', status: 'overdue', dueDate: '2024-01-30' },
  { id: 'R004', user: 'Hamzah Yusuf', sandal: 'Crocs Lite', locker: '#LS-6654', status: 'returned', dueDate: '2024-01-25' },
]

export function AdminPage() {
  const { adminStats, user, inventory, restockSandal, addSandal } = useAppStore()
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'rentals' | 'inventory' | 'sandal-types' | 'lockers'>('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [restockAmounts, setRestockAmounts] = useState<Record<string, number>>({})
  const [restockSuccess, setRestockSuccess] = useState<string | null>(null)
  
  // State untuk menambah tipe sandal baru
  const [newSandal, setNewSandal] = useState({
    name: '',
    brand: '',
    price: 0,
    color: '',
    description: '',
    stock: 10,
    sizes: [38, 39, 40, 41, 42, 43]
  })
  const [addSandalSuccess, setAddSandalSuccess] = useState<string | null>(null)

  // Check if user is admin
  if (user?.name !== 'Admin') {
    return (
      <div className="min-h-screen pt-20 pb-12 bg-background">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardContent className="py-12">
              <div className="w-20 h-20 mx-auto bg-destructive/10 rounded-full flex items-center justify-center mb-4">
                <AlertCircle size={40} className="text-destructive" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Akses Ditolak</h3>
              <p className="text-muted-foreground">
                Halaman ini hanya dapat diakses oleh administrator.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const stats = [
    { 
      label: 'Total Peminjaman', 
      value: adminStats.totalRentals.toLocaleString('id-ID'), 
      icon: Package, 
      color: 'text-orange',
      bgColor: 'bg-orange/10',
      change: '+12%'
    },
    { 
      label: 'Peminjaman Aktif', 
      value: adminStats.activeRentals.toString(), 
      icon: Footprints, 
      color: 'text-green',
      bgColor: 'bg-green/10',
      change: '+10%'
    },
    { 
      label: 'Total Pendapatan', 
      value: `Rp ${(adminStats.totalRevenue / 1000000).toFixed(1)}jt`, 
      icon: DollarSign, 
      color: 'text-navy',
      bgColor: 'bg-navy/10',
      change: '+18%'
    },
    { 
      label: 'Total Pengguna', 
      value: adminStats.totalUsers.toString(), 
      icon: Users, 
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      change: '+8%'
    },
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Pengguna', icon: Users },
    { id: 'rentals', label: 'Peminjaman', icon: Package },
    { id: 'inventory', label: 'Inventaris', icon: Footprints },
    { id: 'sandal-types', label: 'Tipe Sandal', icon: Plus },
    { id: 'lockers', label: 'Kontrol Loker', icon: Lock },
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green/10 text-green border-green/20',
      inactive: 'bg-muted text-muted-foreground border-muted',
      overdue: 'bg-destructive/10 text-destructive border-destructive/20',
      returned: 'bg-navy/10 text-navy border-navy/20'
    }
    const labels = {
      active: 'Aktif',
      inactive: 'Nonaktif',
      overdue: 'Terlambat',
      returned: 'Dikembalikan'
    }
    return (
      <Badge variant="outline" className={styles[status as keyof typeof styles]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Kelola sistem LockerStep</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download size={16} className="mr-2" />
              Export Data
            </Button>
            <Button size="sm" className="bg-orange hover:bg-orange-light text-navy">
              <Plus size={16} className="mr-2" />
              Tambah Data
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp size={14} className="text-green" />
                      <span className="text-sm text-green">{stat.change}</span>
                      <span className="text-sm text-muted-foreground">vs bulan lalu</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon size={24} className={stat.color} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={activeTab === tab.id ? 'bg-navy hover:bg-navy-light' : ''}
            >
              <tab.icon size={16} className="mr-2" />
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Rentals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="text-orange" size={20} />
                  Peminjaman Terbaru
                </CardTitle>
                <CardDescription>5 peminjaman terakhir</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRentals.slice(0, 5).map((rental) => (
                    <div key={rental.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center">
                          <Footprints size={20} className="text-orange" />
                        </div>
                        <div>
                          <p className="font-medium">{rental.user}</p>
                          <p className="text-sm text-muted-foreground">{rental.sandal}</p>
                        </div>
                      </div>
                      {getStatusBadge(rental.status)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="text-orange" size={20} />
                  Status Inventaris
                </CardTitle>
                <CardDescription>Ketersediaan sandal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {inventory.map((sandal) => {
                    const maxStock = sandal.id === '1' ? 20 : sandal.id === '2' ? 24 : 15
                    const percentage = (sandal.stock / maxStock) * 100
                    return (
                      <div key={sandal.id}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{sandal.name}</span>
                          <Badge 
                            variant={sandal.stock > 5 ? 'default' : sandal.stock > 0 ? 'secondary' : 'destructive'}
                            className={sandal.stock > 5 ? 'bg-green/10 text-green border-green/20' : sandal.stock > 0 ? 'bg-orange/10 text-orange border-orange/20' : ''}
                          >
                            {sandal.stock} tersedia
                          </Badge>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              percentage > 50 ? 'bg-green' : percentage > 20 ? 'bg-orange' : 'bg-destructive'
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'users' && (
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Manajemen Pengguna</CardTitle>
                  <CardDescription>{mockUsers.length} pengguna terdaftar</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      placeholder="Cari pengguna..." 
                      className="pl-9 w-[200px]"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter size={16} />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Nama</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">NIS</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Email</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Peminjaman</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers
                      .filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((user) => (
                      <tr key={user.id} className="border-b last:border-0 hover:bg-muted/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center text-white text-sm font-medium">
                              {user.name.charAt(0)}
                            </div>
                            <span className="font-medium">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono text-sm">{user.nis}</td>
                        <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                        <td className="py-3 px-4">{getStatusBadge(user.status)}</td>
                        <td className="py-3 px-4">{user.rentals}</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Eye size={14} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit size={14} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'rentals' && (
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Manajemen Peminjaman</CardTitle>
                  <CardDescription>Semua transaksi peminjaman</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      placeholder="Cari peminjaman..." 
                      className="pl-9 w-[200px]"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Calendar size={16} />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">ID</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Pengguna</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Sandal</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Loker</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Jatuh Tempo</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRentals.map((rental) => (
                      <tr key={rental.id} className="border-b last:border-0 hover:bg-muted/50">
                        <td className="py-3 px-4 font-mono text-sm">{rental.id}</td>
                        <td className="py-3 px-4 font-medium">{rental.user}</td>
                        <td className="py-3 px-4">{rental.sandal}</td>
                        <td className="py-3 px-4 font-mono text-orange font-bold">{rental.locker}</td>
                        <td className="py-3 px-4 text-muted-foreground">{rental.dueDate}</td>
                        <td className="py-3 px-4">{getStatusBadge(rental.status)}</td>
                        <td className="py-3 px-4 text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical size={14} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-6">
            {restockSuccess && (
              <div className="p-4 bg-green/10 border border-green/20 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="text-green" size={20} />
                <span className="text-green font-medium">{restockSuccess}</span>
              </div>
            )}
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {inventory.map((sandal) => {
                const maxStock = sandal.id === '1' ? 20 : sandal.id === '2' ? 24 : 15
                const rentedEstimate = maxStock - sandal.stock
                const handleRestock = () => {
                  const amount = restockAmounts[sandal.id] || 0
                  if (amount > 0) {
                    restockSandal(sandal.id, amount)
                    setRestockSuccess(`Berhasil menambah ${amount} stok untuk ${sandal.name}!`)
                    setRestockAmounts(prev => ({ ...prev, [sandal.id]: 0 }))
                    setTimeout(() => setRestockSuccess(null), 3000)
                  }
                }
                return (
                  <Card key={sandal.id} className="overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange/20 to-green/20 rounded-xl flex items-center justify-center">
                          <Footprints size={32} className="text-orange" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{sandal.name}</h3>
                          <p className="text-sm text-muted-foreground">{sandal.brand}</p>
                          <p className="text-sm font-medium text-navy">Rp {sandal.price.toLocaleString('id-ID')}/bln</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 bg-muted/50 rounded-lg">
                          <p className="text-lg font-bold text-navy">{maxStock}</p>
                          <p className="text-xs text-muted-foreground">Kapasitas</p>
                        </div>
                        <div className="p-2 bg-green/10 rounded-lg">
                          <p className="text-lg font-bold text-green">{sandal.stock}</p>
                          <p className="text-xs text-muted-foreground">Tersedia</p>
                        </div>
                        <div className="p-2 bg-orange/10 rounded-lg">
                          <p className="text-lg font-bold text-orange">{rentedEstimate > 0 ? rentedEstimate : 0}</p>
                          <p className="text-xs text-muted-foreground">Disewa</p>
                        </div>
                      </div>

                      {/* Stock Status Badge */}
                      <div className="flex justify-center">
                        <Badge 
                          variant={sandal.stock > 5 ? 'default' : sandal.stock > 0 ? 'secondary' : 'destructive'}
                          className={`${sandal.stock > 5 ? 'bg-green/10 text-green border-green/20' : sandal.stock > 0 ? 'bg-orange/10 text-orange border-orange/20' : ''}`}
                        >
                          Stok Tersedia: {sandal.stock} pasang
                        </Badge>
                      </div>

                      {/* Restock Input */}
                      <div className="pt-4 border-t space-y-3">
                        <p className="text-sm font-medium text-muted-foreground">Restock Sandal</p>
                        <div className="flex gap-2">
                          <Input 
                            type="number"
                            min="0"
                            placeholder="Jumlah"
                            value={restockAmounts[sandal.id] || ''}
                            onChange={(e) => setRestockAmounts(prev => ({ 
                              ...prev, 
                              [sandal.id]: parseInt(e.target.value) || 0 
                            }))}
                            className="flex-1"
                          />
                          <Button 
                            size="sm" 
                            className="bg-green hover:bg-green/90 text-white"
                            onClick={handleRestock}
                            disabled={!restockAmounts[sandal.id] || restockAmounts[sandal.id] <= 0}
                          >
                            <Plus size={14} className="mr-1" />
                            Update
                          </Button>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Edit size={14} className="mr-1" />
                          Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => {
                            setRestockAmounts(prev => ({ ...prev, [sandal.id]: 5 }))
                          }}
                        >
                          <Plus size={14} className="mr-1" />
                          +5 Stok
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {activeTab === 'sandal-types' && (
          <div className="space-y-6">
            {addSandalSuccess && (
              <div className="p-4 bg-green/10 border border-green/20 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="text-green" size={20} />
                <span className="text-green font-medium">{addSandalSuccess}</span>
              </div>
            )}

            {/* Form Tambah Tipe Sandal */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="text-orange" size={20} />
                  Tambah Tipe Sandal Baru
                </CardTitle>
                <CardDescription>Masukkan informasi tipe sandal baru yang ingin ditambahkan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="sandal-name" className="text-base font-medium mb-2 block">
                        Nama Sandal <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="sandal-name"
                        placeholder="Contoh: Sandal Crocs"
                        value={newSandal.name}
                        onChange={(e) => setNewSandal({ ...newSandal, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="sandal-brand" className="text-base font-medium mb-2 block">
                        Brand <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="sandal-brand"
                        placeholder="Contoh: Crocs"
                        value={newSandal.brand}
                        onChange={(e) => setNewSandal({ ...newSandal, brand: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="sandal-price" className="text-base font-medium mb-2 block">
                        Harga (Rp/bulan) <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="sandal-price"
                        type="number"
                        placeholder="Contoh: 8000"
                        value={newSandal.price || ''}
                        onChange={(e) => setNewSandal({ ...newSandal, price: parseInt(e.target.value) || 0 })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="sandal-color" className="text-base font-medium mb-2 block">
                        Warna <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="sandal-color"
                        placeholder="Contoh: Biru Elektrik"
                        value={newSandal.color}
                        onChange={(e) => setNewSandal({ ...newSandal, color: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="sandal-description" className="text-base font-medium mb-2 block">
                        Deskripsi <span className="text-destructive">*</span>
                      </Label>
                      <textarea
                        id="sandal-description"
                        placeholder="Deskripsi lengkap sandal..."
                        value={newSandal.description}
                        onChange={(e) => setNewSandal({ ...newSandal, description: e.target.value })}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2 focus:ring-offset-background min-h-24 resize-none"
                      />
                    </div>

                    <div>
                      <Label htmlFor="sandal-stock" className="text-base font-medium mb-2 block">
                        Stok Awal <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="sandal-stock"
                        type="number"
                        placeholder="Contoh: 10"
                        value={newSandal.stock || ''}
                        onChange={(e) => setNewSandal({ ...newSandal, stock: parseInt(e.target.value) || 0 })}
                      />
                    </div>

                    <div>
                      <Label className="text-base font-medium mb-2 block">
                        Ukuran Tersedia <span className="text-destructive">*</span>
                      </Label>
                      <div className="p-3 bg-muted/50 rounded-md">
                        <p className="text-sm text-muted-foreground mb-2">
                          {newSandal.sizes.join(', ')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Format standar untuk semua sandal
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <Button
                    className="bg-orange hover:bg-orange-light text-navy flex-1"
                    onClick={() => {
                      if (!newSandal.name || !newSandal.brand || !newSandal.price || !newSandal.color || !newSandal.description || newSandal.stock <= 0) {
                        alert('Mohon lengkapi semua field yang diperlukan!')
                        return
                      }

                      const sandalId = (Math.max(...inventory.map(s => parseInt(s.id) || 0)) + 1).toString()
                      const newSandalData = {
                        id: sandalId,
                        name: newSandal.name,
                        brand: newSandal.brand,
                        price: newSandal.price,
                        color: newSandal.color,
                        description: newSandal.description,
                        stock: newSandal.stock,
                        sizes: newSandal.sizes,
                        image: '/sandals/default.png' // Default image
                      }

                      addSandal(newSandalData)
                      setAddSandalSuccess(`Berhasil menambahkan sandal "${newSandal.name}" ke dalam sistem!`)
                      setNewSandal({
                        name: '',
                        brand: '',
                        price: 0,
                        color: '',
                        description: '',
                        stock: 10,
                        sizes: [38, 39, 40, 41, 42, 43]
                      })
                      setTimeout(() => setAddSandalSuccess(null), 5000)
                    }}
                  >
                    <Plus size={16} className="mr-2" />
                    Tambahkan Tipe Sandal
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setNewSandal({
                        name: '',
                        brand: '',
                        price: 0,
                        color: '',
                        description: '',
                        stock: 10,
                        sizes: [38, 39, 40, 41, 42, 43]
                      })
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Daftar Tipe Sandal yang Ada */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Footprints className="text-navy" size={20} />
                  Daftar Tipe Sandal ({inventory.length})
                </CardTitle>
                <CardDescription>Semua tipe sandal yang tersedia di sistem</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Nama Sandal</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Harga/Bulan</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Warna</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Stok</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventory.map((sandal) => (
                        <tr key={sandal.id} className="border-b last:border-0 hover:bg-muted/50">
                          <td className="py-3 px-4 font-medium">{sandal.name}</td>
                          <td className="py-3 px-4">{sandal.brand}</td>
                          <td className="py-3 px-4 font-mono">Rp {sandal.price.toLocaleString('id-ID')}</td>
                          <td className="py-3 px-4">{sandal.color}</td>
                          <td className="py-3 px-4">
                            <Badge variant={sandal.stock > 5 ? 'default' : sandal.stock > 0 ? 'secondary' : 'destructive'}
                              className={`${sandal.stock > 5 ? 'bg-green/10 text-green border-green/20' : sandal.stock > 0 ? 'bg-orange/10 text-orange border-orange/20' : ''}`}
                            >
                              {sandal.stock} unit
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className="bg-green/10 text-green border border-green/20">Aktif</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'lockers' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="text-orange" size={20} />
                  Kontrol Loker Digital
                </CardTitle>
                <CardDescription>
                  Kelola loker station secara remote. Fitur ini terhubung ke perangkat IoT (Arduino/ESP32).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['LS-9921', 'LS-8832', 'LS-7743', 'LS-6654', 'LS-5565', 'LS-4476'].map((locker, index) => {
                    const isOccupied = index < 4
                    const isOnline = index !== 2
                    return (
                      <div 
                        key={locker}
                        className={`p-4 rounded-xl border-2 ${
                          isOccupied 
                            ? 'border-orange/30 bg-orange/5' 
                            : 'border-green/30 bg-green/5'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              isOccupied ? 'bg-orange text-navy' : 'bg-green text-white'
                            }`}>
                              {isOccupied ? <Lock size={20} /> : <Unlock size={20} />}
                            </div>
                            <div>
                              <p className="font-bold font-mono">#{locker}</p>
                              <p className="text-xs text-muted-foreground">
                                {isOccupied ? 'Terisi' : 'Kosong'}
                              </p>
                            </div>
                          </div>
                          <div className={`w-3 h-3 rounded-full ${
                            isOnline ? 'bg-green' : 'bg-destructive'
                          }`} title={isOnline ? 'Online' : 'Offline'} />
                        </div>
                        
                        {isOccupied && (
                          <div className="mb-4 p-2 bg-background rounded-lg text-sm">
                            <p className="text-muted-foreground">Pengguna:</p>
                            <p className="font-medium">{mockRentals[index]?.user || 'Unknown'}</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={() => alert(`Kode loker #${locker} berhasil direset!`)}
                          >
                            <RefreshCw size={14} className="mr-1" />
                            Reset Kode
                          </Button>
                          <Button 
                            variant={isOccupied ? 'default' : 'outline'}
                            size="sm" 
                            className={`flex-1 ${isOccupied ? 'bg-orange hover:bg-orange-light text-navy' : ''}`}
                            onClick={() => alert(`Loker #${locker} ${isOccupied ? 'dibuka' : 'sudah kosong'}!`)}
                          >
                            <Power size={14} className="mr-1" />
                            {isOccupied ? 'Buka Loker' : 'Test'}
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statistik Loker</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-xl">
                    <p className="text-3xl font-bold text-navy">6</p>
                    <p className="text-sm text-muted-foreground">Total Loker</p>
                  </div>
                  <div className="text-center p-4 bg-orange/10 rounded-xl">
                    <p className="text-3xl font-bold text-orange">4</p>
                    <p className="text-sm text-muted-foreground">Terisi</p>
                  </div>
                  <div className="text-center p-4 bg-green/10 rounded-xl">
                    <p className="text-3xl font-bold text-green">2</p>
                    <p className="text-sm text-muted-foreground">Kosong</p>
                  </div>
                  <div className="text-center p-4 bg-destructive/10 rounded-xl">
                    <p className="text-3xl font-bold text-destructive">1</p>
                    <p className="text-sm text-muted-foreground">Offline</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
