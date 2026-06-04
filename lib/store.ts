import { create } from 'zustand'

export type Screen = 'landing' | 'auth' | 'dashboard' | 'checkout' | 'admin'

export interface Sandal {
  id: string
  name: string
  brand: string
  price: number
  image: string
  color: string
  sizes: number[]
  description: string
  stock: number
}

export interface CartItem {
  sandal: Sandal
  quantity: number
  months: number
  size: number
}

export interface User {
  id: string
  name: string
  nis: string
  email: string
  isVip: boolean
  memberSince: string
}

export interface Rental {
  id: string
  sandal: Sandal
  lockerCode: string
  startDate: string
  endDate: string
  status: 'active' | 'returned' | 'overdue'
  deliveryStatus: 'ordered' | 'preparing' | 'delivering' | 'delivered'
}

export interface AdminStats {
  totalRentals: number
  activeRentals: number
  totalRevenue: number
  totalUsers: number
}

interface AppState {
  currentScreen: Screen
  setScreen: (screen: Screen) => void
  
  // Auth
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  
  // Cart
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (sandalId: string) => void
  clearCart: () => void
  
  // Rentals
  rentals: Rental[]
  addRental: (rental: Rental) => void
  
  // Inventory Management
  inventory: Sandal[]
  deductStock: (sandalId: string, quantity: number) => void
  restockSandal: (sandalId: string, quantity: number) => void
  addSandal: (sandal: Sandal) => void
  
  // Delivery
  deliveryOption: 'locker' | 'delivery'
  setDeliveryOption: (option: 'locker' | 'delivery') => void
  
  // Peak hour booking
  isPeakHourBooking: boolean
  setPeakHourBooking: (value: boolean) => void
  
  // Admin
  adminStats: AdminStats
}

const VIP_NAMES = [
  'Ustadz Ahmad',
  'Ustadz Zaki',
  'Ustadz Ridho',
  'Ustadz Fauzi',
  'Ustadz Hamzah'
]

export const initialSandals: Sandal[] = [
  {
    id: '1',
    name: 'Swallow Classic',
    brand: 'Swallow',
    price: 5000,
    image: '/sandals/swallow.png',
    color: 'Neon Orange',
    sizes: [38, 39, 40, 41, 42, 43],
    description: 'Sandal klasik yang nyaman untuk aktivitas harian',
    stock: 10
  },
  {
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
  {
    id: '3',
    name: 'Eiger Premium',
    brand: 'Eiger',
    price: 15000,
    image: '/sandals/eiger.png',
    color: 'Safety Orange',
    sizes: [39, 40, 41, 42, 43, 44, 45],
    description: 'Sandal premium dengan teknologi kenyamanan maksimal',
    stock: 5
  }
]

// Keep sandals export for backward compatibility, but use inventory from store
export const sandals = initialSandals

export const useAppStore = create<AppState>((set) => ({
  currentScreen: 'landing',
  setScreen: (screen) => set({ currentScreen: screen }),
  
  user: null,
  isAuthenticated: false,
  login: (user) => {
    const isVip = VIP_NAMES.some(name => 
      user.name.toLowerCase().includes(name.toLowerCase())
    )
    set({ 
      user: { ...user, isVip }, 
      isAuthenticated: true,
      currentScreen: 'dashboard'
    })
  },
  logout: () => set({ 
    user: null, 
    isAuthenticated: false, 
    currentScreen: 'landing',
    cart: [],
    rentals: []
  }),
  
  cart: [],
  addToCart: (item) => set((state) => ({
    cart: [...state.cart.filter(i => i.sandal.id !== item.sandal.id), item]
  })),
  removeFromCart: (sandalId) => set((state) => ({
    cart: state.cart.filter(i => i.sandal.id !== sandalId)
  })),
  clearCart: () => set({ cart: [] }),
  
  rentals: [],
  addRental: (rental) => set((state) => ({
    rentals: [...state.rentals, rental]
  })),
  
  inventory: initialSandals,
  deductStock: (sandalId, quantity) => set((state) => ({
    inventory: state.inventory.map(sandal => 
      sandal.id === sandalId 
        ? { ...sandal, stock: Math.max(0, sandal.stock - quantity) }
        : sandal
    )
  })),
  restockSandal: (sandalId, quantity) => set((state) => ({
    inventory: state.inventory.map(sandal =>
      sandal.id === sandalId
        ? { ...sandal, stock: sandal.stock + quantity }
        : sandal
    )
  })),
  addSandal: (sandal) => set((state) => ({
    inventory: [...state.inventory, sandal]
  })),
  
  deliveryOption: 'locker',
  setDeliveryOption: (option) => set({ deliveryOption: option }),
  
  isPeakHourBooking: false,
  setPeakHourBooking: (value) => set({ isPeakHourBooking: value }),
  
  adminStats: {
    totalRentals: 1247,
    activeRentals: 89,
    totalRevenue: 15750000,
    totalUsers: 432
  }
}))
