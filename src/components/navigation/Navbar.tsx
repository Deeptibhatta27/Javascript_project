'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Leaf, ShoppingBag } from 'lucide-react';
import SignUpModal from '../ui/SignUpModal';
import CartDrawer from '../cart/CartDrawer';
import { useCartStore } from '@/store/useStore';

export default function Navbar() {
  const [isModalOpen, setModalOpen] = useState(false);
  const { items, toggleDrawer } = useCartStore();

  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-eco-cream/80 backdrop-blur-md border-b border-eco-sage/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 text-eco-carbon hover:opacity-80 transition-opacity">
              <Leaf className="w-6 h-6 text-eco-leaf" />
              <span className="font-display font-bold text-xl tracking-tight">Eco-Trace</span>
            </Link>

            {/* Links and Cart */}
            <div className="flex space-x-6 items-center font-sans font-medium text-eco-carbon/80">
              <div className="hidden md:flex space-x-8 items-center mr-2">
                <Link href="/products" className="hover:text-eco-leaf transition-colors">Discover</Link>
                <Link href="#" className="hover:text-eco-leaf transition-colors">Our Mission</Link>
              </div>
              
              <button 
                onClick={toggleDrawer}
                className="relative p-2 hover:bg-black/5 rounded-full transition-colors"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-6 h-6 text-eco-carbon" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 bg-eco-leaf text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-eco-cream">
                    {cartItemCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setModalOpen(true)}
                className="hidden sm:block px-5 py-2 rounded-full bg-eco-leaf text-white hover:bg-eco-sage-dark transition-colors shadow-md"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      <SignUpModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
      <CartDrawer />
    </>
  );
}
