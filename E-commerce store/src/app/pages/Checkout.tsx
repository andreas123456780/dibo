import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { CreditCard, MapPin, User, Check } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export function Checkout() {
  const { items, getTotalPrice, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const total = getTotalPrice();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated && !orderComplete) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    }
  }, [isAuthenticated, orderComplete, navigate]);

  // Redirect to cart if empty
  useEffect(() => {
    if (items.length === 0 && !orderComplete) {
      navigate('/carrinho');
    }
  }, [items.length, orderComplete, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
    toast.success('Pedido realizado com sucesso!');
  };

  if (orderComplete) {
    return (
      <div className="container mx-auto min-h-[60vh] px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-green-100">
              <Check className="size-8 text-green-600" />
            </div>
          </div>
          <h2 className="mb-2 text-2xl">Pedido Confirmado!</h2>
          <p className="mb-6 text-gray-600">
            Obrigado pela sua compra. Você receberá um e-mail de confirmação em breve.
          </p>
          <div className="space-y-2">
            <Button asChild className="w-full">
              <a href="/">Voltar para Início</a>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <a href="/produtos">Continuar Comprando</a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Show loading or nothing while redirecting
  if (!isAuthenticated || items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="mb-8 text-4xl">Finalizar Compra</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Checkout Form */}
            <div className="space-y-6 lg:col-span-2">
              {/* Personal Information */}
              <Card className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <User className="size-5" />
                  <h2 className="text-xl">Informações Pessoais</h2>
                </div>
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </Card>

              {/* Shipping Address */}
              <Card className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <MapPin className="size-5" />
                  <h2 className="text-xl">Endereço de Entrega</h2>
                </div>
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="address">Endereço</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="city">Cidade</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">CEP</Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Payment Information */}
              <Card className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <CreditCard className="size-5" />
                  <h2 className="text-xl">Informações de Pagamento</h2>
                </div>
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="cardNumber">Número do Cartão</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cardName">Nome no Cartão</Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="expiryDate">Validade</Label>
                      <Input
                        id="expiryDate"
                        name="expiryDate"
                        placeholder="MM/AA"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        name="cvv"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 p-6">
                <h2 className="mb-4 text-xl">Resumo do Pedido</h2>

                <div className="mb-4 space-y-2 border-b pb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.name} x {item.quantity}
                      </span>
                      <span>
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-b pb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Frete</span>
                    <span className="text-green-600">
                      {total >= 199 ? 'Grátis' : 'R$ 15,00'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between py-4 text-lg">
                  <span>Total</span>
                  <span>
                    R${' '}
                    {(total >= 199 ? total : total + 15)
                      .toFixed(2)
                      .replace('.', ',')}
                  </span>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processando...' : 'Confirmar Pedido'}
                </Button>

                <p className="mt-4 text-center text-xs text-gray-500">
                  Seus dados estão seguros e protegidos
                </p>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}