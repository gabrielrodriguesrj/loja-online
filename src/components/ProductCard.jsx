import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'

function ProductCard({ produto, onAddToCart }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="aspect-square overflow-hidden rounded-t-lg">
          <img
            src={produto.imagem}
            alt={produto.titulo}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-4">
        <div className="space-y-2">
          <Badge variant="secondary" className="text-xs">
            {produto.categoria}
          </Badge>
          <h3 className="font-semibold text-sm line-clamp-2 leading-tight">
            {produto.titulo}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-3">
            {produto.descricao}
          </p>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <div className="w-full space-y-3">
          <div className="text-2xl font-bold text-green-600">
            {formatPrice(produto.preco)}
          </div>
          <Button
            onClick={() => onAddToCart(produto)}
            className="w-full"
            size="sm"
          >
            Adicionar ao Carrinho
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

export default ProductCard

