'use client';

import ProductCard, { Product } from '@/components/product/ProductCard';

// Dummy data for Product Discovery - in a real app this comes from Prisma/API
const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Recycled Ocean Plastic Chair', price: 129.99, ecoScore: 92, category: 'Furniture', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800' },
  { id: '2', name: 'Organic Bamboo Bed Sheets', price: 89.00, ecoScore: 88, category: 'Home Goods', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Reclaimed Wood Dining Table', price: 650.00, ecoScore: 95, category: 'Furniture', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&q=80&w=800' },
  { id: '4', name: 'Biodegradable Coffee Cups', price: 24.50, ecoScore: 82, category: 'Essentials', image: 'https://images.unsplash.com/photo-1582236111760-44161a49cdad?auto=format&fit=crop&q=80&w=800' },
  { id: '5', name: 'Hemp Fiber Backpack', price: 110.00, ecoScore: 89, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800' },
  { id: '6', name: 'Solar Powered Lantern', price: 45.00, ecoScore: 98, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1523495449557-048737dbec22?auto=format&fit=crop&q=80&w=800' }
];

export default function ProductDiscovery() {
  // Sort high to low by default as per requirements
  const sortedProducts = [...MOCK_PRODUCTS].sort((a, b) => b.ecoScore - a.ecoScore);

  return (
    <div className="min-h-screen bg-eco-cream-light pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-display font-bold text-eco-carbon mb-4">Discover Sustainable Goods</h1>
          <p className="text-lg text-eco-carbon/70 max-w-2xl font-sans">
            Every product here is vetted for environmental impact. Sorted by the highest Eco-Score, allowing you to prioritize the planet.
          </p>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
