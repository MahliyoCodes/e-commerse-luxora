import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  Heart,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Gem,
  Star,
  Instagram,
  Send,
  Facebook,
  Plus,
  Minus,
  X,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import watch1 from "@/assets/watch1.jpg";
import watch2 from "@/assets/watch2.jpg";
import glasses1 from "@/assets/glasses1.jpg";
import glasses2 from "@/assets/glasses2.jpg";
import wallet1 from "@/assets/wallet1.jpg";
import belt1 from "@/assets/belt1.jpg";
import necklace1 from "@/assets/necklace1.jpg";
import bracelet1 from "@/assets/bracelet1.jpg";
import showcase1 from "@/assets/showcase1.jpg";
import showcase2 from "@/assets/showcase2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LUXORA — Premium aksessuarlar 2026" },
      {
        name: "description",
        content:
          "Soatlar, ko'zoynaklar, charm va zargarlik buyumlari. Eksklyuziv premium kolleksiya — har bir detal alohida hikoya.",
      },
      { property: "og:title", content: "LUXORA — Premium aksessuarlar" },
      {
        property: "og:description",
        content: "Sizning uslubingiz — bizning san'atimiz. Premium aksessuarlar 2026.",
      },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Index,
});

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: "Yangi" | "Chegirma";
};

const PRODUCTS: Product[] = [
  { id: "p1", name: "Zarrin Chrono", category: "Soat", price: 1290, oldPrice: 1490, image: watch1, badge: "Chegirma" },
  { id: "p2", name: "Argent Classic", category: "Soat", price: 890, image: watch2, badge: "Yangi" },
  { id: "p3", name: "Aviator Noir", category: "Ko'zoynak", price: 320, image: glasses1 },
  { id: "p4", name: "Round Tortoise", category: "Ko'zoynak", price: 280, image: glasses2, badge: "Yangi" },
  { id: "p5", name: "Cuir Bifold", category: "Hamyon", price: 180, image: wallet1 },
  { id: "p6", name: "Goldline Belt", category: "Kamar", price: 220, image: belt1 },
  { id: "p7", name: "Aurum Pendant", category: "Marjon", price: 740, image: necklace1, badge: "Yangi" },
  { id: "p8", name: "Rosé Bracelet", category: "Bilakuzuk", price: 560, oldPrice: 690, image: bracelet1, badge: "Chegirma" },
];

const CATEGORIES = [
  { name: "Soatlar", image: watch1 },
  { name: "Ko'zoynaklar", image: glasses2 },
  { name: "Zargarlik", image: necklace1 },
  { name: "Charm", image: wallet1 },
];

const STATS = [
  { value: "25K+", label: "Mamnun mijozlar" },
  { value: "1200+", label: "Eksklyuziv mahsulotlar" },
  { value: "40+", label: "Mamlakatlar" },
  { value: "100%", label: "Original" },
];

const TESTIMONIALS = [
  { quote: "Soat juda zo'r keldi, sifati ajoyib. Yetkazib berish ham tez bo'ldi.", name: "Aziza R.", city: "Toshkent" },
  { quote: "Ko'zoynakni do'stlarimga ham tavsiya qildim. Original mahsulot.", name: "Bekzod M.", city: "Samarqand" },
  { quote: "Marjon shunchalik chiroyliki, har kuni taqib yuraman. Rahmat!", name: "Malika S.", city: "Buxoro" },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible } as const;
}

function Index() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [lang, setLang] = useState<"UZ" | "RU">("UZ");

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return p ? sum + p.price * qty : sum;
  }, 0);

  const addToCart = (id: string) =>
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const dec = (id: string) =>
    setCart((c) => {
      const next = { ...c };
      if (!next[id]) return c;
      next[id] -= 1;
      if (next[id] <= 0) delete next[id];
      return next;
    });
  const toggleFav = (id: string) => setFavs((f) => ({ ...f, [id]: !f[id] }));

  return (
    <div className="min-h-screen overflow-x-clip text-foreground">
      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        lang={lang}
        setLang={setLang}
      />
      <Hero />
      <Stats />
      <Categories />
      <Shop
        addToCart={addToCart}
        favs={favs}
        toggleFav={toggleFav}
      />
      <Atelier />
      <Testimonials />
      <Newsletter />
      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        total={cartTotal}
        inc={addToCart}
        dec={dec}
      />
    </div>
  );
}

/* ----------------------------- Header ----------------------------- */

function Header({
  cartCount,
  onCartClick,
  lang,
  setLang,
}: {
  cartCount: number;
  onCartClick: () => void;
  lang: "UZ" | "RU";
  setLang: (l: "UZ" | "RU") => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#" className="font-display text-2xl tracking-[0.35em] text-gradient-gold">
          LUXORA
        </a>

        <ul className="hidden items-center gap-10 text-sm font-medium text-muted-foreground md:flex">
          {["Bosh sahifa", "Kolleksiya", "Biz haqimizda", "Aloqa"].map((item, i) => (
            <li key={item}>
              <a
                href={i === 1 ? "#shop" : i === 2 ? "#atelier" : i === 3 ? "#contact" : "#"}
                className="relative transition-colors hover:text-foreground"
              >
                {item}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden items-center rounded-full border border-gold-soft p-1 text-xs font-semibold sm:flex">
            {(["UZ", "RU"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 transition-colors ${
                  lang === l ? "bg-gradient-gold text-primary-foreground" : "text-muted-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <IconBtn aria-label="Qidiruv"><Search className="size-4" /></IconBtn>
          <IconBtn aria-label="Sevimli"><Heart className="size-4" /></IconBtn>
          <button
            onClick={onCartClick}
            aria-label="Savat"
            className="relative grid size-10 place-items-center rounded-full border border-gold-soft text-foreground transition-all hover:bg-gradient-gold hover:text-primary-foreground"
          >
            <ShoppingBag className="size-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-gradient-gold text-[10px] font-bold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}

function IconBtn({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="grid size-10 place-items-center rounded-full border border-gold-soft text-foreground transition-all hover:bg-gradient-gold hover:text-primary-foreground"
    >
      {children}
    </button>
  );
}

/* ------------------------------ Hero ------------------------------ */

function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <img
        src={hero}
        alt="LUXORA premium aksessuarlar — soat, ko'zoynak va charm"
        width={1920}
        height={1280}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-32 md:px-10">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-soft bg-background/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gradient-gold backdrop-blur-md">
            <Sparkles className="size-3.5" />
            Premium aksessuarlar 2026
          </span>

          <h1 className="mt-8 font-display text-5xl leading-[1.05] tracking-tight md:text-7xl lg:text-[88px]">
            Sizning uslubingiz
            <br />
            <em className="text-gradient-gold not-italic md:italic">bizning san'atimiz</em>
          </h1>

          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
            Soatlar, ko'zoynaklar, charm va zargarlik buyumlari. Har bir detal —
            alohida hikoya. Tanlangan ustalardan, sizning kuningiz uchun.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="gold-shine relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-gold px-7 py-4 text-sm font-semibold text-primary-foreground shadow-gold-glow transition-transform hover:scale-[1.02]"
            >
              Kolleksiyani ko'rish
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#atelier"
              className="inline-flex items-center gap-3 rounded-full border border-gold-soft px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-card"
            >
              Yangiliklar
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 font-display text-[200px] leading-none text-gradient-gold opacity-10 lg:block">
          01
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Stats ----------------------------- */

function Stats() {
  return (
    <section className="border-y border-border bg-card/40 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-6 py-14 md:grid-cols-4 md:px-10">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-4xl text-gradient-gold md:text-5xl">{s.value}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------- Categories --------------------------- */

function Categories() {
  return (
    <section className="relative py-28">
      <SectionHeader index="02" title="Kategoriyalar" subtitle="O'z uslubingizni toping" />
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 px-6 md:grid-cols-4 md:gap-6 md:px-10">
        {CATEGORIES.map((c, i) => (
          <a
            key={c.name}
            href="#shop"
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-card animate-fade-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="font-display text-2xl text-foreground">{c.name}</div>
              <div className="mt-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gradient-gold">
                Kolleksiya <ArrowRight className="size-3" />
              </div>
            </div>
            <span className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent transition-all group-hover:ring-gold/40" />
          </a>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Shop ------------------------------ */

function Shop({
  addToCart,
  favs,
  toggleFav,
}: {
  addToCart: (id: string) => void;
  favs: Record<string, boolean>;
  toggleFav: (id: string) => void;
}) {
  const [filter, setFilter] = useState<string>("Hammasi");
  const filters = ["Hammasi", "Soat", "Ko'zoynak", "Hamyon", "Marjon", "Bilakuzuk", "Kamar"];
  const items = filter === "Hammasi" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section id="shop" className="relative py-28">
      <SectionHeader index="03" title="Mashhur mahsulotlar" subtitle="Eng ko'p tanlangan aksessuarlar" />

      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-center gap-2 px-6 md:px-10">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
              filter === f
                ? "border-transparent bg-gradient-gold text-primary-foreground shadow-gold-glow"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
        {items.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            onAdd={() => addToCart(p.id)}
            faved={!!favs[p.id]}
            onFav={() => toggleFav(p.id)}
            delay={i * 60}
          />
        ))}
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onAdd,
  faved,
  onFav,
  delay,
}: {
  product: Product;
  onAdd: () => void;
  faved: boolean;
  onFav: () => void;
  delay: number;
}) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
        />
        {product.badge && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
              product.badge === "Chegirma"
                ? "bg-destructive text-destructive-foreground"
                : "bg-gradient-gold text-primary-foreground"
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          onClick={onFav}
          aria-label="Sevimliga qo'shish"
          className={`absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-gold-soft backdrop-blur-md transition-colors ${
            faved ? "bg-gradient-gold text-primary-foreground" : "bg-background/40 text-foreground"
          }`}
        >
          <Heart className={`size-4 ${faved ? "fill-current" : ""}`} />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={onAdd}
            className="gold-shine relative w-full overflow-hidden rounded-full bg-gradient-gold py-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground"
          >
            Savatga qo'shish
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {product.category}
        </div>
        <h3 className="font-display text-xl text-foreground">{product.name}</h3>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-lg font-semibold text-gradient-gold">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------------------------- Atelier ----------------------------- */

function Atelier() {
  const features = [
    { icon: ShieldCheck, label: "Original kafolat" },
    { icon: Truck, label: "Tez yetkazish" },
    { icon: Gem, label: "Premium sifat" },
    { icon: Sparkles, label: "Eksklyuziv dizayn" },
  ];

  return (
    <section id="atelier" className="relative py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center md:gap-20 md:px-10">
        <div className="relative grid grid-cols-2 gap-4">
          <img
            src={showcase1}
            alt="Premium soatlar kolleksiyasi"
            loading="lazy"
            className="aspect-[3/4] w-full rounded-2xl object-cover shadow-card animate-float"
          />
          <img
            src={showcase2}
            alt="Zargarlik kolleksiyasi"
            loading="lazy"
            className="mt-12 aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
            style={{ animationDelay: "0.5s" }}
          />
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-gold opacity-20 blur-3xl" />
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-gradient-gold">03 — Atelier</div>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
            Mukammallik — <em className="text-gradient-gold not-italic md:italic">bu detallarda</em>
          </h2>
          <p className="mt-6 text-muted-foreground md:text-lg">
            Har bir aksessuar — qo'l mehnati va asl materiallardan tayyorlangan.
            Biz nafaqat mahsulot, balki uslub va o'ziga ishonchni taqdim etamiz.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3">
            {features.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-4 backdrop-blur-md transition-colors hover:border-gold-soft"
              >
                <span className="grid size-10 place-items-center rounded-full bg-gradient-gold text-primary-foreground">
                  <f.icon className="size-4" />
                </span>
                <span className="text-sm font-medium">{f.label}</span>
              </div>
            ))}
          </div>

          <a
            href="#shop"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-gold-soft px-7 py-4 text-sm font-semibold transition-colors hover:bg-gradient-gold hover:text-primary-foreground"
          >
            Bizning hikoya
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------- Testimonials -------------------------- */

function Testimonials() {
  return (
    <section className="relative py-28">
      <SectionHeader index="04" title="Mijozlar fikri" subtitle="Sizning ishonchingiz — bizning g'ururimiz" />
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-3 md:px-10">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className="relative flex flex-col gap-6 rounded-2xl border border-border bg-card p-8 backdrop-blur-md transition-all hover:border-gold-soft hover:shadow-gold-glow animate-fade-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex gap-1 text-gradient-gold">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="size-4 fill-current" style={{ color: "oklch(0.82 0.14 80)" }} />
              ))}
            </div>
            <blockquote className="font-display text-xl italic leading-snug text-foreground/90">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-full bg-gradient-gold font-semibold text-primary-foreground">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.city}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* --------------------------- Newsletter --------------------------- */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-gold-soft bg-card/60 p-10 backdrop-blur-md md:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 size-64 rounded-full bg-gradient-gold opacity-10 blur-3xl" />

          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gradient-gold">
            <Sparkles className="size-3.5" /> Newsletter
          </span>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">
            Yangiliklardan birinchi bo'lib <em className="text-gradient-gold not-italic md:italic">xabardor bo'ling</em>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Eksklyuziv takliflar, yangi kolleksiyalar va shaxsiy chegirmalar.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSent(true);
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sizning@email.com"
              className="flex-1 rounded-full border border-border bg-background/60 px-5 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold-soft"
            />
            <button
              type="submit"
              className="gold-shine relative overflow-hidden rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold-glow"
            >
              {sent ? "Rahmat ✓" : "Obuna bo'lish"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Footer ----------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border bg-card/40 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4 md:px-10">
        <div>
          <div className="font-display text-2xl tracking-[0.35em] text-gradient-gold">LUXORA</div>
          <p className="mt-4 text-sm text-muted-foreground">
            Premium aksessuarlar — har bir detal alohida hikoya.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Send, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid size-10 place-items-center rounded-full border border-gold-soft transition-colors hover:bg-gradient-gold hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          { title: "Kompaniya", items: ["Biz haqimizda", "Atelier", "Karyera", "Press"] },
          { title: "Yordam", items: ["Yetkazib berish", "Qaytarish", "Kafolat", "FAQ"] },
          { title: "Aloqa", items: ["Toshkent, O'zbekiston", "+998 90 000 00 00", "hello@luxora.uz", "Du–Yak: 10:00–22:00"] },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-xs uppercase tracking-[0.3em] text-gradient-gold">{col.title}</div>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {col.items.map((i) => (
                <li key={i} className="transition-colors hover:text-foreground">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="hairline" />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground md:flex-row md:px-10">
        <div>© 2026 LUXORA. Barcha huquqlar himoyalangan.</div>
        <div>Sevgi bilan tayyorlangan — Toshkent</div>
      </div>
    </footer>
  );
}

/* ----------------------------- Helpers ---------------------------- */

function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`mx-auto max-w-7xl px-6 md:px-10 ${visible ? "animate-fade-up" : "opacity-0"}`}
    >
      <div className="flex items-baseline gap-6">
        <div className="font-display text-6xl text-gradient-gold opacity-60 md:text-8xl">{index}</div>
        <div className="hairline flex-1" />
      </div>
      <h2 className="mt-6 font-display text-4xl leading-tight md:text-6xl">{title}</h2>
      <p className="mt-3 max-w-xl text-muted-foreground md:text-lg">{subtitle}</p>
    </div>
  );
}

/* ---------------------------- Cart Drawer ------------------------- */

function CartDrawer({
  open,
  onClose,
  cart,
  total,
  inc,
  dec,
}: {
  open: boolean;
  onClose: () => void;
  cart: Record<string, number>;
  total: number;
  inc: (id: string) => void;
  dec: (id: string) => void;
}) {
  const entries = Object.entries(cart)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id)!, qty }))
    .filter((e) => e.product);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-background/70 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-card transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="font-display text-2xl text-gradient-gold">Sizning savatingiz</div>
          <button
            onClick={onClose}
            aria-label="Yopish"
            className="grid size-9 place-items-center rounded-full border border-gold-soft transition-colors hover:bg-gradient-gold hover:text-primary-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
              <ShoppingBag className="size-10 opacity-50" />
              <p className="mt-4 text-sm">Savatingiz hozircha bo'sh</p>
            </div>
          ) : (
            <ul className="space-y-5">
              {entries.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="size-20 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {product.category}
                    </div>
                    <div className="font-display text-lg">{product.name}</div>
                    <div className="mt-1 text-sm text-gradient-gold">${product.price}</div>
                    <div className="mt-auto flex items-center gap-2">
                      <button
                        onClick={() => dec(product.id)}
                        className="grid size-7 place-items-center rounded-full border border-border hover:border-gold-soft"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-6 text-center text-sm">{qty}</span>
                      <button
                        onClick={() => inc(product.id)}
                        className="grid size-7 place-items-center rounded-full border border-border hover:border-gold-soft"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border px-6 py-6">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted-foreground">Jami</span>
            <span className="font-display text-2xl text-gradient-gold">${total}</span>
          </div>
          <button
            disabled={entries.length === 0}
            className="gold-shine relative mt-4 w-full overflow-hidden rounded-full bg-gradient-gold py-4 text-sm font-semibold text-primary-foreground shadow-gold-glow disabled:opacity-50"
          >
            Buyurtma berish
          </button>
        </div>
      </aside>
    </>
  );
}
