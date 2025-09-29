import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Trash2, Plus, Minus } from 'lucide-react'

function Cart({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout, isVisible, onClose }) {
  if (!isVisible) return null

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const total = cartItems.reduce((sum, item) => sum + (item.preco * item.quantidade), 0)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full overflow-y-auto">
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Carrinho de Compras</h2>
            <Button variant="ghost" onClick={onClose}>
              ✕
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Seu carrinho está vazio
            </p>
          ) : (
            <>
              {cartItems.map((item) => (
                <Card key={item.id} className="p-3">
                  <div className="flex space-x-3">
                    <img
                      src={item.imagem}
                      alt={item.titulo}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1 space-y-2">
                      <h4 className="font-medium text-sm line-clamp-2">
                        {item.titulo}
                      </h4>
                      <Badge variant="secondary" className="text-xs">
                        {item.categoria}
                      </Badge>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onUpdateQuantity(item.id, item.quantidade - 1)}
                            disabled={item.quantidade <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="font-medium">{item.quantidade}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onUpdateQuantity(item.id, item.quantidade + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="font-bold text-green-600">
                        {formatPrice(item.preco * item.quantidade)}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">{formatPrice(total)}</span>
                </div>
                <Button
                  onClick={onCheckout}
                  className="w-full mt-4"
                  disabled={cartItems.length === 0}
                >
                  Finalizar Compra
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cart

