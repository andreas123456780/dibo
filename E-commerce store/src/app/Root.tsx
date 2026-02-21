import { Outlet } from 'react-router';
import { Header } from './components/Header';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { Toaster } from './components/ui/sonner';

export function Root() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <main>
            <Outlet />
          </main>
          <Toaster />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}