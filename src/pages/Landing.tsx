import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import GlitchText from '../components/GlitchText';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Background Graphic */}
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 4, ease: "easeOut" }}
        className="absolute inset-0 z-0 grayscale contrast-200"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514525253344-f814d0c9e58a?q=80&w=2000')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'sepia(1) saturate(10) hue-rotate(-45deg) brightness(0.6)'
        }}
      />
      
      {/* Red Ambient Glow */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--color-blood-red)_0%,_transparent_60%] opacity-30 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 flex flex-col items-center"
      >
        <h1 className="text-8xl md:text-[14rem] font-black text-white leading-none tracking-tighter drop-shadow-[0_0_50px_rgba(255,0,0,0.8)] italic">
          BOUZZE
        </h1>
        <div className="mt-4">
          <GlitchText text="ENTER THE NOISE" className="text-blood-red tracking-[0.6em] text-sm md:text-xl font-bold" />
        </div>

        <motion.button
          whileHover={{ 
            scale: 1.1, 
            boxShadow: "0 0 40px rgba(255, 0, 0, 0.5)",
            rotate: "-2deg"
          }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/home')}
          className="mt-16 btn-brutal text-2xl px-12 py-4 tracking-[0.3em] font-black border-2 border-transparent hover:border-white"
        >
          ENTER
        </motion.button>
      </motion.div>

      {/* Extreme Vignette */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_0%,_black_90%] pointer-events-none z-10" />

      {/* Glitch Overlay Elements */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="noise-overlay" />
      </div>
    </div>
  );
}
