const GIGS = [
  { date: "MAY 15", venue: "THE PIT", location: "BERLIN, DE", status: "ON SALE" },
  { date: "MAY 18", venue: "VOID CLUB", location: "PARIS, FR", status: "SOLD OUT" },
  { date: "MAY 22", venue: "UNDERGROUND", location: "LONDON, UK", status: "ON SALE" },
  { date: "JUN 05", venue: "CONCRETE JUNGLE", location: "NEW YORK, NY", status: "FEW TICKETS" },
  { date: "JUN 12", venue: "HELL ON EARTH FEST", location: "CLISSON, FR", status: "ON SALE" },
  { date: "JUN 28", venue: "RAGE ROOM", location: "LOS ANGELES, CA", status: "ON SALE" },
];

export default function Gigs() {
  return (
    <div className="pt-32 pb-24 max-w-5xl mx-auto px-4">
      <div className="mb-16 border-b border-zinc-800 pb-8 flex justify-between items-end">
        <div>
          <h1 className="text-6xl md:text-8xl font-black">TOURS</h1>
          <p className="text-blood-red font-mono tracking-widest mt-2 uppercase">Destruction Dates 2026</p>
        </div>
        <div className="hidden md:block text-right font-mono text-zinc-600 text-xs">
          STAY TUNED FOR <br/> MORE LOCATIONS
        </div>
      </div>

      <div className="space-y-4">
        {GIGS.map((gig, idx) => (
          <div 
            key={idx} 
            className="group flex flex-wrap items-center justify-between p-6 bg-zinc-900/30 border-l-4 border-transparent hover:border-blood-red hover:bg-zinc-900 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-8">
              <div className="text-3xl font-black font-display text-zinc-400 group-hover:text-white w-24">
                {gig.date.split(' ')[0]} <br/> <span className="text-sm text-blood-red">{gig.date.split(' ')[1]}</span>
              </div>
              <div>
                <h3 className="text-2xl font-black uppercase group-hover:text-blood-red transition-colors">{gig.venue}</h3>
                <p className="text-zinc-500 font-mono text-sm">{gig.location}</p>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center gap-6 w-full md:w-auto justify-between">
              <span className={`px-4 py-1 text-xs font-bold font-mono tracking-widest bg-zinc-800 ${
                gig.status === 'SOLD OUT' ? 'text-zinc-600' : 
                gig.status === 'FEW TICKETS' ? 'text-fire-orange bg-fire-orange/10 border border-fire-orange/20' : 
                'text-green-500 bg-green-500/10 border border-green-500/20'
              }`}>
                {gig.status}
              </span>
              <button 
                disabled={gig.status === 'SOLD OUT'}
                className={`btn-brutal px-6 py-2 text-sm ${gig.status === 'SOLD OUT' ? 'opacity-0' : 'opacity-100'}`}
              >
                TICKETS
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
         <p className="text-zinc-400 font-mono text-sm max-w-md mx-auto">
           ALL SHOWS ARE 18+ UNLESS SPECIFIED. <br/>
           NO RE-ENTRY. NO BULLSHIT.
         </p>
      </div>
    </div>
  );
}
