"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Link from "next/link";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

type SortOption = "featured" | "price-low" | "price-high" | "rating";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "";
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let list = activeCat ? allProducts.filter((p) => p.categorySlug === activeCat) : allProducts;
    const sorted = [...list];
    switch (sortBy) {
      case "price-low": sorted.sort((a, b) => a.price - b.price); break;
      case "price-high": sorted.sort((a, b) => b.price - a.price); break;
      case "rating": sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
    }
    return sorted;
  }, [activeCat, sortBy]);

  const activeCatName = categories.find((c) => c.slug === activeCat)?.name || "All Products";
  const activeCatDesc = categories.find((c) => c.slug === activeCat)?.description || "Browse our complete collection of premium teas";

  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-[1400px] px-4 pt-28 pb-8 lg:px-8">
        <RevealOnScroll>
          <nav className="text-xs text-[var(--color-text-secondary)] mb-4">
            <Link href="/" className="hover:text-[var(--color-brand-cta)]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--color-text-primary)]">{activeCatName}</span>
          </nav>
          <h1 className="font-display text-4xl lg:text-5xl text-[var(--color-text-primary)] mb-3">{activeCatName}</h1>
          <p className="text-[var(--color-text-secondary)] text-base max-w-2xl">{activeCatDesc}</p>
        </RevealOnScroll>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          <Link href="/shop" className={`px-4 py-2 rounded-sm text-sm uppercase tracking-wider transition-all ${!activeCat ? "bg-[var(--color-brand-cta)] text-white glow-cta" : "border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-brand-cta)] hover:text-[var(--color-brand-cta)]"}`}>
            All
          </Link>
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/shop?cat=${cat.slug}`} className={`px-4 py-2 rounded-sm text-sm uppercase tracking-wider transition-all ${activeCat === cat.slug ? "bg-[var(--color-brand-cta)] text-white glow-cta" : "border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-brand-cta)] hover:text-[var(--color-brand-cta)]"}`}>
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-8 lg:px-8">
        <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-6">
          <p className="text-sm text-[var(--color-text-secondary)]">{filtered.length} products</p>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm font-medium text-[var(--color-text-primary)]">Sort by</label>
            <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="input-brand rounded-sm px-4 py-2 text-sm">
              {sortOptions.map((opt) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-20 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-[var(--color-text-secondary)]">No products found in this category.</p>
            <Link href="/shop" className="mt-4 inline-block"><Button variant="outline">View All Products <ChevronRight size={16} /></Button></Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1400px] px-4 pt-28 pb-20"><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{Array.from({length:8}).map((_,i)=><div key={i} className="h-96 skeleton-shimmer rounded-sm" />)}</div></div>}>
      <ShopContent />
    </Suspense>
  );
}
