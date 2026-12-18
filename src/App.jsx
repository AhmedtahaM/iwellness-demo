import React from "react";

const BASE = import.meta.env.BASE_URL;
const img = (name) => `${BASE}img/${name}`;

const services = [
  { title: "HYROX", desc: "Functional training & race prep.", img: img("hyrox.jpg"), w: 800, h: 533 },
  { title: "CrossFit", desc: "High-intensity community training.", img: img("crossfit.jpg"), w: 800, h: 533 },
  { title: "Boxing & Kickboxing", desc: "Learn technique, build power.", img: img("boxing.jpg"), w: 800, h: 1200 },
  { title: "Yoga", desc: "Mobility, breath & recovery.", img: img("yoga.jpg"), w: 800, h: 504 },
  { title: "Technogym Zone", desc: "Latest Technogym equipment.", img: img("technogym.jpg"), w: 800, h: 533 },
  { title: "Recovery & Nutrition", desc: "Hydrotherapy, massage & nutrition plans.", img: img("recovery.jpg"), w: 800, h: 533 },
];

const plans = [
  { name: "Monthly", tag: "Full Access", features: ["Technogym Access", "Group Classes", "Locker Room"] },
  { name: "Quarterly", tag: "Most Popular", features: ["Everything in Monthly", "Nutrition Guide", "2 Coaching Sessions"], popular: true },
  { name: "Yearly", tag: "Best Value", features: ["Everything in Quarterly", "Full Nutrition Plan", "Recovery Access"] },
];

function Wordmark({ className = "" }) {
  return (
    <span className={`font-black tracking-wide ${className}`}>
      IWELLNESS <span className="text-[#FFDD00]">GYM</span>
    </span>
  );
}

export default function App() {
  return (
    <div id="top" className="bg-[#0A0A0A] text-white font-sans overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-black/85 backdrop-blur-md flex justify-between items-center px-5 h-16" aria-label="Main">
        <a href="#top" aria-label="Iwellness Gym, back to top"><Wordmark className="text-base" /></a>
        <a href="#pricing" className="bg-[#FFDD00] text-black text-sm font-bold px-4 py-2 rounded-full">Join Now</a>
      </nav>

      {/* HERO */}
      <header className="relative min-h-[90vh] flex items-end pt-24">
        <img
          src={img("hero.jpg")}
          width="1600"
          height="1199"
          alt="Training floor at Iwellness Gym"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20"></div>
        <div className="relative p-6 pb-12 max-w-3xl">
          <span className="inline-block bg-[#FFDD00] text-black text-xs font-bold px-3 py-1 rounded-full">★ 4.9 RATED • SABA PASHA • ALEXANDRIA</span>
          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] mt-4">A NEW FITNESS<br /><span className="text-[#FFDD00]">ERA IN ALEX.</span></h1>
          <p className="text-gray-200 mt-4 max-w-md">Powered By Technogym • ONE MEMBERSHIP. ALL IN. Technogym, Classes, Nutrition & Recovery in one place.</p>
          <div className="flex gap-3 mt-6 flex-wrap">
            <a href="#pricing" className="bg-[#FFDD00] text-black font-bold px-6 py-3.5 rounded-full">Book Free Tour</a>
            <a href="#services" className="border border-white/40 px-6 py-3.5 rounded-full font-bold">Explore Gym</a>
          </div>
        </div>
      </header>

      {/* SERVICES */}
      <section id="services" className="p-6 py-14 max-w-6xl mx-auto">
        <h2 className="text-3xl font-black">TRAIN <span className="text-[#FFDD00]">YOUR WAY</span></h2>
        <p className="text-gray-400 text-sm mt-1">Real classes at Iwellness - Pick your style.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
          {services.map((s) => (
            <div key={s.title} className="bg-[#141414] rounded-2xl overflow-hidden">
              <img src={s.img} width={s.w} height={s.h} loading="lazy" decoding="async" className="h-36 w-full object-cover" alt={s.title} />
              <div className="p-3">
                <h3 className="font-bold text-sm">{s.title}</h3>
                <p className="text-gray-400 text-xs mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="px-6 pb-14 max-w-6xl mx-auto">
        <div className="on-yellow bg-[#FFDD00] text-black rounded-3xl p-6 md:flex justify-between items-center gap-6">
          <div>
            <h2 className="text-2xl font-black">WHY IWELLNESS?</h2>
            <p className="text-sm mt-1">Not just a gym. A full wellness system.</p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-5 md:mt-0 text-center">
            <div><p className="text-lg sm:text-xl font-black leading-tight">6 AM - 12 AM</p><p className="text-xs font-bold">Open Daily</p></div>
            <div><p className="text-lg sm:text-xl font-black leading-tight">4.9 ★</p><p className="text-xs font-bold">Rated</p></div>
            <div><p className="text-lg sm:text-xl font-black leading-tight">ALL IN</p><p className="text-xs font-bold">1 Membership</p></div>
          </div>
        </div>
      </section>

      {/* PRICING - TEASER, NO REAL PRICES */}
      <section id="pricing" className="px-6 pb-14 max-w-6xl mx-auto">
        <h2 className="text-3xl font-black">ONE MEMBERSHIP. <span className="text-[#FFDD00]">ALL IN.</span></h2>
        <p className="text-gray-400 text-sm mt-1">Technogym • Classes • Nutrition • Recovery. Ask for full pricing.</p>
        <div className="grid md:grid-cols-3 gap-3 mt-6">
          {plans.map((p) => (
            <div key={p.name} className={`rounded-3xl p-5 ${p.popular ? "bg-[#FFDD00] text-black" : "bg-[#141414]"}`}>
              <p className="text-sm font-bold opacity-80">{p.tag}</p>
              <p className="text-3xl font-black mt-1">{p.name}</p>
              <ul className="mt-4 space-y-2 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <button type="button" className={`btn-dark w-full mt-5 py-3 rounded-full font-bold ${p.popular ? "bg-black text-white" : "bg-white text-black"}`}>Ask For Price</button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111] px-6 py-10 text-center">
        <Wordmark className="text-2xl block" />
        <p className="text-gray-400 text-sm mt-2">Saba Pasha, Alexandria • Daily 6 AM - 12 AM</p>
        <p className="text-gray-400 text-sm">@iwellness.eg</p>
        <a href="#pricing" className="inline-block bg-[#FFDD00] text-black font-bold px-6 py-3 rounded-full mt-5">Book Your Free Tour</a>
        <p className="text-xs text-gray-500 mt-6">Demo Preview - Designed by Ahmed Taha • Full details, pricing & booking on request</p>
      </footer>
    </div>
  );
}
