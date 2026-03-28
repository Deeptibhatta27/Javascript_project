import Navbar from "@/components/navigation/Navbar";
import { Leaf, Recycle, Truck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-eco-cream pt-16">
      {/* Hero Section */}
      <section className="relative px-4 py-32 mx-auto max-w-7xl sm:px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center">
          <Leaf className="w-96 h-96 text-eco-sage" />
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl font-display font-extrabold tracking-tight text-eco-carbon sm:text-7xl mb-6">
            Trace the Origin. <br/>
            <span className="text-eco-leaf">Change the Future.</span>
          </h1>
          <p className="max-w-xl mx-auto text-xl text-eco-carbon/80 mb-10 font-sans">
            Shop with total transparency. Eco-Trace reveals the true environmental cost of your purchases so you can make choices that matter.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/products"
              className="px-8 py-4 text-lg font-medium text-white bg-eco-leaf rounded-full shadow-lg hover:bg-eco-sage-dark transition-all hover:scale-105"
            >
              Start Exploring
            </Link>
            <a 
              href="#methodology"
              className="px-8 py-4 text-lg font-medium text-eco-carbon bg-white rounded-full shadow-md hover:bg-eco-cream-dark transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="px-4 py-24 bg-white/50 backdrop-blur-sm border-t border-eco-sage/20">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-eco-carbon">How the Eco-Score Works</h2>
            <p className="mt-4 text-lg text-eco-carbon/70 font-sans max-w-2xl mx-auto">
              Our transparent 3-step methodology ensures every product gets a fair and accurate sustainability rating.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-eco-sage/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-eco-sage/40 transition-all duration-300">
                <Recycle className="w-10 h-10 text-eco-leaf" />
              </div>
              <h3 className="text-xl font-display font-semibold text-eco-carbon mb-3">1. Material Rating</h3>
              <p className="text-eco-carbon/70 font-sans">
                We analyze the raw materials. Organic, recycled, and upcycled inputs receive high scores up to 100 points.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-eco-sage/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-eco-sage/40 transition-all duration-300">
                <Truck className="w-10 h-10 text-eco-earth" />
              </div>
              <h3 className="text-xl font-display font-semibold text-eco-carbon mb-3">2. Distance Penalty</h3>
              <p className="text-eco-carbon/70 font-sans">
                A footprint penalty is applied based on how far the item traveled from the manufacturer to your region.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-eco-sage/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-eco-sage/40 transition-all duration-300">
                <Leaf className="w-10 h-10 text-eco-sage-dark" />
              </div>
              <h3 className="text-xl font-display font-semibold text-eco-carbon mb-3">3. Final Score</h3>
              <p className="text-eco-carbon/70 font-sans">
                The Material Score (65%) and Distance Penalty (35%) are combined to give an easy-to-read "1-100" metric.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
