'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useStore';
import { X, ShoppingBag, Leaf } from 'lucide-react';

export default function CartDrawer() {
  const { items, isDrawerOpen, toggleDrawer, greenShipping, toggleGreenShipping, removeItem } = useCartStore();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // Example of Green Shipping logic
  const shippingCost = greenShipping ? 4.99 : 14.99;
  const shippingCarbon = greenShipping ? '4.2kg (Consolidated slow transit)' : '18.5kg (Express Air)';
  const total = subtotal + shippingCost;

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleDrawer}
            className="absolute inset-0 bg-eco-carbon/40 backdrop-blur-xs"
          />
          
          {/* Drawer side panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full max-w-md bg-white h-full shadow-2xl relative z-10 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-eco-sage/20 bg-eco-sage/5">
              <h2 className="text-2xl font-display font-bold text-eco-carbon flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-eco-leaf" /> My Cart
              </h2>
              <button onClick={toggleDrawer} className="text-eco-carbon/60 hover:text-eco-carbon transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 font-sans">
              {items.length === 0 ? (
                <div className="text-center text-eco-carbon/60 mt-10">Your cart is empty.</div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-eco-cream/20 p-4 rounded-xl border border-eco-sage/10">
                      <div>
                        <h4 className="font-semibold text-eco-carbon">{item.name}</h4>
                        <div className="text-sm text-eco-carbon/70">Qty: {item.quantity} × ${item.price.toFixed(2)}</div>
                        <div className="text-xs text-eco-leaf flex items-center gap-1 mt-1 font-medium">
                          <Leaf className="w-3 h-3" /> Eco-Score: {item.ecoScore}/100
                        </div>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Calculation */}
            {items.length > 0 && (
              <div className="p-6 border-t border-eco-sage/20 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                <div className="mb-4">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-eco-sage bg-eco-sage/5 cursor-pointer hover:bg-eco-sage/10 transition-colors">
                    <input 
                      type="checkbox" 
                      checked={greenShipping} 
                      onChange={toggleGreenShipping}
                      className="w-5 h-5 accent-eco-leaf rounded cursor-pointer"
                    />
                    <div>
                      <div className="font-semibold text-eco-carbon font-sans text-sm">Green Shipping Option</div>
                      <div className="text-xs text-eco-carbon/70">{shippingCarbon}</div>
                    </div>
                  </label>
                </div>
                
                <div className="space-y-2 mb-6 font-sans">
                  <div className="flex justify-between text-eco-carbon/70">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-eco-carbon/70">
                    <span>Shipping</span>
                    <span>${shippingCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-eco-carbon pt-2 border-t border-eco-sage/20">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-xl bg-eco-leaf text-white font-bold tracking-wide shadow-lg hover:bg-eco-sage-dark transition-colors">
                  Checkout Sensibly
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
