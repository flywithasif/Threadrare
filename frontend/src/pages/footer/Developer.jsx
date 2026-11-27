import { Link } from "react-router-dom";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Code2, Layers3,
  MonitorSmartphone, ShoppingBag, Database, Workflow,
  Cloud, GitBranch, Mail, Phone, Globe, Sparkles,
  Braces, Terminal, Palette, Server, ExternalLink
} from "lucide-react";

const services = [
  { n: "01", icon: MonitorSmartphone, title: "Frontend Development", desc: "Modern, responsive interfaces built with React, JavaScript and Tailwind CSS.", tags: "REACT · UI ENGINEERING" },
  { n: "02", icon: Server, title: "Backend Development", desc: "Server-side applications, APIs, databases and business logic designed around real needs.", tags: "NODE.JS · API · DATABASES" },
  { n: "03", icon: Layers3, title: "Responsive Experiences", desc: "Thoughtful digital experiences that feel natural across mobile, tablet and desktop.", tags: "RESPONSIVE · UX" },
  { n: "04", icon: ShoppingBag, title: "E-commerce Solutions", desc: "Online stores with product catalogues, shopping carts, checkout and commerce workflows.", tags: "COMMERCE · CHECKOUT" },
  { n: "05", icon: Workflow, title: "System Architecture", desc: "Connected services, structured applications and scalable technical foundations.", tags: "ARCHITECTURE · SYSTEMS" },
  { n: "06", icon: Cloud, title: "Production Integrations", desc: "Payment gateways, authentication, cloud storage and deployment workflows.", tags: "INTEGRATIONS · CLOUD" }
];

const technologies = [
  ["01", "React.js", "FRONTEND"],
  ["02", "JavaScript", "LANGUAGE"],
  ["03", "Tailwind CSS", "STYLING"],
  ["04", "Node.js", "RUNTIME"],
  ["05", "Express.js", "BACKEND"],
  ["06", "MongoDB", "DATABASE"],
  ["07", "REST APIs", "INTEGRATION"],
  ["08", "Vite", "TOOLING"],
  ["09", "Cloudflare R2", "STORAGE"],
  ["10", "Git", "VERSION CONTROL"],
  ["11", "Vercel", "DEPLOYMENT"],
  ["12", "Payment Integrations", "COMMERCE"]
];

export default function Developer() {
  return (
    <main className="overflow-hidden bg-[#f7f4ef] text-[#201e1b]">

      {/* HERO */}
      <section className="relative bg-[#201f1c] text-white">
        <div className="pointer-events-none absolute -right-40 top-10 h-[650px] w-[650px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-16 top-28 h-[410px] w-[410px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute right-20 top-52 h-[180px] w-[180px] rounded-full border border-[#b99a70]/20" />

        <div className="relative mx-auto max-w-[1700px] px-6 pb-20 pt-8 sm:px-10 lg:px-16 lg:pb-28">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <Link to="/" className="font-serif text-[24px] font-semibold tracking-[-0.07em]">
              THREADRARE<span className="text-[#b99a70]">.</span>
            </Link>
            <span className="hidden text-[9px] tracking-[0.25em] text-white/45 sm:block">INDEPENDENT DEVELOPER / PORTFOLIO</span>
            <a href="#developer-contact" className="flex items-center gap-2 text-[9px] font-bold tracking-widest text-[#d2b58e]">
              LET'S TALK <ArrowUpRight size={14}/>
            </a>
          </div>

          <div className="grid items-center gap-14 pt-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:pt-24">
            <div>
              <div className="mb-9 flex items-center gap-3">
                <span className="h-px w-10 bg-[#b99a70]"/>
                <p className="text-[9px] font-bold tracking-[0.3em] text-[#c5a982]">THE PERSON BEHIND THE DIGITAL EXPERIENCE</p>
              </div>

              <h1 className="max-w-[1000px] text-[clamp(57px,9vw,130px)] font-semibold leading-[0.88] tracking-[-0.085em]">
                Building
                <br/>
                digital
                <br/>
                <span className="font-serif font-normal italic text-[#c5a982]">experiences.</span>
              </h1>

              <p className="mt-9 max-w-[570px] text-[13px] leading-8 text-white/60 sm:text-[15px]">
                I'm Asif — a Full Stack Developer focused on creating thoughtful digital experiences, modern websites and powerful e-commerce solutions.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#developer-contact" className="inline-flex h-14 items-center gap-5 bg-[#c2a47d] px-7 text-[9px] font-bold tracking-widest text-[#201e1b] transition hover:bg-white">
                  LET'S DISCUSS YOUR PROJECT <ArrowUpRight size={16}/>
                </a>
                <a href="https://flywithasif.vercel.app/" target="_blank" rel="noreferrer" className="inline-flex h-14 items-center gap-3 border border-white/20 px-7 text-[9px] font-bold tracking-widest transition hover:border-[#c2a47d] hover:text-[#c2a47d]">
                  VIEW PORTFOLIO <ExternalLink size={14}/>
                </a>
              </div>

              <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-[8px] font-semibold tracking-[0.19em] text-white/35">
                <span>FRONTEND</span><span>BACKEND</span><span>E-COMMERCE</span><span>INTEGRATIONS</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[440px]">
              <div className="relative aspect-[0.82] overflow-hidden border border-white/10 bg-[#292722] p-6 sm:p-8">
                <div className="absolute inset-5 border border-white/[0.07]"/>
                <div className="absolute right-8 top-8 text-[8px] tracking-[0.24em] text-white/35">DEVELOPER / 001</div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-[230px] w-[230px] items-center justify-center rounded-full border border-[#b99a70]/30 sm:h-[280px] sm:w-[280px]">
                    <div className="absolute inset-5 rounded-full border border-[#b99a70]/20"/>
                    <div className="absolute inset-10 rounded-full border border-white/10"/>
                    <span className="font-serif text-[130px] font-semibold tracking-[-0.12em] text-[#c2a47d] sm:text-[160px]">A<span className="text-white">.</span></span>
                  </div>
                </div>

                <div className="absolute bottom-10 left-8 right-8 flex items-end justify-between">
                  <div>
                    <p className="text-[8px] tracking-[0.25em] text-[#c2a47d]">INDEPENDENT DEVELOPER</p>
                    <p className="mt-2 font-serif text-3xl">Asif.</p>
                  </div>
                  <Code2 size={27} strokeWidth={1} className="text-white/35"/>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 border border-[#e6d9c9] bg-[#f7f4ef] px-5 py-4 text-[#201e1b] shadow-xl sm:-left-10">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9dfd2] text-[#94754f]"><Sparkles size={17}/></span>
                <div>
                  <p className="text-[8px] font-bold tracking-widest">DESIGN MEETS ENGINEERING</p>
                  <p className="mt-1 text-[9px] text-[#8b8175]">Thoughtful by intention.</p>
                </div>
              </div>
            </div>
          </div>

          <a href="#about-asif" className="mt-20 flex items-center gap-3 text-[8px] tracking-[0.23em] text-white/40 transition hover:text-[#c2a47d]">
            SCROLL TO EXPLORE <ArrowDownRight size={15}/>
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about-asif" className="scroll-mt-8 px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1450px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="flex items-center gap-3 text-[9px] font-bold tracking-[0.25em] text-[#9c7c56]"><span className="h-px w-8 bg-[#a88a63]"/> A LITTLE ABOUT ME</p>
            <h2 className="mt-7 font-serif text-[clamp(43px,5vw,68px)] leading-[1.02] tracking-[-0.06em]">
              Turning ideas into
              <br/><span className="italic text-[#a88a63]">digital reality.</span>
            </h2>
          </div>

          <div className="pt-2 lg:pt-12">
            <p className="text-[16px] leading-[2] text-[#514c45] sm:text-[19px]">
              I work across frontend engineering, backend development and practical problem-solving to build digital products that look refined, feel intuitive and work reliably.
            </p>
            <p className="mt-7 text-[13px] leading-8 text-[#898177]">
              From the first interface to the systems behind it, my focus is on creating useful experiences for real people and real businesses.
            </p>

            <div className="mt-12 grid gap-6 border-t border-[#e1d9ce] pt-8 sm:grid-cols-2">
              <div>
                <p className="font-serif text-4xl">Asif.</p>
                <p className="mt-2 text-[9px] font-bold tracking-[0.18em] text-[#9c7c56]">FULL STACK DEVELOPER</p>
              </div>
              <p className="max-w-[290px] text-[11px] leading-7 text-[#817a71]">Building modern web applications by bringing design, development and technology together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES STRIP */}
      <section className="border-y border-[#e4dbcf] bg-[#eee8df]">
        <div className="mx-auto grid max-w-[1450px] grid-cols-2 divide-x divide-y divide-[#dcd2c6] sm:grid-cols-4 sm:divide-y-0">
          {["FRONTEND & BACKEND","RESPONSIVE EXPERIENCES","E-COMMERCE PLATFORMS","API INTEGRATIONS"].map((item,i)=>(
            <div key={item} className="px-5 py-7 text-center sm:py-9">
              <p className="mb-3 font-serif text-xl text-[#a88a63]">0{i+1}</p>
              <p className="text-[8px] font-bold tracking-[0.14em] text-[#625b52]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="bg-[#201f1c] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1450px]">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="flex items-center gap-3 text-[9px] font-bold tracking-[0.25em] text-[#c2a47d]"><span className="h-px w-8 bg-[#c2a47d]"/> SELECTED WORK</p>
              <h2 className="mt-6 font-serif text-5xl tracking-[-0.06em] sm:text-7xl">A project brought <span className="italic text-[#c2a47d]">to life.</span></h2>
            </div>
            <span className="text-[9px] tracking-[0.2em] text-white/35">FEATURED PROJECT / 001</span>
          </div>

          <div className="mt-14 grid overflow-hidden border border-white/10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden bg-[#e9e1d6] p-8 text-[#211f1c] sm:min-h-[480px]">
              <div className="absolute -left-24 -top-28 h-[390px] w-[390px] rounded-full border border-[#bba78d]/50"/>
              <div className="absolute -right-24 -bottom-36 h-[440px] w-[440px] rounded-full border border-[#bba78d]/50"/>
              <div className="relative z-10 w-full max-w-[490px]">
                <div className="flex items-center justify-between border-b border-[#cfc3b3] pb-5">
                  <span className="font-serif text-[25px] font-semibold tracking-[-0.08em]">ANJELGIFT<span className="text-[#a88a63]">.</span></span>
                  <span className="text-[8px] tracking-[0.2em]">DIGITAL COMMERCE</span>
                </div>
                <div className="py-16 sm:py-20">
                  <p className="text-[8px] font-bold tracking-[0.25em] text-[#98784e]">MAKE EVERY GIFT SPECIAL.</p>
                  <h3 className="mt-5 font-serif text-5xl leading-[0.98] tracking-[-0.06em] sm:text-7xl">Little things.<br/><i className="text-[#a88a63]">Lovely moments.</i></h3>
                  <p className="mt-6 text-[10px] tracking-[0.12em] text-[#817a71]">A THOUGHTFUL E-COMMERCE EXPERIENCE</p>
                </div>
                <div className="flex items-center justify-between border-t border-[#cfc3b3] pt-5 text-[8px] tracking-[0.17em]">
                  <span>PROJECT / ANJELGIFT</span><span>01 — 01</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <p className="text-[8px] font-bold tracking-[0.25em] text-[#c2a47d]">E-COMMERCE EXPERIENCE</p>
              <h3 className="mt-5 font-serif text-5xl tracking-[-0.06em]">Anjelgift<span className="text-[#c2a47d]">.</span></h3>
              <p className="mt-7 text-[13px] leading-8 text-white/55">
                A complete e-commerce experience designed to bring products, customers and commerce operations together in one platform.
              </p>

              <div className="mt-9">
                <p className="text-[8px] font-bold tracking-[0.2em] text-white/35">TECHNOLOGY STACK</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["React","Node.js","MongoDB","Cloudflare R2"].map(t=>(
                    <span key={t} className="border border-white/15 px-4 py-2 text-[9px] text-white/70">{t}</span>
                  ))}
                </div>
              </div>

              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-[8px] font-bold tracking-[0.2em] text-white/35">CONTRIBUTION</p>
                <p className="mt-3 text-[12px] font-semibold tracking-[0.1em]">FULL STACK DEVELOPMENT</p>
              </div>

              <a href="https://anjelgift.com" target="_blank" rel="noreferrer" className="mt-10 inline-flex w-fit items-center gap-4 border-b border-[#c2a47d] pb-3 text-[9px] font-bold tracking-widest text-[#c2a47d] transition hover:text-white">
                EXPLORE THE PROJECT <ArrowUpRight size={16}/>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="flex items-center gap-3 text-[9px] font-bold tracking-[0.25em] text-[#9c7c56]"><span className="h-px w-8 bg-[#a88a63]"/> WHAT I DO</p>
              <h2 className="mt-6 font-serif text-5xl tracking-[-0.06em] sm:text-7xl">From concept <span className="italic text-[#a88a63]">to creation.</span></h2>
            </div>
            <p className="max-w-[300px] text-[11px] leading-7 text-[#898177]">A practical blend of creative thinking, engineering and implementation.</p>
          </div>

          <div className="grid border-l border-t border-[#e4dbcf] sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({n,icon:Icon,title,desc,tags})=>(
              <article key={n} className="group min-h-[280px] border-b border-r border-[#e4dbcf] bg-[#f7f4ef] p-7 transition duration-300 hover:bg-white sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] tracking-[0.2em] text-[#a88a63]">{n}</span>
                  <Icon size={22} strokeWidth={1.4} className="text-[#a88a63] transition group-hover:-translate-y-1"/>
                </div>
                <h3 className="mt-12 font-serif text-[26px] tracking-[-0.04em]">{title}</h3>
                <p className="mt-4 min-h-[65px] text-[11px] leading-7 text-[#817a71]">{desc}</p>
                <p className="mt-7 border-t border-[#e9e1d7] pt-5 text-[8px] font-bold tracking-[0.16em] text-[#a88a63]">{tags}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="border-y border-[#e4dbcf] bg-[#eee8df] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1450px]">
          <p className="flex items-center gap-3 text-[9px] font-bold tracking-[0.25em] text-[#9c7c56]"><span className="h-px w-8 bg-[#a88a63]"/> THE TOOLKIT</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="font-serif text-5xl leading-[1.04] tracking-[-0.06em] sm:text-7xl">Built with <span className="italic text-[#a88a63]">the right tools.</span></h2>
              <p className="mt-7 max-w-[380px] text-[12px] leading-8 text-[#817a71]">Modern technologies selected to create reliable, maintainable and scalable digital experiences.</p>
            </div>
            <div className="grid grid-cols-2 border-l border-t border-[#d9cec0] sm:grid-cols-3">
              {technologies.map(([n,name,type])=>(
                <div key={n} className="group min-h-[112px] border-b border-r border-[#d9cec0] p-4 transition hover:bg-white sm:p-5">
                  <p className="text-[8px] tracking-[0.18em] text-[#a88a63]">{n}</p>
                  <h3 className="mt-4 text-[12px] font-semibold tracking-[-0.02em] sm:text-[13px]">{name}</h3>
                  <p className="mt-2 text-[7px] tracking-[0.14em] text-[#948a7e]">{type}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1450px] gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="flex items-center gap-3 text-[9px] font-bold tracking-[0.25em] text-[#9c7c56]"><span className="h-px w-8 bg-[#a88a63]"/> THE APPROACH</p>
            <h2 className="mt-7 font-serif text-5xl leading-[1.05] tracking-[-0.06em] sm:text-7xl">
              Good design gets attention.
              <br/>
              <span className="italic text-[#a88a63]">Great engineering earns trust.</span>
            </h2>
          </div>
          <div className="border-l border-[#ded5ca] pl-7 sm:pl-12">
            <p className="text-[15px] leading-9 text-[#5c554d]">Every detail matters — from the first interaction to the technology powering the experience.</p>
            <div className="mt-10 space-y-7">
              {[
                ["01","Thoughtful interfaces","Design that feels intentional and easy to use."],
                ["02","Practical engineering","Technology chosen to solve real problems."],
                ["03","Reliable execution","Attention to detail from concept to deployment."]
              ].map(([n,title,desc])=>(
                <div key={n} className="flex gap-5 border-t border-[#e4dbcf] pt-5">
                  <span className="text-[9px] text-[#a88a63]">{n}</span>
                  <div><h3 className="text-[12px] font-semibold">{title}</h3><p className="mt-2 text-[10px] leading-6 text-[#898177]">{desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="developer-contact" className="scroll-mt-8 bg-[#201f1c] px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1450px]">
          <p className="flex items-center gap-3 text-[9px] font-bold tracking-[0.25em] text-[#c2a47d]"><span className="h-px w-8 bg-[#c2a47d]"/> HAVE A PROJECT IN MIND?</p>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <h2 className="font-serif text-[clamp(55px,8vw,105px)] leading-[0.94] tracking-[-0.07em]">
                Let's build
                <br/>
                <span className="italic text-[#c2a47d]">something great.</span>
              </h2>
              <p className="mt-8 max-w-[530px] text-[12px] leading-8 text-white/50 sm:text-[14px]">Have an idea, a business or a digital product in mind? Get in touch and let's discuss how to bring it to life.</p>
              <a href="mailto:flywithasif@gmail.com" className="mt-9 inline-flex h-14 items-center gap-5 bg-[#c2a47d] px-7 text-[9px] font-bold tracking-widest text-[#201e1b] transition hover:bg-white">
                START A CONVERSATION <ArrowUpRight size={16}/>
              </a>
            </div>

            <div className="border-t border-white/15">
              <a href="mailto:flywithasif@gmail.com" className="flex items-center gap-5 border-b border-white/15 py-6 transition hover:text-[#c2a47d]">
                <Mail size={19} className="text-[#c2a47d]"/>
                <span className="min-w-0 flex-1"><small className="block text-[8px] tracking-[0.2em] text-white/35">EMAIL</small><b className="mt-2 block break-all text-[12px] font-medium">flywithasif@gmail.com</b></span>
                <ArrowUpRight size={16}/>
              </a>
              <a href="tel:+917510092454" className="flex items-center gap-5 border-b border-white/15 py-6 transition hover:text-[#c2a47d]">
                <Phone size={19} className="text-[#c2a47d]"/>
                <span className="min-w-0 flex-1"><small className="block text-[8px] tracking-[0.2em] text-white/35">PHONE</small><b className="mt-2 block text-[12px] font-medium">+91 75100 92454</b></span>
                <ArrowUpRight size={16}/>
              </a>
              <a href="https://flywithasif.vercel.app/" target="_blank" rel="noreferrer" className="flex items-center gap-5 py-6 transition hover:text-[#c2a47d]">
                <Globe size={19} className="text-[#c2a47d]"/>
                <span className="min-w-0 flex-1"><small className="block text-[8px] tracking-[0.2em] text-white/35">PORTFOLIO</small><b className="mt-2 block break-all text-[12px] font-medium">flywithasif.vercel.app</b></span>
                <ArrowUpRight size={16}/>
              </a>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-7">
            <Link to="/" className="font-serif text-[22px] font-semibold tracking-[-0.07em]">THREADRARE<span className="text-[#c2a47d]">.</span></Link>
            <p className="text-[8px] tracking-[0.2em] text-white/35">INDEPENDENT DEVELOPER · DIGITAL EXPERIENCES</p>
            <a href="#top" onClick={(e)=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"});}} className="flex items-center gap-2 text-[8px] tracking-widest text-white/55 hover:text-[#c2a47d]">BACK TO TOP <ArrowUpRight size={13}/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
