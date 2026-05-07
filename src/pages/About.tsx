import vocal from '../assets/vocal.JPEG'
import guitar from '../assets/guitar.JPEG'
import bass from '../assets/bass.JPEG'
import drum from '../assets/drum.JPEG'
import melody from '../assets/melody.JPEG'
import head from '../assets/album.jpeg'

export default function About() {
  const members = [
    {
      name: "ABIN",
      role: "VOCALIST",
      img: vocal,
      desc: "Voice of rage. Every scream carries the collapse of control."
    },
    {
      name: "BEGESINTE",
      role: "RYTHM",
      img: guitar,
      desc: "Distortion architect. Builds chaos through sound."
    },
    {
      name: "GUNANJA",
      role: "BASS",
      img: bass,
      desc: "Deep frequencies. Heavy presence. No escape."
    },
    {
      name: "GAKENAL",
      role: "DRUMS",
      img: drum,
      desc: "Relentless rhythm. The engine of destruction."
    },
    {
      name: "GAKENAL",
      role: "MELODY",
      img: melody,
      desc: "Relentless rhythm. The engine of destruction."
    }
  ]

  return (
    <div className="pt-32 pb-24 max-w-5xl mx-auto px-4 text-white">
      
      {/* TOP SECTION */}
      <div className="grid md:grid-cols-[1.5fr_1fr] gap-16 items-start">
        
        <div className="space-y-12">
          
          <section>
            <h1 className="text-7xl md:text-9xl font-black mb-8 italic">
              BOUZZE
            </h1>

            <div className="space-y-6 text-xl text-zinc-400 font-medium leading-relaxed">
              <p>
                BORN FROM THE INDUSTRIAL RUINS OF THE NORTH,{" "}
                <span className="text-white">BOUZZE</span> IS THE SONIC
                MANIFESTATION OF PURE DISSONANCE AND URBAN DECAY.
              </p>

              <p>
                SINCE 2022, THE FOUR-PIECE OUTFIT HAS BEEN REDEFINING THE
                HARDCORE LANDSCAPE WITH A BLEND OF PRIMITIVE METAL RIFFS
                AND DISTORTED INDUSTRIAL SOUNDSCAPES.
              </p>

              <p className="text-blood-red italic text-2xl font-black border-l-4 border-blood-red pl-6">
                "WE ARE NOT HERE TO BE LIKED. WE ARE HERE TO BE HEARD."
              </p>
            </div>
          </section>

          {/* LINEUP + ORIGIN */}
          <section className="grid grid-cols-2 gap-8 border-t border-zinc-800 pt-12">
            
            <div>
              <h4 className="font-mono text-blood-red text-sm mb-4 uppercase tracking-tighter">
                Lineup
              </h4>

              <ul className="space-y-2 font-display font-bold uppercase text-lg">
                <li>ABIN - VOCAL</li>
                <li>BEGESINTE - RYTHM</li>
                <li>GUNANJA - BASS</li>
                <li>GAKENAL - DRUMS</li>
                <li>GAKENAL - MELODY</li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-blood-red text-sm mb-4 uppercase tracking-tighter">
                Origins
              </h4>

              <p className="font-display font-bold uppercase text-lg whitespace-pre-line">
                DETROIT, MI {"\n"} INDUSTRIAL DISTRICT {"\n"} SECTOR 7
              </p>
            </div>

          </section>
        </div>

        {/* SIDE IMAGE */}
        <div className="space-y-8 sticky top-32">
          
  <div className="aspect-[4/5] bg-zinc-900 border-2 border-blood-red overflow-hidden relative">
    <img
      src={head}
      alt="Band"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="bg-blood-red text-white p-6 font-display font-black text-center text-2xl uppercase skew-x-[-12deg]">
    EST. 2022
  </div>

</div>
      </div>

      {/* MANIFESTO */}
      <section className="mt-32">
        <h2 className="text-4xl font-black mb-12 italic border-b border-zinc-800 pb-4">
          MANIFESTO
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="card-brutal">
            <h4 className="text-xl font-black mb-4 flex items-center gap-2">
              <span className="text-blood-red">01</span> NO COMPROMISE
            </h4>
            <p className="text-zinc-500 text-sm">
              Every note is intentional. Every shout is a necessity.
              We refuse the clean, the corporate, the safe.
            </p>
          </div>

          <div className="card-brutal">
            <h4 className="text-xl font-black mb-4 flex items-center gap-2">
              <span className="text-blood-red">02</span> PURE ENERGY
            </h4>
            <p className="text-zinc-500 text-sm">
              The live experience is our holy ground. The pit is where
              truth is found. Physical dominance.
            </p>
          </div>

          <div className="card-brutal">
            <h4 className="text-xl font-black mb-4 flex items-center gap-2">
              <span className="text-blood-red">03</span> THE VOID
            </h4>
            <p className="text-zinc-500 text-sm">
              We explore the darkest corners of the human psyche and the
              mechanical world.
            </p>
          </div>

        </div>
      </section>

      {/* MEMBER SECTION */}
      <section className="mt-32">
        <h2 className="text-4xl font-black mb-12 italic border-b border-zinc-800 pb-4">
          THE UNIT
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          
          {members.map((member, i) => (
            <div
              key={i}
              className="group relative overflow-hidden border border-zinc-800"
            >
              
              <img
                src={member.img}
                className="w-full h-80 object-cover grayscale contrast-150 brightness-75 group-hover:grayscale-0 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6">
                
                <h3 className="text-2xl font-black">
                  {member.name}
                </h3>

                <p className="text-blood-red font-mono text-sm">
                  {member.role}
                </p>

                <p className="text-xs text-zinc-400 mt-2 opacity-0 group-hover:opacity-100 transition">
                  {member.desc}
                </p>

              </div>

              {/* RED OVERLAY EFFECT */}
              <div className="absolute inset-0 bg-blood-red/10 mix-blend-overlay opacity-40" />
            </div>
          ))}

        </div>
      </section>

    </div>
  )
}