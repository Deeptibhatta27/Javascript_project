'use client';

import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export interface Product {
  id: string;
  name: string;
  price: number;
  ecoScore: number;
  image: string;
  category: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-eco-cream/40">
        {/* Placeholder image representation, to be replaced by actual next/image if assets present */}
        <div 
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url(${product.image})` }}
        />
        
        {/* Eco-Badge Fade In on Hover */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm"
        >
          <Leaf className="w-4 h-4 text-eco-leaf" />
          <span className="text-sm font-bold text-eco-carbon">{product.ecoScore}/100</span>
        </motion.div>

        {/* Quick Look button */}
        <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link 
            href={`/products/${product.id}`}
            className="px-6 py-2 bg-eco-carbon text-white rounded-full font-medium shadow-lg hover:bg-black transition-colors"
          >
            Quick Look
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="text-sm text-eco-carbon/60 mb-1 font-sans">{product.category}</div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display font-semibold text-eco-carbon text-lg truncate pr-4">
            {product.name}
          </h3>
          <span className="font-semibold text-eco-carbon">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
}
