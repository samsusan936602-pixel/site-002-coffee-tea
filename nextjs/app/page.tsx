"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Truck, Shield, RotateCcw, ChevronRight, Coffee, Leaf, Clock, Globe } from "lucide-react";
import { api } from "@/lib/api/client";
import { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const ts = [
  { name: "Margaret Chen", loc: "Seattle, WA", text: "The pour-over kettle changed my mornings. Spout control is unreal.", r: 5, p: "Gooseneck Kettle" },
  { name: "David Park", loc: "Brooklyn, NY", text: "Glass teapot arrived in two days. Borosilicate glass is thick and solid.", r: 5, p: "Borosilicate Teapot" },
  { name: "Yuki Tanaka", loc: "San Francisco, CA", text: "Third order. The matcha whisk is genuine bamboo, not cheap plastic.", r: 5, p: "Bamboo Matcha Set" },
];
const ti = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: Shield, title: "Secure Checkout", desc: "256-bit SSL encryption" },
  { icon: RotateCcw, title: "7-Day Returns", desc: "Hassle-free returns" },
  { icon: Star, title: "4.8/5 Rating", desc: "847 verified reviews" },
];
const ct = [
  { icon: Coffee, name: "Pour-Over Gear", desc: "Kettles, drippers, filters", img: "/images/products/hot-cinnamon-spice/main.webp" },
  { icon: Leaf, name: "Teapots", desc: "Glass, ceramic, cast iron", img: "/images/products/paris/main.webp" },
  { icon: Coffee, name: "Espresso Tools", desc: "Tampers, distributors, WDT", img: "/images/products/japanese-sencha/main.webp" },
  { icon: Leaf, name: "Matcha", desc: "Bamboo whisks, bowls, sifters", img: "/images/products/dragon-pearl-jasmine/main.webp" },
];
const bg = [
  { title: "Pour-Over Ratio Guide", desc: "The 1:16 golden ratio and why it matters.", img: "/images/products/hot-cinnamon-spice/gallery-1.webp", rt: "5 min" },
  { title: "Gongfu Tea Setup", desc: "Brew gongfu style with a gaiwan.", img: "/images/products/paris/gallery-1.webp", rt: "8 min" },
  { title: "Espresso Dialing In", desc: "Grind, dose, yield for balanced shots.", img: "/images/products/japanese-sencha/gallery-1.webp", rt: "12 min" },
];
const og = [
  { c: "Japan", d: "Arita porcelain, Tsubame-Sanjo kettles" },
  { c: "Taiwan", d: "Yixing clay gaiwans, Jianyang tenmoku cups" },
  { c: "Oregon", d: "Local ceramic studios, handmade stoneware" },
];

export default function HomePage() {
  const [f, setF] = useState<Product[]>([]);
  const [ld, setLd] = useState(true);
  useEffect(() => { api.getProducts({ sort: "rating", limit: 4 }).then((l) => { setF(l); setLd(false); }); }, []);
  return (<>
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0"><div className="absolute inset-0" style={{ background: "linear-gradient(135deg,var(--color-bg-primary) 0%,var(--color-bg-secondary) 50%,var(--color-bg-primary) 100%)" }} /><div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-10 blur-3xl" style={{ background: "var(--color-brand-cta)" }} /></div>
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 py-24"><div className="grid lg:grid-cols-2 gap-12 items-center"><div>
        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-4 font-medium">Small-Batch Sourced</motion.p>
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.1}} className="font-display text-5xl lg:text-7xl leading-none mb-6"><span className="block text-[var(--color-text-primary)]">BREW WITH</span><span className="block brand-text text-glow-cta">INTENTION</span></motion.h1>
        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.3}} className="text-[var(--color-text-secondary)] text-lg mb-8 max-w-lg">Hand-poured kettles, artisan teapots, and brewing tools from makers who care about the craft.</motion.p>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5,delay:0.4}} className="flex flex-wrap gap-4"><Link href="/shop"><Button size="lg" className="glow-cta">Shop Now <ChevronRight size={18} /></Button></Link><Link href="/about"><Button variant="outline" size="lg">Our Story</Button></Link></motion.div>
      </div><motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{duration:0.8,delay:0.2}} className="relative flex justify-center lg:justify-end"><div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-3xl overflow-hidden card-brand noise-overlay"><img src="/images/products/dragon-pearl-jasmine/main.webp" alt="Premium collection" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" /><div className="absolute bottom-6 left-6"><span className="text-lg font-medium text-white" style={{fontFamily:"var(--font-display)"}}>Premium Collection</span></div></div></motion.div></div></div>
    </section>
    <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-primary)]"><div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6"><div className="grid grid-cols-2 lg:grid-cols-4 gap-6">{ti.map((item,i)=>(<RevealOnScroll key={i} delay={i*0.1} className="flex items-center gap-3"><item.icon size={24} className="text-[var(--color-brand-cta)] flex-shrink-0" /><div><p className="text-sm font-medium text-[var(--color-text-primary)]">{item.title}</p><p className="text-xs text-[var(--color-text-secondary)]">{item.desc}</p></div></RevealOnScroll>))}</div></div></section>
    <section className="py-20 max-w-[1400px] mx-auto px-4 lg:px-8"><RevealOnScroll className="text-center mb-12"><p className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-3">Shop by Category</p><h2 className="font-display text-4xl lg:text-5xl"><span className="metal-text">FIND YOUR BREW</span></h2></RevealOnScroll><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">{ct.map((cat,i)=>(<RevealOnScroll key={i} delay={i*0.1}><Link href="/shop" className="group block relative aspect-[3/4] overflow-hidden rounded-sm card-brand"><img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-5"><cat.icon size={24} className="text-[var(--color-brand-cta)] mb-2" /><h3 className="font-display text-xl text-white mb-1">{cat.name}</h3><p className="text-xs text-white/70">{cat.desc}</p></div></Link></RevealOnScroll>))}</div></section>
    <section className="section-elevated py-20"><div className="max-w-[1400px] mx-auto px-4 lg:px-8"><RevealOnScroll className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4"><div><p className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-3">Top Picks</p><h2 className="font-display text-4xl lg:text-5xl"><span className="metal-text">FEATURED PRODUCTS</span></h2></div><Link href="/shop"><Button variant="outline" size="md">View All <ChevronRight size={16} /></Button></Link></RevealOnScroll><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">{ld?Array.from({length:4}).map((_,i)=><div key={i} className="h-96 skeleton-shimmer rounded-sm" />):f.slice(0,4).map((p,i)=><ProductCard key={p.id} product={p} index={i} />)}</div></div></section>
    <section className="py-20 max-w-[1400px] mx-auto px-4 lg:px-8"><RevealOnScroll className="text-center mb-12"><p className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-3">Learn</p><h2 className="font-display text-4xl lg:text-5xl"><span className="metal-text">BREW GUIDES</span></h2></RevealOnScroll><div className="grid grid-cols-1 md:grid-cols-3 gap-6">{bg.map((g,i)=>(<RevealOnScroll key={i} delay={i*0.1}><Link href="/about" className="group block card-brand rounded-sm overflow-hidden"><div className="relative aspect-[16/10] overflow-hidden"><img src={g.img} alt={g.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" /><div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 text-white text-xs px-2 py-1 rounded-sm"><Clock size={12} /> {g.rt}</div></div><div className="p-5"><h3 className="font-display text-lg text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-brand-cta)] transition-colors">{g.title}</h3><p className="text-sm text-[var(--color-text-secondary)]">{g.desc}</p></div></Link></RevealOnScroll>))}</div></section>
    <section className="section-elevated py-20"><div className="max-w-[1400px] mx-auto px-4 lg:px-8"><RevealOnScroll className="text-center mb-12"><p className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-3">Where We Source</p><h2 className="font-display text-4xl lg:text-5xl"><span className="metal-text">OUR ORIGINS</span></h2></RevealOnScroll><div className="grid grid-cols-1 md:grid-cols-3 gap-6">{og.map((o,i)=>(<RevealOnScroll key={i} delay={i*0.1}><div className="card-brand p-6 rounded-sm text-center h-full"><Globe size={32} className="text-[var(--color-brand-cta)] mx-auto mb-4" /><h3 className="font-display text-2xl text-[var(--color-text-primary)] mb-2">{o.c}</h3><p className="text-sm text-[var(--color-text-secondary)]">{o.d}</p></div></RevealOnScroll>))}</div></div></section>
    <section className="py-20 max-w-[1400px] mx-auto px-4 lg:px-8"><div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"><RevealOnScroll><p className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-3">Our Story</p><h2 className="font-display text-4xl lg:text-5xl mb-6"><span className="metal-text">BORN FROM PASSION</span></h2><div className="divider-brand w-32 mb-6" /><p className="text-[var(--color-text-secondary)] text-base mb-4 leading-relaxed">Started in a Portland apartment with a single pour-over stand and a stubborn belief that brewing gear should last decades, not months.</p><p className="text-[var(--color-text-secondary)] text-base mb-8 leading-relaxed">We work directly with small workshops in Japan, Taiwan, and Oregon. No middlemen, no markups. If we would not use it ourselves, we will not sell it.</p>
            <Link href="/about"><Button variant="outline" size="md">Read More <ChevronRight size={16} /></Button></Link>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm card-brand">
              <img src="/images/products/hot-cinnamon-spice/gallery-2.webp" alt="Artisan coffee brewing" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section-elevated py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <RevealOnScroll className="text-center mb-12">
            <p className="text-[var(--color-brand-cta)] text-sm uppercase tracking-[0.3em] mb-3">Reviews</p>
            <h2 className="font-display text-4xl lg:text-5xl"><span className="metal-text">WHAT CUSTOMERS SAY</span></h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ts.map((t, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="card-brand p-6 rounded-sm h-full">
                  <div className="flex gap-1 mb-4">{Array.from({ length: t.r }).map((_, j) => <Star key={j} size={16} className="fill-[var(--color-brand-cta)] text-[var(--color-brand-cta)]" />)}</div>
                  <p className="text-sm text-[var(--color-text-secondary)] mb-4 italic">“{t.text}”</p>
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm font-medium text-[var(--color-text-primary)]">{t.name}</p><p className="text-xs text-[var(--color-text-secondary)]">{t.loc}</p></div>
                    <span className="text-xs text-[var(--color-brand-cta)] font-medium">{t.p}</span>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
