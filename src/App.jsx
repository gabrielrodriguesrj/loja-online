import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import Cart from './components/Cart.jsx'
import LoginModal from './components/LoginModal.jsx'
import { Search, Filter } from 'lucide-react'
import './App.css'

function App() {
  const [produtos, setProdutos] = useState([])
  const [filteredProdutos, setFilteredProdutos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [selectedCategoria, setSelectedCategoria] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [cartItems, setCartItems] = useState([])
  const [isCartVisible, setIsCartVisible] = useState(false)
  const [isLoginVisible, setIsLoginVisible] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // URL base da API (ajuste conforme necessário)
  const API_BASE_URL = 'http://localhost:5000/api'

  useEffect(() => {
    fetchProdutos()
    fetchCategorias()
  }, [])

  useEffect(() => {
    filterProdutos()
  }, [produtos, selectedCategoria, searchTerm])

  const fetchProdutos = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/produtos`)
      const data = await response.json()
      setProdutos(data)
      setLoading(false)
    } catch (error) {
      console.error('Erro ao buscar produtos:', error)
      setLoading(false)
    }
  }

  const fetchCategorias = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categorias`)
      const data = await response.json()
      setCategorias(data)
    } catch (error) {
      console.error('Erro ao buscar categorias:', error)
    }
  }

  const filterProdutos = () => {
    let filtered = produtos

    if (selectedCategoria !== 'all') {
      filtered = filtered.filter(produto => produto.categoria === selectedCategoria)
    }

    if (searchTerm) {
      filtered = filtered.filter(produto =>
        produto.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        produto.descricao.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProdutos(filtered)
  }

  const addToCart = (produto) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === produto.id)
      if (existingItem) {
        return prevItems.map(item =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      } else {
        return [...prevItems, { ...produto, quantidade: 1 }]
      }
    })
  }

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantidade: newQuantity }
          : item
      )
    )
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const handleLogin = async (userData) => {
    try {
      // Simular login - em um app real, você faria uma requisição para a API
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: userData.username,
          email: userData.email
        })
      })
      
      if (response.ok) {
        const user = await response.json()
        setCurrentUser(user)
        setIsLoginVisible(false)
        alert('Login realizado com sucesso!')
      }
    } catch (error) {
      console.error('Erro no login:', error)
      alert('Erro ao fazer login')
    }
  }

  const handleRegister = async (userData) => {
    await handleLogin(userData) // Para simplicidade, usar a mesma lógica
  }

  const handleCheckout = async () => {
    if (!currentUser) {
      alert('Faça login para finalizar a compra')
      setIsLoginVisible(true)
      return
    }

    try {
      // Criar compras para cada item do carrinho
      for (const item of cartItems) {
        await fetch(`${API_BASE_URL}/compras`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: currentUser.id,
            produto_id: item.id,
            quantidade: item.quantidade
          })
        })
      }
      
      alert('Compra realizada com sucesso!')
      setCartItems([])
      setIsCartVisible(false)
    } catch (error) {
      console.error('Erro ao finalizar compra:', error)
      alert('Erro ao finalizar compra')
    }
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantidade, 0)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Carregando produtos...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartVisible(true)}
        onLoginClick={() => setIsLoginVisible(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filtros e Busca */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={selectedCategoria}
                onChange={(e) => setSelectedCategoria(e.target.value)}
                className="border rounded-md px-3 py-2 bg-white"
              >
                <option value="all">Todas as categorias</option>
                {categorias.map(categoria => (
                  <option key={categoria} value={categoria}>
                    {categoria}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Lista de Produtos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProdutos.map(produto => (
            <ProductCard
              key={produto.id}
              produto={produto}
              onAddToCart={addToCart}
            />
          ))}
        </div>

        {filteredProdutos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Nenhum produto encontrado</p>
          </div>
        )}
      </main>

      {/* Carrinho */}
      <Cart
        cartItems={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        isVisible={isCartVisible}
        onClose={() => setIsCartVisible(false)}
      />

      {/* Modal de Login */}
      <LoginModal
        isVisible={isLoginVisible}
        onClose={() => setIsLoginVisible(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  )
}

export default App
