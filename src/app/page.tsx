import { MoveRight, Menu } from "lucide-react";

export default function Home() {
  // تاتير الـ Reveal البسيط باستعمال Tailwind
  const revealClasses = "transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] transform";

  return (
    <main className="bg-white text-black selection:bg-primary selection:text-white overflow-x-hidden">
      
      {/* HEADER */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 bg-white/80 backdrop-blur-md">
        <div className="font-bold text-xl tracking-tighter">ANAS.</div>
        <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-widest font-semibold">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <Menu className="w-6 h-6 cursor-pointer md:hidden" />
      </nav>

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col justify-center px-6 md:px-12">
        <div className={revealClasses}>
          <span className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Based in Morocco</span>
          <h1 className="text-[12vw] md:text-[8vw] font-bold leading-[0.9] tracking-tighter mb-8 italic md:not-italic">
            CREATIVE <br /> <span className="text-secondary opacity-20">WEB</span> DESIGNER
          </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-8 mt-4">
            <p className="max-w-md text-secondary text-lg leading-relaxed font-light">
              Crafting high-end digital experiences with a focus on motion design and minimal aesthetics.
            </p>
            <div className="w-16 h-[1px] bg-black hidden md:block"></div>
            <a href="#projects" className="group flex items-center gap-2 font-bold uppercase text-xs tracking-widest hover:text-primary transition-colors">
              View Work <MoveRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-40 px-6 md:px-12 bg-[#fafafa]">
        <div className="grid md:grid-cols-2 gap-20 items-start max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Elevating brands <br /> through digital clarity.
          </h2>
          <div className="space-y-6">
            <p className="text-xl text-secondary leading-relaxed font-light">
              I believe that less is more. By using generous white space and bold typography, I create interfaces that feel premium and effortless to use.
            </p>
            <p className="text-[#888] leading-loose">
              Specializing in Next.js 16, TypeScript, and high-end UI/UX architecture for modern SaaS and professional portfolios.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-32 px-6 md:px-12 border-y border-gray-100">
        <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {['UI/UX Design', 'Development', 'Motion Design'].map((service, i) => (
            <div 
              key={i} 
              className="bg-white py-24 px-8 hover:bg-black group transition-colors duration-500 cursor-default"
            >
              <span className="text-xs text-primary font-mono mb-4 block">0{i+1}</span>
              <h3 className="text-2xl font-bold group-hover:text-white transition-colors tracking-tight">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS (Bento Style) */}
      <section id="projects" className="py-32 px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-black">WORKS</h2>
          <span className="text-secondary text-sm font-mono tracking-widest">© 2024 - 2026</span>
        </div>
        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-8 h-[500px] md:h-[700px] bg-gray-100 overflow-hidden relative group cursor-pointer transition-transform duration-700 hover:scale-[0.99]">
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500 z-10" />
            <div className="absolute bottom-10 left-10 z-20 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
              <h4 className="text-3xl font-bold text-white uppercase italic tracking-tighter">Premium SaaS Interface</h4>
              <p className="text-white/80 text-xs tracking-[0.2em] mt-2 font-bold">NEXT.JS / TAILWIND</p>
            </div>
          </div>
          <div className="md:col-span-4 h-[500px] md:h-[700px] bg-gray-200 grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer" />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-40 px-6 md:px-12 bg-black text-white text-center">
        <div>
          <h2 className="text-[10vw] font-bold leading-none mb-12 tracking-tighter">LET'S TALK.</h2>
          <a 
            href="mailto:anas@example.com" 
            className="text-xl md:text-4xl font-light underline underline-offset-[12px] hover:text-primary transition-all duration-300"
          >
            hello@anas-dev.com
          </a>
          <div className="flex justify-center gap-12 mt-24 text-[10px] uppercase tracking-[0.4em] text-secondary font-bold">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Behance</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-secondary font-medium border-t border-gray-50">
        <p>© 2026 ANAS PORTFOLIO — ALL RIGHTS RESERVED</p>
        <p>CASABLANCA, MOROCCO — 22:16</p>
      </footer>
    </main>
  );
}