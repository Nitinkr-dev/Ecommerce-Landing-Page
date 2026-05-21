"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Obsidian Desk Pro", price: 1299, tag: "Bestseller", hue: "#f59e0b", icon: "desk", cat: "Furniture" },
  { id: 2, name: "Lumina Arc Chair", price: 849, tag: "New", hue: "#34d399", icon: "chair", cat: "Seating" },
  { id: 3, name: "Nomad Carbon Bag", price: 349, tag: "Limited", hue: "#818cf8", icon: "bag", cat: "Carry" },
  { id: 4, name: "Arc Ultra Monitor", price: 2199, tag: "Pro", hue: "#fb7185", icon: "monitor", cat: "Screens" },
  { id: 5, name: "Flow 75% Keyboard", price: 429, tag: "Popular", hue: "#38bdf8", icon: "keyboard", cat: "Input" },
  { id: 6, name: "Aura Halo Lamp", price: 279, tag: "Sale", hue: "#a78bfa", icon: "lamp", cat: "Lighting" },
];

const TESTIMONIALS = [
  { name: "Aria Chen", role: "Creative Director - Fold Studio", quote: "This workspace collection rewired my entire creative process. The craft is unmistakable - it is the difference between working and thriving.", av: "AC", c: "#f59e0b" },
  { name: "Marcus Webb", role: "Founder - Meridian Agency", quote: "We outfitted our entire 40-person studio. Zero compromises - the quality holds up under daily professional use. Remarkable.", av: "MW", c: "#34d399" },
  { name: "Sophia Laurent", role: "Lead Designer - Prism Co.", quote: "At this price point I have tried everything. Obsidia is not just a product line - it is a philosophy. Nothing else comes close.", av: "SL", c: "#818cf8" },
];

const PLANS = [
  { name: "Studio", price: "$49", period: "/mo", sub: "For solo creatives", features: ["5 orders/month", "Standard shipping", "Email support", "Basic analytics"], highlight: false },
  { name: "Agency", price: "$149", period: "/mo", sub: "For growing teams", features: ["Unlimited orders", "Priority shipping", "24/7 concierge", "Advanced analytics", "Custom branding", "API access"], highlight: true },
  { name: "Enterprise", price: "Custom", period: "", sub: "For large operations", features: ["Volume pricing", "Dedicated manager", "White-label", "SLA guarantee", "Custom integrations"], highlight: false },
];

const FEATURES = [
  { icon: "zap", t: "Same-Day Dispatch", d: "Orders placed before 2PM ship today, every day, with live GPS tracking." },
  { icon: "shield", t: "Lifetime Warranty", d: "We guarantee every product forever. Period. No asterisks, no exceptions." },
  { icon: "headphones", t: "Concierge Support", d: "A real human answers within 60 seconds, any hour, any day of the year." },
  { icon: "return", t: "365-Day Returns", d: "Changed your mind? Return anything within a full year, zero friction." },
];

function Icon({ name, className = "" }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const icons = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    bag: <><path d="M6.5 8h11l1 12h-13l1-12Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    cart: <><path d="M5 5h2l1.4 9.2a2 2 0 0 0 2 1.8h6.8a2 2 0 0 0 2-1.6L20 9H8" /><path d="M10 20h.01M18 20h.01" /></>,
    chair: <><path d="M7 3h10v8H7z" /><path d="M7 11v9M17 11v9M7 15h10" /></>,
    check: <path d="m5 13 4 4L19 7" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    desk: <><path d="M4 9h16" /><path d="M5 9l2 11M19 9l-2 11M7 14h10" /><path d="M8 4h8l1 5H7l1-5Z" /></>,
    diamond: <path d="m12 3 8 9-8 9-8-9 8-9Z" />,
    headphones: <><path d="M4 13a8 8 0 0 1 16 0" /><path d="M4 13v4a2 2 0 0 0 2 2h2v-7H6a2 2 0 0 0-2 2ZM20 13v4a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2Z" /></>,
    keyboard: <><rect x="3" y="7" width="18" height="10" rx="2" /><path d="M7 11h.01M11 11h.01M15 11h.01M19 11h.01M8 14h8" /></>,
    lamp: <><path d="M9 3h6l2 8H7l2-8Z" /><path d="M12 11v7M8 21h8" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    monitor: <><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M8 21h8M12 16v5" /></>,
    return: <path d="M9 10 5 14l4 4M5 14h10a4 4 0 0 0 0-8h-3" />,
    shield: <path d="M12 3 5 6v5c0 5 3.5 8.5 7 10 3.5-1.5 7-5 7-10V6l-7-3Z" />,
    star: <path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.4-4.2 6-.9L12 3Z" />,
    zap: <path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z" />,
  };

  return <svg {...common}>{icons[name] || icons.diamond}</svg>;
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Counter({ target, suffix = "", prefix = "" }) {
  const [n, setN] = useState(0);
  const [ref, inView] = useInView(0.5);

  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = target / 80;
    const timer = setInterval(() => {
      v += step;
      if (v >= target) {
        setN(target);
        clearInterval(timer);
      } else {
        setN(Math.floor(v));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{prefix}{n}{suffix}</span>;
}

function TiltCard({ children, className = "", style }) {
  const ref = useRef(null);
  const onMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
  }, []);
  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0) translateY(0)";
  }, []);

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className} style={{ ...style, transition: "transform 180ms ease", willChange: "transform" }}>
      {children}
    </div>
  );
}

const SectionHeader = ({ eyebrow, title, children, align = "center" }) => (
  <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
    <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-blue-600">{eyebrow}</p>
    <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">{title}</h2>
    {children && <p className="mt-5 text-base leading-8 text-gray-500 sm:text-lg">{children}</p>}
  </div>
);

const Rating = ({ small = false }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Icon key={i} name="star" className={`${small ? "h-3 w-3" : "h-4 w-4"} fill-amber-400 text-amber-400`} />
    ))}
  </div>
);

export default function Page() {
  const [scrollY, setScrollY] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [filter, setFilter] = useState("All");
  const [addedId, setAddedId] = useState(null);
  const [activePlan, setActivePlan] = useState(1);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [heroRef, heroIn] = useInView(0.05);
  const [productsRef, productsIn] = useInView(0.08);
  const [featuresRef, featuresIn] = useInView(0.08);
  const [testimonialsRef, testiIn] = useInView(0.08);
  const [pricingRef, pricingIn] = useInView(0.08);
  const [statsRef, statsIn] = useInView(0.2);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const addToCart = (p) => {
    setCart((c) => {
      const ex = c.find((x) => x.id === p.id);
      return ex ? c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }];
    });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const cats = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.cat)))];
  const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-gray-900">
      <div className={`fixed inset-0 z-[900] ${cartOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-gray-900/20 transition-opacity duration-300 ${cartOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setCartOpen(false)} />
        <aside className={`cart-slide ${cartOpen ? "open" : ""} absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-gray-200 bg-white shadow-2xl`}>
          <div className="flex items-center justify-between border-b border-gray-200 p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600">Checkout</p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight">Your Cart</h2>
            </div>
            <button onClick={() => setCartOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900" aria-label="Close cart"><Icon name="close" className="h-4 w-4" /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm"><Icon name="cart" className="h-7 w-7" /></div>
                <p className="font-medium text-gray-900">Your cart is empty</p>
                <p className="mt-2 text-sm text-gray-500">Add something polished to get started.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${item.hue}16`, color: item.hue }}><Icon name={item.icon} className="h-7 w-7" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-gray-900">{item.name}</p>
                      <p className="mt-1 text-xs text-gray-500">${item.price.toLocaleString()} x {item.qty}</p>
                    </div>
                    <button onClick={() => setCart((c) => c.filter((x) => x.id !== item.id))} className="rounded-full p-2 text-gray-400 transition hover:bg-gray-50 hover:text-gray-900" aria-label={`Remove ${item.name}`}><Icon name="close" className="h-4 w-4" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-gray-200 p-6">
              <div className="mb-5 flex justify-between text-sm">
                <span className="text-gray-500">Total</span>
                <span className="text-lg font-semibold text-gray-900">${cartTotal.toLocaleString()}</span>
              </div>
              <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Checkout <Icon name="arrow" className="h-4 w-4" /></button>
            </div>
          )}
        </aside>
      </div>

      <nav className={`fixed left-0 right-0 top-0 z-[800] border-b transition-all duration-300 ${navScrolled ? "border-gray-200 bg-white/90 shadow-sm backdrop-blur-xl" : "border-gray-200/70 bg-white/75 backdrop-blur-xl"}`}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-sm font-black text-white shadow-lg shadow-blue-600/20">O</span>
            <span className="text-sm font-bold uppercase tracking-[0.22em] text-gray-950">Obsidia</span>
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-gray-200 bg-white p-1 shadow-sm md:flex">
            {["Products", "Features", "Pricing", "Testimonials"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gray-600 transition hover:bg-gray-50 hover:text-gray-950">{l}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setCartOpen(true)} className="relative inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-gray-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700">
              <Icon name="cart" className="h-4 w-4 text-blue-600" /> Cart
              {cartCount > 0 && <span className={`absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ${addedId ? "pop" : ""}`}>{cartCount}</span>}
            </button>
            <a href="#products" className="hidden items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 md:inline-flex">Shop Now <Icon name="arrow" className="h-4 w-4" /></a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm md:hidden" aria-label="Toggle menu">
              <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-gray-200 bg-white/95 px-5 py-5 shadow-lg backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {["Products", "Features", "Pricing", "Testimonials"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-blue-700">{l}</a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="hero" ref={heroRef} className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_48%,#eff6ff_100%)] px-5 pt-32 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl" style={{ transform: `translateY(${scrollY * 0.03}px)` }} />
        <div className="pointer-events-none absolute bottom-12 left-0 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" style={{ transform: `translateY(${scrollY * -0.02}px)` }} />

        <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-12 py-12 lg:grid-cols-[1.04fr_0.96fr] lg:py-20">
          <div className="relative z-10">
            <div className={`fade d1 ${heroIn ? "in" : ""} mb-8 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700 shadow-sm`}>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Spring Collection 2026
            </div>
            <h1 className={`fade d2 ${heroIn ? "in" : ""} font-display max-w-4xl text-5xl font-semibold leading-[0.96] tracking-tight text-gray-950 sm:text-7xl lg:text-8xl`}>
              Where craft <span className="text-blue-600">meets intention</span> for professionals
            </h1>
            <p className={`fade d3 ${heroIn ? "in" : ""} mt-8 max-w-2xl text-lg leading-8 text-gray-600 sm:text-xl`}>
              Premium workspace objects engineered for peak performance. Curated for agencies, freelancers, and businesses who refuse to compromise.
            </p>
            <div className={`fade d4 ${heroIn ? "in" : ""} mt-10 flex flex-col gap-3 sm:flex-row`}>
              <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Explore Collection <Icon name="arrow" className="h-4 w-4" /></a>
              <a href="#features" className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700">See the story</a>
            </div>
          </div>

          <div className={`fade d3 ${heroIn ? "in" : ""} relative`}>
            <div className="rounded-[2rem] border border-gray-200 bg-white p-4 shadow-2xl shadow-gray-200/80">
              <div className="grid gap-4 sm:grid-cols-2">
                {PRODUCTS.slice(0, 4).map((p, i) => (
                  <div key={p.id} className={`rounded-3xl border border-gray-200 bg-gray-50 p-5 ${i === 0 ? "sm:col-span-2" : ""}`}>
                    <div className="mb-6 flex items-center justify-between">
                      <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500 shadow-sm">{p.tag}</span>
                      <span className="text-xs font-semibold text-gray-400">{p.cat}</span>
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm" style={{ color: p.hue }}><Icon name={p.icon} className="h-8 w-8" /></div>
                        <h3 className="font-semibold text-gray-950">{p.name}</h3>
                      </div>
                      <p className="text-2xl font-bold text-gray-950">${p.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={`fade d5 ${heroIn ? "in" : ""} mx-auto grid max-w-4xl -translate-y-6 grid-cols-1 overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-xl shadow-gray-200/70 sm:grid-cols-3`}>
          {[["12,400+", "Happy Clients"], ["98.7%", "Satisfaction"], ["50+", "Brands Stocked"]].map(([n, l]) => (
            <div key={l} className="border-b border-gray-200 p-6 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <div className="font-display text-3xl font-semibold tracking-tight text-gray-950">{n}</div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="overflow-hidden border-y border-gray-200 bg-white py-4">
        <div className="flex gap-10 whitespace-nowrap marquee">
          {[...Array(2)].map((_, d) => (
            ["Free Shipping $500+", "Lifetime Warranty", "365-Day Returns", "24/7 Concierge", "Sustainably Crafted", "Exclusive Drops", "Premium Globally"].map((t, i) => (
              <span key={`${d}-${i}`} className="inline-flex items-center gap-10 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                {t}
                <Icon name="diamond" className="h-3 w-3 text-amber-500" />
              </span>
            ))
          ))}
        </div>
      </div>

      <section id="products" ref={productsRef} className="bg-white px-5 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className={`fade ${productsIn ? "in" : ""} mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end`}>
            <SectionHeader eyebrow="Curated for You" title={<>Featured <span className="text-blue-600">Objects</span></>} align="left" />
            <div className="flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => setFilter(c)} className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition ${filter === c ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "border border-gray-200 bg-white text-gray-600 hover:border-blue-200 hover:text-blue-700"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <TiltCard key={p.id} className={`fade d${Math.min(i + 1, 6)} ${productsIn ? "in" : ""} group overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm transition hover:border-blue-100 hover:shadow-xl hover:shadow-gray-200/70`} style={{ "--hue": `${p.hue}55` }}>
                <div className="relative flex h-64 items-center justify-center bg-gray-50" onMouseEnter={() => setHoveredProduct(p.id)} onMouseLeave={() => setHoveredProduct(null)}>
                  <div className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] shadow-sm" style={{ color: p.hue }}>{p.tag}</div>
                  <div className="absolute right-5 top-5 rounded-full border border-gray-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">{p.cat}</div>
                  <div className="absolute h-36 w-36 rounded-full opacity-20 blur-2xl transition group-hover:opacity-30" style={{ background: p.hue }} />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-white shadow-sm transition duration-300 group-hover:scale-105" style={{ color: p.hue }}>
                    <Icon name={p.icon} className="h-12 w-12" />
                  </div>
                  <button onClick={() => addToCart(p)} className={`absolute bottom-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] shadow-lg transition ${hoveredProduct === p.id ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${addedId === p.id ? "bg-emerald-500 text-white" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                    {addedId === p.id ? <><Icon name="check" className="h-4 w-4" /> Added</> : <><Icon name="cart" className="h-4 w-4" /> Add to Cart</>}
                  </button>
                </div>
                <div className="border-t border-gray-200 p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-gray-950">{p.name}</h3>
                      <div className="mt-2 flex items-center gap-2">
                        <Rating small />
                        <span className="text-xs font-medium text-gray-400">(128)</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-950">${p.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-400 line-through">${Math.round(p.price * 1.2).toLocaleString()}</p>
                    </div>
                  </div>
                  <button onClick={() => addToCart(p)} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-800 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
                    {addedId === p.id ? <><Icon name="check" className="h-4 w-4" /> Added to cart</> : <><Icon name="cart" className="h-4 w-4" /> Add to cart</>}
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>

          <div className={`fade ${productsIn ? "in" : ""} mt-12 text-center`}>
            <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 shadow-sm transition hover:border-blue-200 hover:text-blue-700">View All 48 Products <Icon name="arrow" className="h-4 w-4" /></button>
          </div>
        </div>
      </section>

      <section ref={statsRef} className="border-y border-gray-200 bg-gray-50 px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {[["12", "K+", "Clients Served"], ["98", "%", "Satisfaction Rate"], ["365", "", "Day Returns"], ["4.9", "", "Average Rating"]].map(([n, s, l], i) => (
            <div key={l} className={`fade d${i + 1} ${statsIn ? "in" : ""} rounded-[2rem] border border-gray-200 bg-white p-6 text-center shadow-sm`}>
              <div className="font-display text-4xl font-semibold tracking-tight text-gray-950">
                <Counter target={parseFloat(n)} suffix={s} />
              </div>
              <div className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-gray-500">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" ref={featuresRef} className="bg-gray-50 px-5 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className={`fade ${featuresIn ? "in" : ""} mb-14`}>
            <SectionHeader eyebrow="Why Obsidia" title={<>Built for those who <span className="text-blue-600">demand more</span></>} />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <div key={feature.t} className={`fade d${i + 1} ${featuresIn ? "in" : ""} rounded-[2rem] border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/70`}>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon name={feature.icon} className="h-7 w-7" /></div>
                <h3 className="text-xl font-semibold tracking-tight text-gray-950">{feature.t}</h3>
                <p className="mt-4 text-sm leading-7 text-gray-500">{feature.d}</p>
              </div>
            ))}
          </div>

          <div className={`fade d5 ${featuresIn ? "in" : ""} mt-5 grid gap-5 lg:grid-cols-[1.6fr_0.8fr]`}>
            <div className="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-sm md:p-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Exclusive for Members</p>
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-gray-950">Early access to limited drops</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500">Join 12,000+ professionals who get first access to new collections, collaborations, and member-only pricing.</p>
                </div>
                <button className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Join for Free <Icon name="arrow" className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="rounded-[2rem] border border-gray-200 bg-white p-8 text-center shadow-sm">
              <div className="font-display text-6xl font-semibold tracking-tight text-blue-600">4.9</div>
              <div className="mt-3 justify-center"><Rating /></div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-gray-500">Based on 3,200+ reviews</p>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" ref={testimonialsRef} className="bg-white px-5 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className={`fade ${testiIn ? "in" : ""} mb-14`}>
            <SectionHeader eyebrow="What They Say" title={<>Trusted by <span className="text-blue-600">thousands</span></>} />
          </div>

          <div className={`fade d2 ${testiIn ? "in" : ""} rounded-[2rem] border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/70 md:p-8`}>
            {TESTIMONIALS.map((t, i) => (
              <button key={t.name} onClick={() => setActiveTestimonial(i)} className={`${i === activeTestimonial ? "block" : "hidden"} w-full rounded-[1.5rem] bg-gray-50 p-8 text-left transition md:p-12`}>
                <div className="mb-8 font-display text-6xl leading-none text-blue-600/20">"</div>
                <p className="font-display max-w-4xl text-2xl font-medium leading-relaxed tracking-tight text-gray-950 md:text-4xl">"{t.quote}"</p>
                <div className="mt-10 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm" style={{ background: t.c }}>{t.av}</div>
                  <div>
                    <div className="font-semibold text-gray-950">{t.name}</div>
                    <div className="mt-1 text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
              </button>
            ))}

            <div className="mt-6 flex items-center justify-center gap-3">
              {TESTIMONIALS.map((t, i) => (
                <button key={t.name} onClick={() => setActiveTestimonial(i)} className={`h-2.5 rounded-full transition-all ${i === activeTestimonial ? "w-9 bg-blue-600" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`} aria-label={`Show testimonial ${i + 1}`} />
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <button key={t.name} onClick={() => setActiveTestimonial(i)} className={`rounded-3xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${i === activeTestimonial ? "border-blue-200 ring-4 ring-blue-50" : "border-gray-200"}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: t.c }}>{t.av}</div>
                  <div className="text-sm font-semibold text-gray-950">{t.name}</div>
                </div>
                <div className="mt-4"><Rating small /></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" ref={pricingRef} className="bg-gray-50 px-5 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className={`fade ${pricingIn ? "in" : ""} mb-14`}>
            <SectionHeader eyebrow="Transparent Pricing" title={<>Simple, <span className="text-blue-600">honest</span> plans</>}>
              No hidden fees. No lock-in. Switch or cancel any time.
            </SectionHeader>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PLANS.map((plan, i) => (
              <div key={plan.name} onClick={() => setActivePlan(i)} className={`fade d${i + 1} ${pricingIn ? "in" : ""} relative cursor-pointer rounded-[2rem] border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/70 ${plan.highlight ? "border-blue-200 ring-4 ring-blue-50" : activePlan === i ? "border-blue-200" : "border-gray-200"}`}>
                {plan.highlight && <div className="absolute right-6 top-6 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Most Popular</div>}
                <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-blue-600">{plan.name}</p>
                <div className="flex items-end gap-1">
                  <span className="font-display text-5xl font-semibold tracking-tight text-gray-950">{plan.price}</span>
                  <span className="mb-2 text-sm font-medium text-gray-500">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-gray-500">{plan.sub}</p>
                <div className="my-8 h-px bg-gray-200" />
                <div className="space-y-4">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Icon name="check" className="h-3.5 w-3.5" /></span>
                      {f}
                    </div>
                  ))}
                </div>
                <button className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold transition ${plan.highlight ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700" : "border border-gray-200 bg-white text-gray-800 hover:border-blue-600 hover:bg-blue-600 hover:text-white"}`}>
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"} <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className={`fade ${pricingIn ? "in" : ""} mt-8 flex flex-col items-center justify-between gap-5 rounded-[2rem] border border-gray-200 bg-white p-6 text-center shadow-sm sm:flex-row sm:text-left`}>
            <div>
              <p className="font-semibold text-gray-950">Need a custom solution?</p>
              <p className="mt-1 text-sm text-gray-500">We work with brands of all sizes. Let us build something together.</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-800 transition hover:border-blue-600 hover:text-blue-700">Talk to Sales <Icon name="arrow" className="h-4 w-4" /></button>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-blue-100 bg-[linear-gradient(135deg,#eff6ff,#ffffff_55%,#f8fafc)] p-8 text-center shadow-xl shadow-blue-100/60 sm:p-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-blue-600">Stay in the Loop</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-gray-950">Get early access to <span className="text-blue-600">new drops</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">Join 8,000+ professionals. No spam, ever. Unsubscribe in one click.</p>
          {subscribed ? (
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-emerald-200 bg-white px-6 py-4 text-sm font-semibold text-emerald-700 shadow-sm">
              <Icon name="check" className="h-4 w-4" /> You are in. Check your inbox.
            </div>
          ) : (
            <div className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-gray-200 bg-white px-6 py-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-50" />
              <button onClick={() => { if (email) setSubscribed(true); }} className="rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Subscribe</button>
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-gray-50 px-5 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.24em] text-blue-600">Ready to Begin?</p>
          <h2 className="font-display text-5xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
            Elevate your space. <span className="text-blue-600">Elevate your work.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600">Join 12,000+ professionals who have transformed their workspaces. Free shipping on your first order.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#products" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-9 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Shop the Collection <Icon name="arrow" className="h-4 w-4" /></a>
            <button className="rounded-full border border-gray-200 bg-white px-9 py-4 text-sm font-bold text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700">Book a Consultation</button>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white px-5 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
            <div className="col-span-2">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-sm font-black text-white">O</span>
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-gray-950">Obsidia</span>
              </div>
              <p className="max-w-xs text-sm leading-7 text-gray-500">Premium workspace objects for discerning professionals. Designed to endure. Built to inspire.</p>
              <div className="mt-7 flex gap-3">
                {["X", "in", "ig"].map((s) => (
                  <a key={s} href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-xs font-bold text-gray-500 transition hover:border-blue-200 hover:text-blue-700">{s}</a>
                ))}
              </div>
            </div>
            {[
              ["Shop", ["New Arrivals", "Desks", "Seating", "Lighting", "Accessories", "Sale"]],
              ["Company", ["About Us", "Careers", "Press", "Sustainability"]],
              ["Support", ["Help Center", "Contact", "Shipping", "Returns", "Warranty"]],
            ].map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-gray-950">{title}</h4>
                <ul className="space-y-3">
                  {links.map((l) => <li key={l}><a href="#" className="text-sm text-gray-500 transition hover:text-blue-700">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
            <p className="text-xs text-gray-400">(c) 2026 Obsidia Commerce Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {["Privacy", "Terms", "Cookies"].map((l) => <a key={l} href="#" className="text-xs text-gray-400 transition hover:text-gray-700">{l}</a>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
