import { motion } from 'motion/react';
import gallery1 from '../assets/gallery.jpeg'
import gallery2 from '../assets/gallery-2.jpeg'
import gallery3 from '../assets/gallery-3.jpeg'
import gallery4 from '../assets/gallery-4.jpeg'
import gallery5 from '../assets/gallery-5.jpeg'
import gallery6 from '../assets/gallery-6.jpeg'
import gallery7 from '../assets/gallery-7.jpeg'


const IMAGES = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
 
];

export default function Gallery() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="mb-16 border-l-8 border-blood-red pl-8">
        <h1 className="text-6xl md:text-8xl font-black italic">CHAOS</h1>
        <p className="text-zinc-500 font-mono tracking-widest mt-2 uppercase">Captured Destruction</p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {IMAGES.map((src, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative overflow-hidden bg-zinc-900 border border-zinc-800"
          >
            <img 
              src={src} 
              alt={`Gallery image ${i}`} 
              className="w-full grayscale hover:grayscale-0 transition-all duration-700 contrast-125 brightness-75 hover:brightness-100"
            />
            {/* Red Overlay Effect on Hover */}
            <div className="absolute inset-0 bg-blood-red/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <div className="absolute top-4 right-4 bg-black/80 text-white font-mono text-[10px] p-1 px-2 border border-white/20">
              SHOT_ID: 00{i+1}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 border-t border-zinc-800 pt-10 text-center">
        <p className="text-zinc-600 font-mono italic">Credits: @NoiseVisions, @HardcoreLens</p>
      </div>
    </div>
  );
}
