import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

export const StorePage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl mb-6">OFFICIAL <span className="text-primary">MERCH</span></h1>
            <p className="text-white/50 max-w-xl text-lg">
              Limited edition drops. High quality gear for the true fans.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold hover:border-primary transition-colors">ALL</button>
            <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold hover:border-primary transition-colors">APPAREL</button>
            <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold hover:border-primary transition-colors">ACCESSORIES</button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative aspect-[4/5] bg-card rounded-3xl overflow-hidden mb-6 border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    {product.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ShoppingBag size={20} />
                    ADD TO CART
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <span className="text-white/40 text-[10px] ml-2">(48 reviews)</span>
                  </div>
                </div>
                <p className="text-xl font-display text-primary">${product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scarcity Banner */}
        <div className="mt-32 bg-primary p-12 rounded-[3rem] text-black text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">NEXT DROP COMING SOON</h2>
            <p className="text-black/70 text-lg mb-10 max-w-xl mx-auto font-medium">
              Sign up to get notified 24 hours before the next limited collection goes live.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-black/10 border border-black/20 rounded-full px-6 py-4 placeholder:text-black/40 focus:outline-none focus:border-black"
              />
              <button className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-900 transition-colors">
                NOTIFY ME
              </button>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-black/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black/5 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
};
