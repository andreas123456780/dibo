import { Link } from 'react-router';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success('Produto adicionado ao carrinho!');
  };

  return (
    <Link to={`/produto/${product.id}`}>
      <Card className="group h-full overflow-hidden transition-shadow hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.stock < 10 && product.stock > 0 && (
            <div className="absolute right-2 top-2 rounded bg-orange-500 px-2 py-1 text-xs text-white">
              Últimas unidades
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute right-2 top-2 rounded bg-red-500 px-2 py-1 text-xs text-white">
              Esgotado
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <div className="mb-1 text-xs text-gray-500">{product.category}</div>
          <h3 className="mb-2 line-clamp-2 text-base">{product.name}</h3>
          
          <div className="mb-2 flex items-center gap-1">
            <Star className="size-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          <div className="text-xl">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full"
          >
            <ShoppingCart className="mr-2 size-4" />
            {product.stock === 0 ? 'Indisponível' : 'Adicionar'}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
