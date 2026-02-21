import { useParams, useNavigate } from 'react-router';
import { Star, ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { products } from '../data/products';
import { Button } from '../components/ui/button';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="mb-4 text-2xl">Produto não encontrado</h2>
        <Button onClick={() => navigate('/produtos')}>
          Voltar para produtos
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} ${quantity === 1 ? 'item adicionado' : 'itens adicionados'} ao carrinho!`);
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 size-4" />
          Voltar
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image */}
          <div className="overflow-hidden rounded-lg bg-white">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="size-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-2 text-sm text-gray-500">{product.category}</div>
            <h1 className="mb-4 text-4xl">{product.name}</h1>

            <div className="mb-4 flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`size-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm">{product.rating}</span>
              <span className="text-sm text-gray-500">
                ({product.reviews} avaliações)
              </span>
            </div>

            <div className="mb-6 text-4xl">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </div>

            <p className="mb-6 text-gray-600">{product.description}</p>

            <div className="mb-6">
              <div className="mb-2 text-sm">
                <span className="text-gray-600">Estoque: </span>
                <span className={product.stock < 10 ? 'text-orange-600' : 'text-green-600'}>
                  {product.stock} unidades disponíveis
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="mb-2 block text-sm">Quantidade</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full"
            >
              <ShoppingCart className="mr-2 size-5" />
              {product.stock === 0 ? 'Produto Indisponível' : 'Adicionar ao Carrinho'}
            </Button>

            {/* Additional Info */}
            <div className="mt-8 space-y-4 border-t pt-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Entrega</span>
                <span>Frete calculado no checkout</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Garantia</span>
                <span>12 meses</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Devolução</span>
                <span>30 dias para trocar ou devolver</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
