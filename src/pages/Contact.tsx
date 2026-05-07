import { Mail, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4">
      <div className="mb-16 border-l-8 border-blood-red pl-8">
        <h1 className="text-6xl md:text-9xl font-black">VOICE</h1>
        <p className="text-zinc-500 font-mono tracking-widest mt-2 uppercase">Contact & Socials</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-2xl font-black mb-8 italic">SEND A TRANSMISSION</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block font-mono text-xs uppercase text-zinc-500 mb-2">Subject Name</label>
              <input type="text" className="w-full bg-zinc-900 border border-zinc-800 p-3 font-display focus:border-blood-red outline-none focus:ring-1 focus:ring-blood-red transition-all" />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-zinc-500 mb-2">Email Address</label>
              <input type="email" className="w-full bg-zinc-900 border border-zinc-800 p-3 font-display focus:border-blood-red outline-none focus:ring-1 focus:ring-blood-red transition-all" />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase text-zinc-500 mb-2">Message Content</label>
              <textarea rows={5} className="w-full bg-zinc-900 border border-zinc-800 p-3 font-display focus:border-blood-red outline-none focus:ring-1 focus:ring-blood-red transition-all resize-none"></textarea>
            </div>
            <button className="btn-brutal w-full">SUBMIT</button>
          </form>
        </div>

        <div className="space-y-12">
          <section>
            <h3 className="text-2xl font-black mb-8 italic">CHANNELS</h3>
            <div className="grid grid-cols-2 gap-4">
              <a href="#" className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 hover:border-blood-red transition-all group">
                <Instagram className="group-hover:text-blood-red" /> 
                <span className="font-display font-bold text-sm uppercase">Instagram</span>
              </a>
              <a href="#" className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 hover:border-blood-red transition-all group">
                <Twitter className="group-hover:text-blood-red" /> 
                <span className="font-display font-bold text-sm uppercase">X / Twitter</span>
              </a>
              <a href="#" className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 hover:border-blood-red transition-all group">
                <Youtube className="group-hover:text-blood-red" /> 
                <span className="font-display font-bold text-sm uppercase">YouTube</span>
              </a>
              <a href="#" className="flex items-center gap-4 p-4 bg-zinc-900 border border-zinc-800 hover:border-blood-red transition-all group">
                <Mail className="group-hover:text-blood-red" /> 
                <span className="font-display font-bold text-sm uppercase">Email</span>
              </a>
            </div>
          </section>

          <section className="bg-blood-red/10 border border-blood-red/30 p-8 space-y-4">
            <h4 className="text-xl font-black">BOOKING / MGMT</h4>
            <div className="font-mono text-sm space-y-2">
               <p><span className="text-zinc-500">EUROPE:</span> klaus@void-mgmt.com</p>
               <p><span className="text-zinc-500">USA:</span> james@chaos-agency.com</p>
               <p><span className="text-zinc-500">PRESS:</span> media@bouzze.com</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
