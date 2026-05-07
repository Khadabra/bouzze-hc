import { ReactNode, useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Anchor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'About', path: '/about' },
    { name: 'Music', path: '/music' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Gigs', path: '/gigs' },
    { name: 'Merch', path: '/merch' },
    { name: 'Contact', path: '/contact' },
  ];

  if (location.pathname === '/') return <>{children}</>;

  return (
    <div className="min-h-screen selection:bg-blood-red selection:text-white">
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-black/80 backdrop-blur-md border-b border-blood-red/20 py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/home" className="text-3xl font-black italic tracking-tighter hover:text-blood-red transition-colors">
            BOUZZE
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path}
                className={({ isActive }) => 
                  `font-display uppercase text-sm font-bold tracking-widest transition-all hover:text-blood-red ${isActive ? 'text-blood-red' : 'text-zinc-400'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a 
  href="https://www.instagram.com/bouzze.hc/"
  target="_blank"
  rel="noopener noreferrer"
  title="Follow us on Instagram"
  className="hidden sm:block hover:text-blood-red transition-all"
>
  <Instagram size={20} />
</a>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 hover:bg-zinc-900 rounded-lg transition-colors text-blood-red"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[90] bg-black flex flex-col items-center justify-center space-y-8 lg:hidden"
          >
             <div className="absolute top-0 left-0 w-full h-full opacity-20 grayscale grayscale-1 mix-blend-overlay pointer-events-none" 
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514525253344-f814d0c9e58a')", backgroundSize: 'cover' }} />
             
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <NavLink 
                  to={link.path}
                  className={({ isActive }) => 
                    `text-4xl font-black uppercase italic tracking-tighter transition-all ${isActive ? 'text-blood-red scale-110' : 'text-white'}`
                  }
                >
                  {link.name}
                </NavLink>
              </motion.div>
            ))}
            
            <div className="flex gap-8 pt-8">
               <Instagram className="text-zinc-500 hover:text-blood-red cursor-pointer" />
               <Anchor className="text-zinc-500 hover:text-blood-red cursor-pointer" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-zinc-950 border-t border-zinc-900 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-black italic mb-4">BOUZZE</h2>
            <p className="text-zinc-500 font-mono text-sm max-w-md">
              THE END IS NEAR. WE PROVIDE THE SOUNDTRACK. <br />
              © 2026 BOUZZE RECORDS. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold uppercase mb-6 tracking-widest text-blood-red text-sm">Navigation</h4>
            <ul className="space-y-3 font-mono text-sm text-zinc-400">
              <li><Link to="/home" className="hover:text-white transition-colors">HOME</Link></li>
              <li><Link to="/music" className="hover:text-white transition-colors">AUDIO</Link></li>
              <li><Link to="/merch" className="hover:text-white transition-colors">GEAR</Link></li>
              <li><Link to="/gigs" className="hover:text-white transition-colors">LIVE</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold uppercase mb-6 tracking-widest text-blood-red text-sm">Follow</h4>
            <ul className="space-y-3 font-mono text-sm text-zinc-400">
  <li>
    <a 
      href="https://www.instagram.com/bouzze.hc/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="hover:text-white transition-colors"
    >
      INSTAGRAM
    </a>
  </li>

  <li>
    <a 
      href="https://open.spotify.com/album/7FQoPFIzSTxZxOyRW71S3Y?si=FkVbt8BIT1eDC-jc9MfNBQ" 
      target="_blank" 
      rel="noopener noreferrer"
      className="hover:text-white transition-colors"
    >
      SPOTIFY
    </a>
  </li>

  <li>
    <a 
      href="https://www.youtube.com/watch?v=Kxvhve_esas&list=RDKxvhve_esas&start_radio=1" 
      target="_blank" 
      rel="noopener noreferrer"
      className="hover:text-white transition-colors"
    >
      YOUTUBE
    </a>
  </li>

  <li>
    <a 
      href="#" 
      target="_blank" 
      rel="noopener noreferrer"
      className="hover:text-white transition-colors"
    >
      TWITCH
    </a>
  </li>
</ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-900 text-center text-zinc-700 font-mono text-[10px] tracking-[0.3em] uppercase">
          Noise is the universal language of the apocalypse.
        </div>
      </footer>
    </div>
  );
}
