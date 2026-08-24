export const siteConfig = {
  name: "VELORA HUB",
  tagline: "Premium Coffee & Tea",
  description: "Shop premium coffee and tea accessories. Quality craftsmanship meets modern design.",
  url: "https://velorahuble.com",
  email: "support@velorahuble.com",
  phone: "+1-307-220-5428",
  address: { street: "1625 SE Hawthorne Blvd", city: "Portland", state: "OR", zip: "97214", country: "United States" },
  shipping: { freeThreshold: 50, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "Brew & Leaf LLC", state: "Oregon", governingLaw: "State of Oregon, United States of America" },
};

export const categories = [
  { id: "signature", slug: "signature", name: "Signature Blends", description: "Our most popular and beloved tea blends, crafted in small batches" },
  { id: "classics", slug: "classics", name: "Classic Teas", description: "Time-honored black tea favorites done right" },
  { id: "green", slug: "green", name: "Green Teas", description: "Fresh, grassy, and antioxidant-rich green teas from Japan and beyond" },
  { id: "herbal", slug: "herbal", name: "Herbal & Caffeine-Free", description: "Naturally caffeine-free herbal infusions and tisanes" },
  { id: "decaf", slug: "decaf", name: "Decaf Teas", description: "All the flavor you love, none of the caffeine" },
  { id: "black", slug: "black", name: "Black Teas", description: "Bold, full-bodied single-origin and blended black teas" },
  { id: "gift-cards", slug: "gift-cards", name: "Gift Cards", description: "The perfect gift for any tea lover" },
];

export const navLinks = [
  { label: "Signature Blends", href: "/shop?cat=signature", mega: false },
  { label: "Classic Teas", href: "/shop?cat=classics", mega: false },
  { label: "Green Teas", href: "/shop?cat=green", mega: false },
  { label: "Herbal", href: "/shop?cat=herbal", mega: false },
  { label: "Decaf", href: "/shop?cat=decaf", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
