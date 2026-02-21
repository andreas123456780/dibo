import { Link } from 'react-router';
import { ArrowRight, ShoppingBag, Truck, Shield, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-5xl">
              Bem-vindo à ShopHub
            </h1>
            <p className="mb-8 text-lg text-gray-600">
              Encontre os melhores produtos com preços incríveis. Qualidade garantida e entrega rápida para todo o Brasil.
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link to="/produtos">
                  Ver Produtos
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-100 p-4">
                <Truck className="size-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-base">Frete Grátis</h3>
              <p className="text-sm text-gray-600">Para compras acima de R$ 199</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-green-100 p-4">
                <Shield className="size-6 text-green-600" />
              </div>
              <h3 className="mb-2 text-base">Compra Segura</h3>
              <p className="text-sm text-gray-600">Proteção total nas transações</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-purple-100 p-4">
                <CreditCard className="size-6 text-purple-600" />
              </div>
              <h3 className="mb-2 text-base">Parcelamento</h3>
              <p className="text-sm text-gray-600">Até 12x sem juros</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-orange-100 p-4">
                <ShoppingBag className="size-6 text-orange-600" />
              </div>
              <h3 className="mb-2 text-base">Troca Fácil</h3>
              <p className="text-sm text-gray-600">30 dias para trocar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl">Produtos em Destaque</h2>
            <Button variant="outline" asChild>
              <Link to="/produtos">Ver Todos</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl">
            Ofertas Exclusivas
          </h2>
          <p className="mb-8 text-lg text-gray-300">
            Cadastre-se e receba descontos especiais em primeira mão
          </p>
          <Button size="lg" variant="secondary">
            Cadastrar Agora
          </Button>
        </div>
      </section>
    </div>
  );
}
