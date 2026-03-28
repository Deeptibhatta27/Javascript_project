'use client';

import { use } from 'react';
import CountUp from 'react-countup';
import { calculateScore } from '@/lib/calculateScore';
import AnalyticsChart from '@/components/product/AnalyticsChart';
import { Leaf, Award, TrendingUp } from 'lucide-react';
import Link from 'next/link';

import { useCartStore } from '@/store/useStore';

// Simple mock store matching discovery screen for demonstration
const GET_MOCK_PRODUCT = (id: string) => ({
  id,
  name: id === '1' ? 'Recycled Ocean Plastic Chair' : 'Sustainable Product',
  price: 129.99,
  materialScore: 95,
  distancePenalty: 28,
  ecoScore: 85, // Add approximate ecoScore for the cart mock
  carbonSaved: 42,
  waterSaved: 120,
  shippingImpact: 15,
  image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800'
});

export default function DeepDivePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = GET_MOCK_PRODUCT(id);
  const { addItem } = useCartStore();
  
  // Real-time calculated score
  const finalScore = calculateScore(product.materialScore, product.distancePenalty);
  product.ecoScore = finalScore;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      ecoScore: product.ecoScore,
    });
  };

  return (
    <div className="min-h-screen bg-eco-cream pt-24 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <Link href="/products" className="text-eco-sage-dark hover:underline mb-8 inline-block">
          ← Back to Discovery
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Product Info & Score */}
          <div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg mb-8 relative">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${product.image})` }}
              />
            </div>
            
            <h1 className="text-4xl font-display font-bold text-eco-carbon mb-2">{product.name}</h1>
            <p className="text-xl text-eco-carbon/70 mb-8">${product.price.toFixed(2)}</p>

            <div className="bg-white p-8 rounded-2xl shadow-glass border border-eco-sage/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 xl:block hidden">
                 <Leaf className="w-48 h-48 text-eco-sage/10" />
              </div>
              <h2 className="text-2xl font-display font-semibold text-eco-carbon mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-eco-leaf" />
                Sustainability Score
              </h2>
              
              <div className="flex items-end gap-2 mb-4">
                <span className="text-6xl font-display font-bold text-eco-leaf tracking-tighter">
                  <CountUp end={finalScore} decimals={1} duration={2.5} />
                </span>
                <span className="text-2xl font-bold text-eco-carbon/50 mb-1">/ 100</span>
              </div>
              
              <p className="text-eco-carbon/80">
                Calculated using {product.materialScore} material points and {product.distancePenalty} penalty points for transit.
              </p>
            </div>
          </div>

          {/* Right Column: Analytics Breakdown */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-eco-sage/20">
              <h3 className="text-xl font-display font-semibold text-eco-carbon mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-eco-earth" />
                Impact Analysis Dashboard
              </h3>
              
              {/* Chart.js Breakdown */}
              <div className="w-full h-72">
                <AnalyticsChart 
                  carbon={product.carbonSaved} 
                  water={product.waterSaved} 
                  shipping={product.shippingImpact} 
                />
              </div>
              
              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-eco-sage/10 rounded-xl">
                  <div className="text-2xl font-bold text-eco-leaf">{product.carbonSaved}kg</div>
                  <div className="text-xs text-eco-carbon/70 mt-1 uppercase tracking-wider font-semibold">CO2 Saved</div>
                </div>
                <div className="p-4 bg-eco-earth-light/10 rounded-xl">
                  <div className="text-2xl font-bold text-eco-earth">{product.waterSaved}L</div>
                  <div className="text-xs text-eco-carbon/70 mt-1 uppercase tracking-wider font-semibold">Water Saved</div>
                </div>
                <div className="p-4 bg-red-100 rounded-xl">
                  <div className="text-2xl font-bold text-red-800">{product.shippingImpact}</div>
                  <div className="text-xs text-red-800/70 mt-1 uppercase tracking-wider font-semibold">Transit Tax</div>
                </div>
              </div>
            </div>

            <button onClick={handleAddToCart} className="w-full py-4 bg-eco-carbon text-white rounded-xl font-medium shadow-lg hover:bg-black transition-colors text-lg">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
