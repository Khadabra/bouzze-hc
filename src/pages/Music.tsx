import cover from '../assets/logo-3.PNG';
import album from '../assets/EP-Bouzze.png';
import album2 from '../assets/album-2.jpeg';

const tracks = [
  {
    title: "Burn It All",
    url: "https://open.spotify.com/track/2ZEv2muWxYAoJrVzWhd47L?si=4201ff6c782640ec"
  },
  {
    title: "Against 'EM",
    url: "https://open.spotify.com/track/3XvY9HXWUeJa6jShNSV08c?si=61aa6e687bb64002"
  },
  {
    title: "Genocide",
    url: "https://open.spotify.com/track/73Q0UflYkiiWQI7246C7Zi?si=6f6eb3e96a9f4d3c"
  },
  {
    title: "Break The Chain",
    url: "https://open.spotify.com/track/75s56H1rSY5UziczcYarXY?si=4f64d475c1e6465b"
  },
  {
    title: "F.J.",
    url: "https://open.spotify.com/track/0BI4qnNY1frhfv7xUd86qS?si=523a64e887e94545"
  }
];

export default function Music() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      
      <div className="mb-16">
        <h1 className="text-6xl md:text-8xl font-black">
          NOISE
        </h1>

        <p className="text-zinc-500 font-mono tracking-widest mt-2 uppercase">
          Discography & Audio
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">

        {/* Main Album */}
        <div className="space-y-8">

          <div className="aspect-square bg-zinc-900 relative border-l-8 border-blood-red overflow-hidden group">
            
            <img 
              src={cover} 
              alt="Album cover" 
              className="w-full h-full object-cover transition-all duration-700"
            />

            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black text-white">
              
              <h2 className="text-4xl font-black">
                WORLD BLEEDS
              </h2>

              <p className="font-mono text-blood-red tracking-widest">
                LATEST LP (2026)
              </p>

            </div>
          </div>

          {/* Spotify Embed */}
          <div className="bg-zinc-950 p-1 border border-zinc-900 rounded-xl overflow-hidden">
            
            <iframe 
              src="https://open.spotify.com/embed/artist/2wid7mtoX3HrB494bT6W90?utm_source=generator"
              width="100%" 
              height="400" 
              frameBorder="0" 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Spotify Embed"
            />

          </div>

        </div>

        {/* Right Side */}
        <div className="space-y-12">

          {/* Singles */}
          <section>

            <h3 className="text-2xl font-black mb-6 border-b border-blood-red/30 pb-2 italic">
              SINGLES
            </h3>

            <div className="space-y-4">

              {tracks.map((track, i) => (

                <a
                  key={i}
                  href={track.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-zinc-900/50 hover:bg-zinc-900 transition-all duration-300 cursor-pointer group hover:border-l-4 hover:border-blood-red"
                >

                  <div className="flex items-center gap-4">

                    <span className="text-zinc-600 font-mono">
                      0{i + 1}
                    </span>

                    <span className="font-display font-bold group-hover:text-blood-red transition-colors">
                      {track.title}
                    </span>

                  </div>

                  <span className="text-zinc-600 font-mono text-xs group-hover:text-white transition-colors">
                    PLAY
                  </span>

                </a>

              ))}

            </div>

          </section>

          {/* Previous Releases */}
          <section>

            <h3 className="text-2xl font-black mb-6 border-b border-blood-red/30 pb-2 italic">
              PREVIOUS RELEASES
            </h3>

            <div className="grid grid-cols-2 gap-4">

              {[1,2].map(i => (

                <div 
                  key={i}
                  className="aspect-square bg-zinc-950 border border-zinc-800 relative group overflow-hidden"
                >

                  <img 
                    src={i === 1 ? album2 : album}
                    alt="EP cover" 
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-500"
                  />

                  <div className="absolute inset-0 p-4 flex flex-col justify-end">

                    <span className="text-xs font-mono bg-blood-red text-white w-fit px-2 py-0.5">
                      2024 / 2025
                    </span>

                    <h4 className="text-lg font-black leading-tight mt-1 text-white">
                      {i === 1 ? 'THE PIT EP' : 'RAW DEMOS'}
                    </h4>

                  </div>

                </div>

              ))}

            </div>

          </section>

        </div>

      </div>

    </div>
  );
}