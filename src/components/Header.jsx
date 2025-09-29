import { ShoppingCart, User } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

function Header({ cartCount, onCartClick, onLoginClick }) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">Loja Online</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onLoginClick}
              className="flex items-center space-x-2"
            >
              <User className="h-4 w-4" />
              <span>Login</span>
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={onCartClick}
              className="flex items-center space-x-2 relative"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Carrinho</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

