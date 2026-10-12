'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { useCartStore } from '@/lib/store/cart';
import { allProducts as products, type Product } from '@/lib/data/products';
import { formatUSD } from '@/lib/format';

const FONTS = {
  heading: "'Playfair Display', serif",
  body: "'Inter', sans-serif",
};

/* ═══════════════════════════════════════════════════════════════
   PRODUCT DETAIL PAGE — Warm Earthy Theme
   Coffee & Tea Accessories E-Commerce
   ═══════════════════════════════════════════════════════════════ */

function StarRating({ rating, size = 'text-sm' }: { rating: number; size?: string }) {
  return (
    <span className={`${size} tracking-wider`} style={{ color: '#C4A77D' }}>
      {'★'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
    </span>
  );
}

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const product = products.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'shipping'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  const add = useCartStore((s) => s.add);

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-32 text-center" style={{ fontFamily: FONTS.body }}>
        <h1 className="text-3xl font-semibold mb-4" style={{ fontFamily: FONTS.heading, color: '#2C1810' }}>
          Product Not Found
        </h1>
        <p className="mb-6" style={{ color: '#8B7355' }}>The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          href="/shop"
          className="inline-block rounded-full px-8 py-3 text-sm font-semibold transition-colors"
          style={{ background: '#6F4E37', color: '#FAF6F1' }}
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const variant = product.variants[selectedVariant];
  const images = product.images.length > 0 ? product.images : ['/images/placeholder.png'];
  const tabs = [
    { key: 'description' as const, label: 'Description' },
    { key: 'specs' as const, label: 'Specifications' },
    { key: 'shipping' as const, label: 'Shipping & Returns' },
  ];

  const handleAddToCart = () => {
    add({
      productId: product.id,
      title: product.title,
      price: variant.price,
      image: images[0],
      qty,
      variant: variant.title,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10" style={{ fontFamily: FONTS.body }}>
      {/* ═══ BREADCRUMB ═══ */}
      <nav className="mb-6 flex items-center gap-1.5 text-xs" style={{ color: '#8B7355' }}>
        <Link href="/" className="hover:underline transition-colors" style={{ color: '#6F4E37' }}>
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:underline transition-colors" style={{ color: '#6F4E37' }}>
          Shop
        </Link>
        <span>/</span>
        <span style={{ color: '#C4A77D' }}>{product.category}</span>
        <span>/</span>
        <span style={{ color: '#2C1810', fontWeight: 500 }}>{product.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* ═══ LEFT: IMAGE GALLERY ═══ */}
        <Reveal>
          <div className="flex flex-col-reverse gap-3 lg:flex-row">
            {/* Thumbnails */}
            <div className="flex gap-2 lg:flex-col overflow-x-auto lg:overflow-y-auto lg:max-h-[600px] pb-1 lg:pb-0">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className="shrink-0 w-16 h-16 lg:w-[72px] lg:h-[72px] rounded-lg overflow-hidden border-2 transition-all duration-200"
                  style={{
                    borderColor: i === activeImage ? '#6F4E37' : '#E8D5B7',
                    boxShadow: i === activeImage ? '0 0 0 2px rgba(111,78,55,0.2)' : 'none',
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div
              className="relative flex-1 overflow-hidden rounded-2xl"
              style={{ background: '#FAF6F1' }}
            >
              <img
                src={images[activeImage]}
                alt={product.title}
                className="w-full aspect-square object-cover"
                fetchPriority="high"
              />
              {product.images.length > 1 && (
                <div
                  className="absolute bottom-3 right-3 rounded-full px-2.5 py-1 text-xs font-medium"
                  style={{ background: 'rgba(44,24,16,0.7)', color: '#FAF6F1' }}
                >
                  {activeImage + 1} / {images.length}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* ═══ RIGHT: PRODUCT DETAILS (sticky on desktop) ═══ */}
        <Reveal delay={0.1}>
          <div className="flex flex-col">
            <div className="lg:sticky lg:top-24">
              {/* Category */}
              <div
                className="mb-2 inline-block rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase"
                style={{ background: '#F5E6D3', color: '#6F4E37' }}
              >
                {product.category}
              </div>

              {/* Title */}
              <h1
                className="text-3xl font-semibold leading-tight md:text-4xl"
                style={{ fontFamily: FONTS.heading, color: '#2C1810' }}
              >
                {product.title}
              </h1>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-3">
                <StarRating rating={product.rating} />
                <span className="text-sm" style={{ color: '#8B7355' }}>
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl font-bold" style={{ color: '#6F4E37' }}>
                  {formatUSD(variant.price)}
                </span>
                {product.variants.length > 1 && product.variants[0]?.price !== variant.price && (
                  <span className="text-lg line-through" style={{ color: '#C4A77D' }}>
                    {formatUSD(product.variants[0].price)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed" style={{ color: '#5C4A3A' }}>
                {product.description}
              </p>

              {/* Variant Swatches */}
              {product.variants.length > 1 && (
                <div className="mt-6">
                  <label className="block text-sm font-medium mb-3" style={{ color: '#2C1810' }}>
                    {product.variants[0]?.title?.includes(':')
                      ? product.variants[0].title.split(':')[0].trim()
                      : 'Select Option'}
                    : <span className="ml-1 font-normal" style={{ color: '#6F4E37' }}>{variant.title}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v, i) => (
                      <button
                        key={v.id}
                        onClick={() => {
                          setSelectedVariant(i);
                          setActiveImage(0);
                        }}
                        className="rounded-full border-2 px-4 py-2 text-sm font-medium transition-all duration-200"
                        style={{
                          borderColor: i === selectedVariant ? '#6F4E37' : '#E8D5B7',
                          background: i === selectedVariant ? '#6F4E37' : 'transparent',
                          color: i === selectedVariant ? '#FAF6F1' : '#5C4A3A',
                          opacity: v.available ? 1 : 0.4,
                          cursor: v.available ? 'pointer' : 'not-allowed',
                        }}
                        disabled={!v.available}
                      >
                        {v.title}
                        {!v.available && (
                          <span className="ml-1.5 text-xs opacity-70">(Sold out)</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="mt-7 flex items-center gap-3">
                <div
                  className="flex items-center rounded-full border-2"
                  style={{ borderColor: '#E8D5B7' }}
                >
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-11 h-11 flex items-center justify-center text-lg font-medium transition-colors hover:bg-[#F5E6D3] rounded-l-full"
                    style={{ color: '#5C4A3A' }}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span
                    className="w-11 text-center text-sm font-semibold"
                    style={{ color: '#2C1810' }}
                  >
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-11 h-11 flex items-center justify-center text-lg font-medium transition-colors hover:bg-[#F5E6D3] rounded-r-full"
                    style={{ color: '#5C4A3A' }}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 rounded-full py-3.5 text-sm font-semibold tracking-wide transition-all duration-300"
                  style={{
                    background: addedToCart ? '#5C8A4A' : '#6F4E37',
                    color: '#FAF6F1',
                    boxShadow: '0 4px 14px rgba(111,78,55,0.3)',
                  }}
                >
                  {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
              </div>

              {/* Trust Signals */}
              <div
                className="mt-5 rounded-xl p-4 space-y-2.5"
                style={{
                  background: 'linear-gradient(135deg, #FAF6F1 0%, #F5E6D3 100%)',
                  border: '1px solid #E8D5B7',
                }}
              >
                <div className="flex items-center gap-3 text-sm" style={{ color: '#5C4A3A' }}>
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: '#6F4E37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong style={{ color: '#2C1810' }}>Free Shipping</strong> on orders over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm" style={{ color: '#5C4A3A' }}>
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: '#6F4E37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong style={{ color: '#2C1810' }}>7-Day</strong> hassle-free returns</span>
                </div>
                <div className="flex items-center gap-3 text-sm" style={{ color: '#5C4A3A' }}>
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: '#6F4E37' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span><strong style={{ color: '#2C1810' }}>Secure Checkout</strong> with SSL encryption</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ═══ PRODUCT TABS ═══ */}
      <Reveal>
        <div className="mt-16">
          {/* Tab Navigation */}
          <div
            className="flex gap-0 rounded-t-xl overflow-hidden border-b-2"
            style={{ borderColor: '#E8D5B7' }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="flex-1 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 relative"
                style={{
                  fontFamily: FONTS.heading,
                  color: activeTab === tab.key ? '#6F4E37' : '#8B7355',
                  background: activeTab === tab.key ? '#FAF6F1' : '#F5E6D3',
                }}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ background: '#6F4E37' }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div
            className="rounded-b-xl p-6 md:p-8"
            style={{ background: '#FAF6F1', border: '1px solid #E8D5B7', borderTop: 'none' }}
          >
            {activeTab === 'description' && (
              <div className="max-w-3xl">
                <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#5C4A3A' }}>
                  {product.longDescription}
                </p>
                {product.materials.length > 0 && (
                  <div className="mt-6">
                    <h3
                      className="text-lg font-semibold mb-3"
                      style={{ fontFamily: FONTS.heading, color: '#2C1810' }}
                    >
                      Materials
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.materials.map((mat) => (
                        <span
                          key={mat}
                          className="rounded-full px-3 py-1 text-xs font-medium"
                          style={{ background: '#F5E6D3', color: '#6F4E37' }}
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {product.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs"
                        style={{ color: '#C4A77D' }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-3xl">
                <dl className="space-y-0">
                  {Object.entries(product.specs).map(([key, value], i) => (
                    <div
                      key={key}
                      className="flex justify-between py-3 text-sm"
                      style={{
                        borderBottom: i < Object.entries(product.specs).length - 1 ? '1px solid #E8D5B7' : 'none',
                      }}
                    >
                      <dt className="font-medium" style={{ color: '#8B7355' }}>
                        {key}
                      </dt>
                      <dd className="text-right font-medium" style={{ color: '#2C1810' }}>
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="max-w-3xl space-y-8">
                <div>
                  <h3
                    className="text-lg font-semibold mb-3 flex items-center gap-2"
                    style={{ fontFamily: FONTS.heading, color: '#2C1810' }}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} style={{ color: '#6F4E37' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21M3.375 14.25h3.75l1.5-3h6l1.5 3h3.75m-13.5 0V6.375c0-.621.504-1.125 1.125-1.125h8.25c.621 0 1.125.504 1.125 1.125v7.875" />
                    </svg>
                    Shipping
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#5C4A3A' }}>
                    {product.shippingInfo}
                  </p>
                </div>
                <div>
                  <h3
                    className="text-lg font-semibold mb-3 flex items-center gap-2"
                    style={{ fontFamily: FONTS.heading, color: '#2C1810' }}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} style={{ color: '#6F4E37' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                    </svg>
                    Returns
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#5C4A3A' }}>
                    {product.returnsInfo}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      {/* ═══ REVIEWS SECTION ═══ */}
      <Reveal>
        <div className="mt-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2
                className="text-2xl font-semibold"
                style={{ fontFamily: FONTS.heading, color: '#2C1810' }}
              >
                Customer Reviews
              </h2>
              <div className="mt-2 flex items-center gap-3">
                <StarRating rating={product.rating} size="text-lg" />
                <span className="text-sm font-medium" style={{ color: '#6F4E37' }}>
                  {product.rating} out of 5
                </span>
                <span className="text-sm" style={{ color: '#8B7355' }}>
                  ({product.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {product.reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl p-6 transition-shadow duration-200 hover:shadow-md"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8D5B7',
                  boxShadow: '0 1px 3px rgba(111,78,55,0.05)',
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <StarRating rating={review.rating} />
                      {review.verified && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
                          style={{ background: '#F0F7ED', color: '#5C8A4A' }}
                        >
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <h4
                      className="text-base font-semibold"
                      style={{ fontFamily: FONTS.heading, color: '#2C1810' }}
                    >
                      {review.title}
                    </h4>
                  </div>
                  <span className="text-xs" style={{ color: '#C4A77D' }}>
                    {new Date(review.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: '#5C4A3A' }}>
                  {review.body}
                </p>
                <div className="mt-3 text-xs font-medium" style={{ color: '#8B7355' }}>
                  — {review.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
