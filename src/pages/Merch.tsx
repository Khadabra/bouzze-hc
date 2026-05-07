import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: "GORILLA WARFARE TEE",
    price: "$35",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600",
    description: "Heavyweight cotton, oversized fit, brutal front print."
  },
  {
    id: 2,
    name: "APOCALYPSE HOODIE",
    price: "$65",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600",
    description: "Burning world print on back. Embroidered logo on chest."
  },
  {
    id: 3,
    name: "NOISE CANCELLATION BEANIE",
    price: "$25",
    image: "https://images.unsplash.com/photo-1576878327471-19bd8957ce8d?q=80&w=600",
    description: "Cuffed beanie with blood-red woven label."
  },
  {
    id: 4,
    name: "CHAOS PATCH SET",
    price: "$15",
    image: "https://images.unsplash.com/photo-1475135651586-538186178e20?q=80&w=600",
    description: "set of 3 heat-press patches. Gorilla theme."
  }
];

export default function Merch() {
  const handleBuy = (productName: string) => {
    const message = encodeURIComponent(`Hi, I want to buy [${productName}] from BOUZZE.`);
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="mb-16 border-l-8 border-blood-red pl-8">
        <h1 className="text-6xl md:text-8xl font-black">ARMORY</h1>
        <p className="text-zinc-500 font-mono tracking-widest mt-2 uppercase">Official Merchandise</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-brutal group"
          >
            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-zinc-900 border border-zinc-800">
               <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
               />
               <div className="absolute top-0 right-0 bg-blood-red text-white p-2 font-display text-lg font-black">
                 {product.price}
               </div>
            </div>
            
            <h3 className="text-xl font-black mb-2 group-hover:text-blood-red transition-colors">{product.name}</h3>
            <p className="text-zinc-500 text-sm mb-6 font-medium leading-relaxed">
              {product.description}
            </p>

            <button 
              onClick={() => handleBuy(product.name)}
              className="w-full bg-zinc-900 hover:bg-fire-orange border border-zinc-700 hover:border-fire-orange p-3 flex items-center justify-center gap-2 font-display font-bold text-sm tracking-widest transition-all"
            >
              <ShoppingCart size={18} /> BUY VIA WHATSAPP
            </button>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-12 border-2 border-dashed border-zinc-800 text-center uppercase tracking-widest">
         <p className="text-zinc-600 font-mono">More drops coming after the tour.</p>
      </div>
    </div>
  );
}
