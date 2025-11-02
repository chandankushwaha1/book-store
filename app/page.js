'use client'

import { useState, useEffect } from 'react'
import { Book, ShoppingCart, Heart, User, Search, Menu, X, Star, TrendingUp, Award, Truck, Shield, ChevronRight, Mail, Facebook, Twitter, Instagram, Linkedin, BookOpen, Users, Package, DollarSign, BarChart3, Plus, Edit, Trash2, Eye, LogOut, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Mock book data
const mockBooks = [
  // Fiction
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig', category: 'Fiction', price: 24.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A dazzling novel about all the choices that go into a life well lived.', stock: 45, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 2, title: 'Where the Crawdads Sing', author: 'Delia Owens', category: 'Fiction', price: 22.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A powerful tale of isolation and survival in the marshlands.', stock: 32, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 3, title: 'The Seven Husbands', author: 'Taylor Jenkins Reid', category: 'Fiction', price: 26.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1604866830893-c13cafa515d5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A captivating story of Hollywood legend Evelyn Hugo.', stock: 28, featured: false, retailerId: 'retailer@gmail.com' },
  
  // Non-Fiction
  { id: 4, title: 'Sapiens', author: 'Yuval Noah Harari', category: 'Non-Fiction', price: 28.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A brief history of humankind from the Stone Age to modern times.', stock: 56, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 5, title: 'Educated', author: 'Tara Westover', category: 'Non-Fiction', price: 25.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85', description: 'A memoir about education, transformation, and resilience.', stock: 41, featured: true, retailerId: 'retailer@gmail.com' },
  
  // Science & Technology
  { id: 6, title: 'Brief Answers to Big Questions', author: 'Stephen Hawking', category: 'Science & Technology', price: 29.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'Final thoughts on the biggest questions in science.', stock: 38, featured: false, retailerId: 'retailer@gmail.com' },
  { id: 7, title: 'The Code Breaker', author: 'Walter Isaacson', category: 'Science & Technology', price: 32.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'Jennifer Doudna and the future of the human race.', stock: 25, featured: false, retailerId: 'retailer@gmail.com' },
  
  // Business & Finance
  { id: 8, title: 'Atomic Habits', author: 'James Clear', category: 'Business & Finance', price: 27.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1604866830893-c13cafa515d5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'Transform your life with tiny changes and remarkable results.', stock: 67, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 9, title: 'Think and Grow Rich', author: 'Napoleon Hill', category: 'Business & Finance', price: 19.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'The timeless classic on achieving success and wealth.', stock: 52, featured: false, retailerId: 'retailer@gmail.com' },
  
  // Self-Help
  { id: 10, title: 'The Power of Now', author: 'Eckhart Tolle', category: 'Self-Help', price: 23.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85', description: 'A guide to spiritual enlightenment and living in the present.', stock: 44, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 11, title: 'You Are a Badass', author: 'Jen Sincero', category: 'Self-Help', price: 21.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'How to stop doubting your greatness and start living.', stock: 39, featured: false, retailerId: 'retailer@gmail.com' },
  
  // Mystery & Thriller
  { id: 12, title: 'The Silent Patient', author: 'Alex Michaelides', category: 'Mystery & Thriller', price: 24.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A psychological thriller that will keep you guessing.', stock: 35, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 13, title: 'Gone Girl', author: 'Gillian Flynn', category: 'Mystery & Thriller', price: 23.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1604866830893-c13cafa515d5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwyfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A twisted tale of marriage and deception.', stock: 29, featured: false, retailerId: 'retailer@gmail.com' },
  
  // Romance
  { id: 14, title: 'The Love Hypothesis', author: 'Ali Hazelwood', category: 'Romance', price: 22.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A delightful contemporary romance set in academia.', stock: 48, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 15, title: 'People We Meet on Vacation', author: 'Emily Henry', category: 'Romance', price: 21.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85', description: 'A heartwarming story of friendship turning into love.', stock: 42, featured: false, retailerId: 'retailer@gmail.com' },
  
  // Children's Books
  { id: 16, title: 'The Very Hungry Caterpillar', author: 'Eric Carle', category: "Children's Books", price: 15.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'A beloved classic about a caterpillar\'s journey.', stock: 75, featured: true, retailerId: 'retailer@gmail.com' },
  { id: 17, title: 'Where the Wild Things Are', author: 'Maurice Sendak', category: "Children's Books", price: 17.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85', description: 'An imaginative adventure to a land of wild things.', stock: 63, featured: false, retailerId: 'retailer@gmail.com' },
]

const mockBlogs = [
  {
    id: 1,
    title: '10 Must-Read Books of 2025',
    excerpt: 'Discover the most anticipated and critically acclaimed books of this year...',
    image: 'https://images.unsplash.com/photo-1578511161102-485cc0775c6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxib29rc3RvcmV8ZW58MHx8fHwxNzYyMDg4MjA2fDA&ixlib=rb-4.1.0&q=85',
    date: 'May 15, 2025',
    author: 'Sarah Johnson'
  },
  {
    id: 2,
    title: 'The Benefits of Reading Before Bed',
    excerpt: 'How a nightly reading routine can transform your sleep and well-being...',
    image: 'https://images.unsplash.com/photo-1598024055266-e772a5f8c128?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHw0fHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNXww&ixlib=rb-4.1.0&q=85',
    date: 'May 10, 2025',
    author: 'Michael Chen'
  },
  {
    id: 3,
    title: 'Building Your Personal Library',
    excerpt: 'Tips and tricks for curating a collection that reflects your personality...',
    image: 'https://images.unsplash.com/photo-1553729784-e91953dec042?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85',
    date: 'May 5, 2025',
    author: 'Emma Williams'
  }
]

const mockTestimonials = [
  {
    id: 1,
    name: 'Jessica Martinez',
    role: 'Book Enthusiast',
    content: 'The best online bookstore I\'ve ever used! Fast delivery, amazing selection, and the prices are unbeatable.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85'
  },
  {
    id: 2,
    name: 'David Thompson',
    role: 'Regular Customer',
    content: 'I love the variety of books available. The website is easy to navigate and the customer service is excellent!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNHww&ixlib=rb-4.1.0&q=85'
  },
  {
    id: 3,
    name: 'Rachel Green',
    role: 'Teacher',
    content: 'Perfect for finding educational books for my students. The wishlist feature helps me keep track of books I want to order.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1598024055266-e772a5f8c128?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHw0fHxyZWFkaW5nfGVufDB8fHx8MTc2MjA4ODIxNXww&ixlib=rb-4.1.0&q=85'
  }
]

export default function App() {
  const [user, setUser] = useState(null)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [books, setBooks] = useState(mockBooks)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [selectedBook, setSelectedBook] = useState(null)
  const [showBookDialog, setShowBookDialog] = useState(false)
  const [orders, setOrders] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutForm, setCheckoutForm] = useState({ name: '', email: '', address: '', phone: '' })
  
  // Retailer states
  const [showBookForm, setShowBookForm] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    category: 'Fiction',
    price: '',
    description: '',
    stock: '',
    image: ''
  })

  const categories = ['All', 'Fiction', 'Non-Fiction', 'Science & Technology', 'Business & Finance', 'Self-Help', 'Mystery & Thriller', 'Romance', "Children's Books"]

  const handleLogin = () => {
    if (loginEmail === 'admin@gmail.com' && loginPassword === 'admin123') {
      setUser({ email: loginEmail, role: 'admin', name: 'Admin User' })
      setShowLoginDialog(false)
    } else if (loginEmail === 'retailer@gmail.com' && loginPassword === 'retailer123') {
      setUser({ email: loginEmail, role: 'retailer', name: 'Retailer User' })
      setShowLoginDialog(false)
    } else if (loginEmail === 'user@gmail.com' && loginPassword === 'user@123') {
      setUser({ email: loginEmail, role: 'customer', name: 'Customer User' })
      setShowLoginDialog(false)
    } else {
      alert('Invalid credentials')
    }
    setLoginEmail('')
    setLoginPassword('')
  }

  const handleLogout = () => {
    setUser(null)
    setCart([])
    setWishlist([])
    setOrders([])
  }

  const addToCart = (book) => {
    const existing = cart.find(item => item.id === book.id)
    if (existing) {
      setCart(cart.map(item => 
        item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCart([...cart, { ...book, quantity: 1 }])
    }
  }

  const removeFromCart = (bookId) => {
    setCart(cart.filter(item => item.id !== bookId))
  }

  const updateCartQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(bookId)
    } else {
      setCart(cart.map(item => 
        item.id === bookId ? { ...item, quantity } : item
      ))
    }
  }

  const toggleWishlist = (book) => {
    if (wishlist.find(item => item.id === book.id)) {
      setWishlist(wishlist.filter(item => item.id !== book.id))
    } else {
      setWishlist([...wishlist, book])
    }
  }

  const handleCheckout = () => {
    if (!user) {
      setShowLoginDialog(true)
      return
    }
    setShowCheckout(true)
  }

  const completeCheckout = () => {
    const newOrder = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
      date: new Date().toISOString(),
      status: 'Processing',
      customerEmail: user.email,
      ...checkoutForm
    }
    setOrders([...orders, newOrder])
    setCart([])
    setShowCheckout(false)
    setCheckoutForm({ name: '', email: '', address: '', phone: '' })
    alert('Order placed successfully!')
  }

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredBooks = books.filter(book => book.featured)

  // Retailer functions
  const handleAddBook = () => {
    const newBook = {
      id: Date.now(),
      ...bookForm,
      price: parseFloat(bookForm.price),
      stock: parseInt(bookForm.stock),
      rating: 4.5,
      featured: false,
      retailerId: user?.email,
      image: bookForm.image || 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxib29rc3xlbnwwfHx8fDE3NjIwODgyMTB8MA&ixlib=rb-4.1.0&q=85'
    }
    setBooks([...books, newBook])
    setShowBookForm(false)
    resetBookForm()
  }

  const handleUpdateBook = () => {
    setBooks(books.map(book => 
      book.id === editingBook.id ? { 
        ...book, 
        ...bookForm,
        price: parseFloat(bookForm.price),
        stock: parseInt(bookForm.stock)
      } : book
    ))
    setShowBookForm(false)
    setEditingBook(null)
    resetBookForm()
  }

  const handleDeleteBook = (bookId) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(book => book.id !== bookId))
    }
  }

  const resetBookForm = () => {
    setBookForm({
      title: '',
      author: '',
      category: 'Fiction',
      price: '',
      description: '',
      stock: '',
      image: ''
    })
  }

  const openEditBook = (book) => {
    setEditingBook(book)
    setBookForm({
      title: book.title,
      author: book.author,
      category: book.category,
      price: book.price.toString(),
      description: book.description,
      stock: book.stock.toString(),
      image: book.image
    })
    setShowBookForm(true)
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  // Statistics for dashboards
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = orders.length
  const totalCustomers = orders.filter((order, index, self) => 
    index === self.findIndex(o => o.customerEmail === order.customerEmail)
  ).length
  const totalBooks = books.length
  const retailerBooks = books.filter(book => book.retailerId === user?.email)
  const retailerOrders = orders.filter(order => 
    order.items.some(item => 
      books.find(book => book.id === item.id && book.retailerId === user?.email)
    )
  )

  // Landing Page
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-2xl font-bold text-slate-900">
                <BookOpen className="w-8 h-8 text-blue-600" />
                <span>BookHaven</span>
              </div>
              
              <nav className="hidden md:flex items-center gap-6">
                <a href="#home" className="text-slate-700 hover:text-blue-600 transition-colors">Home</a>
                <a href="#books" className="text-slate-700 hover:text-blue-600 transition-colors">Books</a>
                <a href="#about" className="text-slate-700 hover:text-blue-600 transition-colors">About</a>
                <a href="#blog" className="text-slate-700 hover:text-blue-600 transition-colors">Blog</a>
              </nav>

              <div className="flex items-center gap-4">
                <div className="relative hidden lg:block">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search books..."
                    className="pl-10 w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => alert('Please login to view wishlist')}
                >
                  <Heart className="w-5 h-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => alert('Please login to view cart')}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </Button>
                <Button onClick={() => setShowLoginDialog(true)}>
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section id="home" className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in">
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                  Discover Your Next
                  <span className="text-blue-600"> Great Read</span>
                </h1>
                <p className="text-xl text-slate-600">
                  Explore thousands of books across all genres. From bestsellers to hidden gems, find your perfect book today.
                </p>
                <div className="flex gap-4">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={() => document.getElementById('books').scrollIntoView({ behavior: 'smooth' })}>
                    Browse Books
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => setShowLoginDialog(true)}>
                    Get Started
                  </Button>
                </div>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl animate-slide-in-right">
                <img
                  src="https://images.unsplash.com/photo-1518373714866-3f1478910cc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxib29rc3RvcmV8ZW58MHx8fHwxNzYyMDg4MjA2fDA&ixlib=rb-4.1.0&q=85"
                  alt="Bookstore"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
                  <p className="text-slate-600 text-sm">On orders over $50</p>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
                  <p className="text-slate-600 text-sm">100% secure transactions</p>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Best Quality</h3>
                  <p className="text-slate-600 text-sm">Guaranteed authentic books</p>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">New Arrivals</h3>
                  <p className="text-slate-600 text-sm">Weekly fresh collections</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Books */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Books</h2>
              <p className="text-slate-600">Handpicked selections from our collection</p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {featuredBooks.slice(0, 4).map(book => (
                <Card key={book.id} className="hover:shadow-xl transition-shadow cursor-pointer group" onClick={() => { setSelectedBook(book); setShowBookDialog(true); }}>
                  <div className="relative h-64 overflow-hidden">
                    <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(book); }}
                    >
                      <Heart className={`w-4 h-4 ${wishlist.find(item => item.id === book.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-1 truncate">{book.title}</h3>
                    <p className="text-sm text-slate-600 mb-2">{book.author}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-blue-600">${book.price}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{book.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full" onClick={(e) => { e.stopPropagation(); addToCart(book); }}>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Books with Tabs */}
        <section id="books" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Browse Our Collection</h2>
              <p className="text-slate-600">Find books across all your favorite genres</p>
            </div>
            <Tabs defaultValue="All" className="w-full">
              <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8">
                {categories.map(category => (
                  <TabsTrigger key={category} value={category} onClick={() => setSelectedCategory(category)}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
              {categories.map(category => (
                <TabsContent key={category} value={category}>
                  <div className="grid md:grid-cols-4 gap-6">
                    {filteredBooks.slice(0, 8).map(book => (
                      <Card key={book.id} className="hover:shadow-xl transition-shadow cursor-pointer group" onClick={() => { setSelectedBook(book); setShowBookDialog(true); }}>
                        <div className="relative h-64 overflow-hidden">
                          <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          <Button
                            size="icon"
                            variant="secondary"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => { e.stopPropagation(); toggleWishlist(book); }}
                          >
                            <Heart className={`w-4 h-4 ${wishlist.find(item => item.id === book.id) ? 'fill-red-500 text-red-500' : ''}`} />
                          </Button>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-lg mb-1 truncate">{book.title}</h3>
                          <p className="text-sm text-slate-600 mb-2">{book.author}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xl font-bold text-blue-600">${book.price}</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm">{book.rating}</span>
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Button className="w-full" onClick={(e) => { e.stopPropagation(); addToCart(book); }}>
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
              <p className="text-blue-100">Join thousands of happy readers</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {mockTestimonials.map(testimonial => (
                <Card key={testimonial.id} className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden">
                        <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-blue-100">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-blue-50">{testimonial.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Latest from Our Blog</h2>
              <p className="text-slate-600">Tips, reviews, and reading recommendations</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {mockBlogs.map(blog => (
                <Card key={blog.id} className="hover:shadow-xl transition-shadow cursor-pointer group">
                  <div className="relative h-48 overflow-hidden">
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.author}</span>
                    </div>
                    <h3 className="font-semibold text-xl mb-3">{blog.title}</h3>
                    <p className="text-slate-600 mb-4">{blog.excerpt}</p>
                    <Button variant="link" className="p-0">
                      Read More <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardContent className="p-12 text-center">
                <Mail className="w-12 h-12 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
                <p className="text-blue-100 mb-6">Get the latest book releases, exclusive offers, and reading recommendations</p>
                <div className="flex gap-4 max-w-md mx-auto">
                  <Input placeholder="Enter your email" className="bg-white text-slate-900" />
                  <Button className="bg-white text-blue-600 hover:bg-blue-50">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 text-2xl font-bold mb-4">
                  <BookOpen className="w-8 h-8" />
                  <span>BookHaven</span>
                </div>
                <p className="text-slate-400">Your destination for discovering amazing books across all genres.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Categories</h4>
                <ul className="space-y-2 text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">Fiction</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Non-Fiction</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Children's Books</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <Button size="icon" variant="ghost" className="text-slate-400 hover:text-white">
                    <Facebook className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-slate-400 hover:text-white">
                    <Twitter className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-slate-400 hover:text-white">
                    <Instagram className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-slate-400 hover:text-white">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
              <p>&copy; 2025 BookHaven. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* Login Dialog */}
        <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Login to BookHaven</DialogTitle>
              <DialogDescription>
                Enter your credentials to access your account
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>
              <div className="text-sm text-slate-600">
                <p>Test credentials:</p>
                <p>Customer: user@gmail.com / user@123</p>
                <p>Retailer: retailer@gmail.com / retailer123</p>
                <p>Admin: admin@gmail.com / admin123</p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowLoginDialog(false)}>Cancel</Button>
              <Button onClick={handleLogin}>Login</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Book Details Dialog */}
        <Dialog open={showBookDialog} onOpenChange={setShowBookDialog}>
          <DialogContent className="max-w-2xl">
            {selectedBook && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="h-96">
                  <img src={selectedBook.image} alt={selectedBook.title} className="w-full h-full object-cover rounded-lg" />
                </div>
                <div>
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{selectedBook.title}</DialogTitle>
                    <DialogDescription className="text-lg">{selectedBook.author}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="flex items-center gap-4">
                      <Badge>{selectedBook.category}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{selectedBook.rating}</span>
                      </div>
                    </div>
                    <p className="text-slate-600">{selectedBook.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-blue-600">${selectedBook.price}</span>
                      <span className="text-sm text-slate-600">{selectedBook.stock} in stock</span>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => { addToCart(selectedBook); setShowBookDialog(false); }}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => toggleWishlist(selectedBook)}>
                        <Heart className={`w-5 h-5 ${wishlist.find(item => item.id === selectedBook.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // Admin Dashboard
  if (user.role === 'admin') {
    return (
      <div className="min-h-screen bg-slate-50 flex">
        {/* Sidebar - Fixed */}
        <aside className="w-64 bg-white border-r border-slate-200 fixed left-0 top-0 bottom-0 flex flex-col">
          <div className="flex items-center gap-2 text-xl font-bold text-slate-900 p-6 border-b border-slate-200">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <span>Admin Panel</span>
          </div>
          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <Book className="w-4 h-4 mr-2" />
              Books ({books.length})
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <Package className="w-4 h-4 mr-2" />
              Orders ({orders.length})
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <Users className="w-4 h-4 mr-2" />
              Users
            </Button>
          </nav>
          <div className="p-6 border-t border-slate-200">
            <Button variant="outline" className="w-full" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content Area - With Fixed Header */}
        <div className="flex-1 ml-64 flex flex-col">
          {/* Header - Fixed */}
          <header className="bg-white border-b border-slate-200 px-8 py-4 fixed top-0 right-0 left-64 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                <p className="text-sm text-slate-600">Welcome back, {user.name}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-900">{user.email}</p>
                  <p className="text-xs text-slate-500">Administrator</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {user.email[0].toUpperCase()}
                </div>
              </div>
            </div>
          </header>

          {/* Scrollable Content */}
          <main className="flex-1 p-8 overflow-y-auto mt-20">

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">${totalRevenue.toFixed(2)}</div>
                <p className="text-sm text-slate-500 mt-1">+12.5% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{totalOrders}</div>
                <p className="text-sm text-slate-500 mt-1">+8.2% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Books</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">{totalBooks}</div>
                <p className="text-sm text-slate-500 mt-1">Across {categories.length - 1} categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600">{totalCustomers}</div>
                <p className="text-sm text-slate-500 mt-1">Active users</p>
              </CardContent>
            </Card>
          </div>

          {/* Books Management */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>All Books</CardTitle>
              <CardDescription>Manage all books in the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {books.map(book => (
                  <div key={book.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                    <img src={book.image} alt={book.title} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{book.title}</h4>
                      <p className="text-sm text-slate-600">{book.author}</p>
                    </div>
                    <Badge>{book.category}</Badge>
                    <span className="font-semibold">${book.price}</span>
                    <span className="text-sm text-slate-600">Stock: {book.stock}</span>
                    <Button size="icon" variant="ghost" onClick={() => handleDeleteBook(book.id)}>
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest customer orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No orders yet</p>
                ) : (
                  orders.map(order => (
                    <div key={order.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Order #{order.id}</span>
                        <Badge>{order.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{order.customerEmail}</p>
                      <p className="text-sm text-slate-600 mb-2">{order.items.length} items</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">{new Date(order.date).toLocaleDateString()}</span>
                        <span className="font-semibold text-green-600">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
          </main>
        </div>
      </div>
    )
  }

  // Retailer Dashboard
  if (user.role === 'retailer') {
    return (
      <div className="min-h-screen bg-slate-50 flex">
        {/* Sidebar - Fixed */}
        <aside className="w-64 bg-white border-r border-slate-200 fixed left-0 top-0 bottom-0 flex flex-col">
          <div className="flex items-center gap-2 text-xl font-bold text-slate-900 p-6 border-b border-slate-200">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <span>Retailer Panel</span>
          </div>
          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <Book className="w-4 h-4 mr-2" />
              My Books ({retailerBooks.length})
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 hover:translate-x-1"
            >
              <Package className="w-4 h-4 mr-2" />
              Orders ({retailerOrders.length})
            </Button>
          </nav>
          <div className="p-6 border-t border-slate-200">
            <Button variant="outline" className="w-full" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content Area - With Fixed Header */}
        <div className="flex-1 ml-64 flex flex-col">
          {/* Header - Fixed */}
          <header className="bg-white border-b border-slate-200 px-8 py-4 fixed top-0 right-0 left-64 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Retailer Dashboard</h1>
                <p className="text-sm text-slate-600">Welcome back, {user.name}</p>
              </div>
              <div className="flex items-center gap-4">
                <Button onClick={() => { resetBookForm(); setEditingBook(null); setShowBookForm(true); }}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Book
                </Button>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-900">{user.email}</p>
                  <p className="text-xs text-slate-500">Retailer</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {user.email[0].toUpperCase()}
                </div>
              </div>
            </div>
          </header>

          {/* Scrollable Content */}
          <main className="flex-1 p-8 overflow-y-auto mt-20">

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Books</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{retailerBooks.length}</div>
                <p className="text-sm text-slate-500 mt-1">In your inventory</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Total Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">{retailerOrders.length}</div>
                <p className="text-sm text-slate-500 mt-1">From your books</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  ${retailerOrders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                </div>
                <p className="text-sm text-slate-500 mt-1">Total earnings</p>
              </CardContent>
            </Card>
          </div>

          {/* My Books */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>My Books</CardTitle>
              <CardDescription>Manage your book inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retailerBooks.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No books added yet. Click "Add New Book" to get started.</p>
                ) : (
                  retailerBooks.map(book => (
                    <div key={book.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50">
                      <img src={book.image} alt={book.title} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-semibold">{book.title}</h4>
                        <p className="text-sm text-slate-600">{book.author}</p>
                      </div>
                      <Badge>{book.category}</Badge>
                      <span className="font-semibold">${book.price}</span>
                      <span className="text-sm text-slate-600">Stock: {book.stock}</span>
                      <Button size="icon" variant="ghost" onClick={() => openEditBook(book)}>
                        <Edit className="w-4 h-4 text-blue-600" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDeleteBook(book.id)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Orders</CardTitle>
              <CardDescription>Orders containing your books</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {retailerOrders.length === 0 ? (
                  <p className="text-slate-600 text-center py-8">No orders yet</p>
                ) : (
                  retailerOrders.map(order => (
                    <div key={order.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Order #{order.id}</span>
                        <Badge>{order.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{order.customerEmail}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">{new Date(order.date).toLocaleDateString()}</span>
                        <span className="font-semibold text-green-600">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
          </main>
        </div>

        {/* Add/Edit Book Dialog */}
        <Dialog open={showBookForm} onOpenChange={setShowBookForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
              <DialogDescription>
                {editingBook ? 'Update book information' : 'Add a new book to your inventory'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Title</Label>
                <Input
                  value={bookForm.title}
                  onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                  placeholder="Book title"
                />
              </div>
              <div>
                <Label>Author</Label>
                <Input
                  value={bookForm.author}
                  onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                  placeholder="Author name"
                />
              </div>
              <div>
                <Label>Category</Label>
                <Select value={bookForm.category} onValueChange={(value) => setBookForm({ ...bookForm, category: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c !== 'All').map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Price ($)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={bookForm.price}
                  onChange={(e) => setBookForm({ ...bookForm, price: e.target.value })}
                  placeholder="19.99"
                />
              </div>
              <div>
                <Label>Stock</Label>
                <Input
                  type="number"
                  value={bookForm.stock}
                  onChange={(e) => setBookForm({ ...bookForm, stock: e.target.value })}
                  placeholder="50"
                />
              </div>
              <div>
                <Label>Image URL</Label>
                <Input
                  value={bookForm.image}
                  onChange={(e) => setBookForm({ ...bookForm, image: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div className="col-span-2">
                <Label>Description</Label>
                <Textarea
                  value={bookForm.description}
                  onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })}
                  placeholder="Book description"
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setShowBookForm(false); setEditingBook(null); resetBookForm(); }}>Cancel</Button>
              <Button onClick={editingBook ? handleUpdateBook : handleAddBook}>
                {editingBook ? 'Update Book' : 'Add Book'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // Customer Dashboard
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-2xl font-bold text-slate-900">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <span>BookHaven</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#books" className="text-slate-700 hover:text-blue-600 transition-colors">Books</a>
              <a href="#orders" className="text-slate-700 hover:text-blue-600 transition-colors">My Orders</a>
            </nav>

            <div className="flex items-center gap-4">
              <div className="relative hidden lg:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search books..."
                  className="pl-10 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </Button>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">{user.email}</span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="browse">Browse Books</TabsTrigger>
            <TabsTrigger value="cart">Cart ({cart.length})</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist ({wishlist.length})</TabsTrigger>
            <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
          </TabsList>

          {/* Browse Books */}
          <TabsContent value="browse">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Browse Books</h2>
              <Tabs defaultValue="All">
                <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
                  {categories.map(category => (
                    <TabsTrigger key={category} value={category} onClick={() => setSelectedCategory(category)}>
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {categories.map(category => (
                  <TabsContent key={category} value={category}>
                    <div className="grid md:grid-cols-4 gap-6 mt-6">
                      {filteredBooks.map(book => (
                        <Card key={book.id} className="hover:shadow-xl transition-shadow cursor-pointer group" onClick={() => { setSelectedBook(book); setShowBookDialog(true); }}>
                          <div className="relative h-64 overflow-hidden">
                            <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            <Button
                              size="icon"
                              variant="secondary"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={(e) => { e.stopPropagation(); toggleWishlist(book); }}
                            >
                              <Heart className={`w-4 h-4 ${wishlist.find(item => item.id === book.id) ? 'fill-red-500 text-red-500' : ''}`} />
                            </Button>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-lg mb-1 truncate">{book.title}</h3>
                            <p className="text-sm text-slate-600 mb-2">{book.author}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xl font-bold text-blue-600">${book.price}</span>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm">{book.rating}</span>
                              </div>
                            </div>
                          </CardContent>
                          <CardFooter className="p-4 pt-0">
                            <Button className="w-full" onClick={(e) => { e.stopPropagation(); addToCart(book); }}>
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </TabsContent>

          {/* Cart */}
          <TabsContent value="cart">
            <Card>
              <CardHeader>
                <CardTitle>Shopping Cart</CardTitle>
                <CardDescription>{cart.length} items in your cart</CardDescription>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">Your cart is empty</p>
                    <Button onClick={() => document.querySelector('[value="browse"]').click()}>Browse Books</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg">
                        <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.title}</h4>
                          <p className="text-sm text-slate-600">{item.author}</p>
                          <p className="text-lg font-bold text-blue-600">${item.price}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="outline" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>
                            -
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button size="icon" variant="outline" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>
                            +
                          </Button>
                        </div>
                        <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                        <Button size="icon" variant="ghost" onClick={() => removeFromCart(item.id)}>
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    ))}
                    <div className="border-t pt-4 mt-4">
                      <div className="flex items-center justify-between text-xl font-bold mb-4">
                        <span>Total:</span>
                        <span className="text-green-600">${cartTotal.toFixed(2)}</span>
                      </div>
                      <Button className="w-full" size="lg" onClick={handleCheckout}>
                        Proceed to Checkout
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wishlist */}
          <TabsContent value="wishlist">
            <Card>
              <CardHeader>
                <CardTitle>Wishlist</CardTitle>
                <CardDescription>{wishlist.length} items in your wishlist</CardDescription>
              </CardHeader>
              <CardContent>
                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">Your wishlist is empty</p>
                    <Button onClick={() => document.querySelector('[value="browse"]').click()}>Browse Books</Button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-3 gap-6">
                    {wishlist.map(book => (
                      <Card key={book.id} className="hover:shadow-xl transition-shadow">
                        <div className="relative h-64 overflow-hidden">
                          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                          <Button
                            size="icon"
                            variant="secondary"
                            className="absolute top-2 right-2"
                            onClick={() => toggleWishlist(book)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-lg mb-1 truncate">{book.title}</h3>
                          <p className="text-sm text-slate-600 mb-2">{book.author}</p>
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-xl font-bold text-blue-600">${book.price}</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm">{book.rating}</span>
                            </div>
                          </div>
                          <Button className="w-full" onClick={() => addToCart(book)}>
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>My Orders</CardTitle>
                <CardDescription>View your order history</CardDescription>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-4">No orders yet</p>
                    <Button onClick={() => document.querySelector('[value="browse"]').click()}>Start Shopping</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <Card key={order.id}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Order #{order.id}</CardTitle>
                            <Badge>{order.status}</Badge>
                          </div>
                          <CardDescription>{new Date(order.date).toLocaleDateString()}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {order.items.map(item => (
                              <div key={item.id} className="flex items-center justify-between text-sm">
                                <span>{item.title} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <div className="border-t pt-2 mt-2">
                              <div className="flex items-center justify-between font-semibold">
                                <span>Total:</span>
                                <span className="text-green-600">${order.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Book Details Dialog */}
      <Dialog open={showBookDialog} onOpenChange={setShowBookDialog}>
        <DialogContent className="max-w-2xl">
          {selectedBook && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-96">
                <img src={selectedBook.image} alt={selectedBook.title} className="w-full h-full object-cover rounded-lg" />
              </div>
              <div>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedBook.title}</DialogTitle>
                  <DialogDescription className="text-lg">{selectedBook.author}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="flex items-center gap-4">
                    <Badge>{selectedBook.category}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{selectedBook.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-600">{selectedBook.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-blue-600">${selectedBook.price}</span>
                    <span className="text-sm text-slate-600">{selectedBook.stock} in stock</span>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={() => { addToCart(selectedBook); setShowBookDialog(false); }}>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => toggleWishlist(selectedBook)}>
                      <Heart className={`w-5 h-5 ${wishlist.find(item => item.id === selectedBook.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Checkout Dialog */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
            <DialogDescription>Complete your order</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input
                value={checkoutForm.name}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={checkoutForm.email}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                placeholder="john@example.com"
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                value={checkoutForm.phone}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                placeholder="+1 234 567 8900"
              />
            </div>
            <div>
              <Label>Shipping Address</Label>
              <Textarea
                value={checkoutForm.address}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                placeholder="123 Main St, City, State, ZIP"
                rows={3}
              />
            </div>
            <div className="border-t pt-4">
              <div className="space-y-2">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span>{item.title} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2">
                  <div className="flex items-center justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span className="text-green-600">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCheckout(false)}>Cancel</Button>
            <Button onClick={completeCheckout}>Place Order</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
