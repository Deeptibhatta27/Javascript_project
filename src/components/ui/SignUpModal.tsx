'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SignUpModal({ isOpen, onClose }: SignUpModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-eco-carbon/40 backdrop-blur-xs"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md p-8 overflow-hidden rounded-2xl shadow-[var(--shadow-glass)] bg-eco-cream-light/80 backdrop-blur-md border border-white/40"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-eco-carbon/60 hover:text-eco-carbon transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-3xl font-display font-bold text-eco-carbon mb-2">Join Eco-Trace</h2>
            <p className="text-eco-carbon/80 mb-6 font-sans">Start tracking your sustainable footprint today.</p>
            
            <form className="space-y-4 font-sans" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-eco-carbon mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-2 border border-eco-sage/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-sage bg-white/50"
                  placeholder="hello@earth.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-eco-carbon mb-1">Password</label>
                <input 
                  type="password" 
                  className="w-full px-4 py-2 border border-eco-sage/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-sage bg-white/50"
                  placeholder="••••••••"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-eco-leaf text-white rounded-lg font-medium hover:bg-eco-sage-dark transition-colors shadow-lg"
              >
                Sign Up
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
