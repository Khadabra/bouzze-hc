import { motion } from 'motion/react';
import { Play, Calendar, Image as ImageIcon, ShoppingBag, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlitchText from '../components/GlitchText';
import logo from '../assets/logo-3.PNG';
import coveralbum from '../assets/logo-1.jpeg';
import panggung from '../assets/panggung.JPEG'

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center pt-20">
        <div 
          className="absolute inset-0 z-0 grayscale contrast-150 brightness-50"
          style={{
            backgroundImage: `url(${logo})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        <div className="relative z-10 text-center px-4">
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-9xl font-black mb-6 italic"
          >
            STAY <GlitchText text="ANGRY" className="text-blood-red" />
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/music" className="btn-brutal flex items-center gap-2">
              <Radio size={20} /> Listen Now
            </Link>
            <Link to="/gigs" className="bg-white text-black px-8 py-3 font-display font-bold uppercase tracking-wider hover:bg-blood-red hover:text-white transition-all transform hover:-translate-y-1">
              Find Gigs
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Release Preview */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-4xl font-black mb-6 flex items-center gap-3">
              <Play className="text-blood-red fill-current" /> Latest Noise
            </h3>
            <p className="text-zinc-400 text-lg mb-8 font-medium italic">
              "A 14-track descent into pure sonic chaos. Our most aggressive record to date."
            </p>
            {/* Spotify Embed Placeholder */}
            <div className="bg-zinc-900 aspect-video flex items-center justify-center border-l-4 border-blood-red p-4">
  
  <iframe
    src="https://open.spotify.com/embed/artist/2wid7mtoX3HrB494bT6W90?utm_source=generator"
    width="100%"
    height="352"
    style={{ borderRadius: "12px" }}
    frameBorder="0"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    allowFullScreen
    loading="lazy"
    title="BOUZZE Artist"
  />

</div>
          </div>
          <div className="order-1 md:order-2 group">
             <div className="relative overflow-hidden aspect-square">
               <img 
                src= {coveralbum}
                alt="Album Cover" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
               />
               <div className="absolute inset-0 border-[16px] border-black/80" />
               <div className="absolute top-4 left-4 bg-blood-red text-white px-4 py-1 text-xs font-mono font-bold">NEW ALBUM</div>
             </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link to="/gallery" className="group relative h-96 overflow-hidden card-brutal p-0">
             <img src={panggung} alt="Gallery" className="w-full h-full object-cover opacity-50 grayscale group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
             <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black via-transparent">
               <h4 className="text-3xl font-black flex items-center gap-2 italic">
                 <ImageIcon /> Gallery
               </h4>
             </div>
          </Link>
          <Link to="/merch" className="group relative h-96 overflow-hidden card-brutal p-0">
             <img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600" alt="Merch" className="w-full h-full object-cover opacity-50 grayscale group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
             <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black via-transparent">
               <h4 className="text-3xl font-black flex items-center gap-2 italic">
                 <ShoppingBag /> Gear
               </h4>
             </div>
          </Link>
          <Link to="/gigs" className="group relative h-96 overflow-hidden card-brutal p-0">
             <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600" alt="Gigs" className="w-full h-full object-cover opacity-50 grayscale group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
             <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black via-transparent">
               <h4 className="text-3xl font-black flex items-center gap-2 italic">
                 <Calendar /> Live
               </h4>
             </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
