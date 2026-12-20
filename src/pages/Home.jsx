import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { categories, formatPrice, products } from "../data/products";
import { siteImages } from "../data/images";
import { brand, FREE_SHIPPING_FROM, RETURN_DAYS } from "../data/brand";
import ProductCard from "../components/ProductCard";
import Photo from "../components/Photo";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const label =
  "font-display text-base font-extrabold uppercase tracking-tight sm:text-2xl";
const viewAll =
  "-mr-2 inline-flex min-h-11 shrink-0 items-center px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500 underline decoration-violet underline-offset-4 transition hover:text-violet-soft";

const perks = [
  ["Free shipping", `Above ${formatPrice(FREE_SHIPPING_FROM)} — combine pieces to unlock it`],
  ["Cash on delivery", "Pay when it arrives"],
  ["Easy exchange", `${RETURN_DAYS} days, no stress`],
  ["Small runs", "Checked by hand"],
];

export default function Home() {
  const videoRef = useRef(null);
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const wordRef = useRef(null);

  // Phones sometimes ignore autoplay until the page is ready or touched, so ask for playback explicitly.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    v.muted = true;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    window.addEventListener("touchstart", tryPlay, { once: true, passive: true });
    return () => window.removeEventListener("touchstart", tryPlay);
  }, []);

  // 3D motion: cursor depth on the hero, plus perspective reveals on scroll. All of it is skipped for reduced motion.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          ok: "(prefers-reduced-motion: no-preference)",
          small: "(max-width: 639px)",
          mouse: "(hover: hover)",
        },
        (ctx) => {
        const { ok, small, mouse } = ctx.conditions;
        if (!ok) return undefined;
        const hero = heroRef.current;
        const word = wordRef.current;
        const video = videoRef.current;

        // Hero card tips back and shrinks as you scroll away from it.
        gsap.set(hero, { transformPerspective: 1200, transformOrigin: "50% 100%" });
        // The hero clips its children, which flattens 3D, so the wordmark carries its own perspective.
        gsap.set(word, { transformPerspective: 900 });
        gsap.to(hero, {
          rotationX: small ? 5 : 9,
          scale: small ? 0.96 : 0.93,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(word, {
          yPercent: small ? -10 : -18,
          z: small ? 60 : 120,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });

        // Manifesto photo swings up from a tilted plane.
        gsap.fromTo(
          ".manifesto-img",
          { rotationX: small ? 14 : 24, scale: small ? 0.92 : 0.88, transformPerspective: 1000, transformOrigin: "50% 100%" },
          {
            rotationX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".manifesto-img", start: "top 95%", end: "top 35%", scrub: true },
          },
        );

        // Product tiles, lookbook tiles and catalog rows each enter on their own 3D axis.
        gsap.set(".drop-card", { opacity: 0, y: small ? 40 : 70, rotationX: small ? -14 : -24, transformPerspective: 900, transformOrigin: "50% 100%" });
        ScrollTrigger.batch(".drop-card", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, rotationX: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }),
        });

        // Lookbook never sits still: tiles swing across a 3D fan and drift at opposite speeds as you scroll,
        // while each photo keeps a slow push-in/pull-out going on its own.
        gsap.utils.toArray(".lb-tile").forEach((tile, i) => {
          const dir = i % 2 ? -1 : 1;
          const swing = small ? 18 : 30;
          const drift = small ? 36 : 80;
          gsap
            .timeline({
              scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: 0.6 },
            })
            .fromTo(
              tile,
              { rotationY: dir * swing, y: dir * drift, transformPerspective: 1000 },
              { rotationY: -dir * swing, y: -dir * drift, ease: "none", duration: 1 },
              0,
            )
            .fromTo(tile, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.25 }, 0);

          gsap.fromTo(
            tile.querySelector("img"),
            { scale: 1.04 },
            { scale: 1.16, duration: 4 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 },
          );
        });

        gsap.set(".cat-row", { opacity: 0, rotationX: small ? -60 : -80, transformPerspective: 900, transformOrigin: "50% 0%" });
        ScrollTrigger.batch(".cat-row", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, rotationX: 0, duration: 0.8, ease: "back.out(1.4)", stagger: 0.09 }),
        });

        // Section heads, manifesto copy and perks rise in as one quiet reveal.
        gsap.set(".reveal-up", { opacity: 0, y: small ? 24 : 40 });
        ScrollTrigger.batch(".reveal-up", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
        });

        // Cursor depth on devices with a mouse; a slow idle sway on touch screens.
        if (mouse) {
          gsap.set(video, { scale: 1.1 });
          const opts = { duration: 0.7, ease: "power3.out" };
          const wy = gsap.quickTo(word, "rotationY", opts);
          const wx = gsap.quickTo(word, "rotationX", opts);
          const vx = gsap.quickTo(video, "x", opts);
          const vy = gsap.quickTo(video, "y", opts);
          const onMove = (e) => {
            const r = hero.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            wy(px * 26);
            wx(-py * 18);
            vx(-px * 30);
            vy(-py * 20);
          };
          const onLeave = () => {
            wy(0);
            wx(0);
            vx(0);
            vy(0);
          };
          hero.addEventListener("pointermove", onMove);
          hero.addEventListener("pointerleave", onLeave);
          return () => {
            hero.removeEventListener("pointermove", onMove);
            hero.removeEventListener("pointerleave", onLeave);
          };
        }
        gsap.to(word, { rotationY: small ? 7 : 10, rotationX: small ? -3 : -4, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        return undefined;
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const newDrops = products.filter((p) => p.collection === "new-drops").slice(0, 4);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* Hero */}
      <section className="page pt-3 sm:pt-5">
        <div ref={heroRef} className="relative isolate hero-frame flex flex-col justify-end gap-6 overflow-hidden bg-pure-black p-4 sm:p-8">
          <video
            ref={videoRef}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_20%]"
            src={siteImages.heroVideo}
            poster={siteImages.hero}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="auto"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-b from-pure-black/20 via-transparent to-pure-black/90"
            aria-hidden="true"
          />
          <h1
            ref={wordRef}
            data-text={brand.name}
            className="wordmark text-center text-[22vw] uppercase leading-none text-pure-white sm:text-[min(12vw,22svh)]"
          >
            {brand.name}
          </h1>
          <p className="mx-auto max-w-xl text-center text-sm leading-relaxed text-pure-white/85 sm:text-base">
            Streetwear accessories — caps, beanies, backpacks, jewelry and eyewear.
            Made in Alexandria, delivered across Egypt.
          </p>
          <div className="grid grid-cols-3 items-end gap-3">
            <p className="font-display text-[10px] font-extrabold uppercase text-pure-white sm:text-sm">
              Alexandria, Egypt
            </p>
            <Link
              to="/shop"
              className="justify-self-center whitespace-nowrap rounded-lg border border-pure-white/50 px-4 py-3 text-[11px] uppercase tracking-[0.1em] text-pure-white/90 backdrop-blur-sm transition hover:bg-pure-white hover:text-pure-black sm:px-12 sm:py-4 sm:text-xs"
            >
              Go to catalog
            </Link>
            <p className="justify-self-end font-display text-[10px] font-extrabold text-pure-white sm:text-sm">
              EST.{brand.est}
            </p>
          </div>
        </div>
      </section>

      {/* New collection */}
      <section className="page pt-10 sm:pt-16">
        <div className="reveal-up mb-5 flex items-end justify-between gap-4">
          <h2 className={label}>
            <span className="mr-3 text-violet-soft">01</span>New collection
          </h2>
          <Link to="/collections/new-drops" className={viewAll}>
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {newDrops.map((p) => (
            <div key={p.id} className="drop-card">
              <ProductCard product={p} bare />
            </div>
          ))}
        </div>
      </section>

      {/* Manifesto */}
      <section className="page py-14 sm:py-20">
        <p className="reveal-up text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          <span className="text-violet-soft">02</span> — Manifesto
        </p>
        <h2 className="reveal-up mx-auto mt-4 max-w-3xl text-center font-display text-xl font-bold uppercase leading-snug tracking-tight text-neutral-400 sm:text-3xl">
          <span className="text-pure-white">{brand.name}</span> is a streetwear accessories brand from Alexandria — the small details that finish the fit, made to last<span className="text-violet-soft">.</span>
        </h2>
        <div className="manifesto-img relative mt-8 aspect-[4/3] overflow-hidden bg-neutral-100 ring-1 ring-neutral-200 sm:mt-12 sm:aspect-[16/9]">
          <Photo
            src="/images/grillz.jpg"
            alt="Silver Grillz"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>
        <p className="mt-3 flex items-baseline justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
          <span>Silver Grillz</span>
          <span className="text-violet-soft">{brand.name} — Alexandria</span>
        </p>
      </section>

      {/* Lookbook */}
      <section className="page pt-8 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <div className="reveal-up mb-5 flex items-end justify-between gap-4">
            <h2 className={label}>
              <span className="mr-3 text-violet-soft">03</span>Lookbook
            </h2>
            <Link to="/collections" className={viewAll}>
              All collections
            </Link>
          </div>
          <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-4">
            {siteImages.lookbook.map((src, i) => (
              <Link
                key={src}
                to="/collections"
                className={`lb-tile group relative block aspect-[3/4] overflow-hidden bg-neutral-100 ring-1 ring-neutral-200 transition hover:ring-violet-soft/60 ${
                  i % 2 ? "mt-8 sm:mt-16" : ""
                }`}
                aria-label={`D4RK lookbook look ${i + 1} — view collections`}
              >
                <Photo
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-violet px-2 py-1 font-display text-[10px] font-extrabold text-pure-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="page pt-16 sm:pt-24">
        <h2 className={`${label} reveal-up mb-5`}>
          <span className="mr-3 text-violet-soft">04</span>Catalog
        </h2>
        <ul className="border-t border-neutral-200">
          {categories.map((c, i) => (
            <li key={c.slug} className="cat-row">
              <Link
                to={`/shop?category=${c.slug}`}
                className="group flex min-h-[72px] items-center gap-4 border-b border-neutral-200 py-4 font-display font-extrabold uppercase tracking-tight transition-all hover:pl-3 sm:min-h-[96px] sm:hover:pl-5"
              >
                <span className="text-xs text-violet-soft sm:text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(1.6rem,7vw,3.5rem)] leading-none transition group-hover:text-violet-soft">
                  {c.name}
                </span>
                <span className="font-ar hidden text-sm font-medium normal-case tracking-normal text-neutral-500 min-[420px]:inline">
                  {c.nameAr}
                </span>
                <ArrowUpRight
                  size={30}
                  className="ml-auto shrink-0 text-neutral-500 transition group-hover:text-violet-soft"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Perks */}
      <section className="page py-14 sm:py-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-neutral-200 pt-8 lg:grid-cols-4">
          {perks.map(([title, text], i) => (
            <div key={title} className="reveal-up">
              <dt className="font-display text-xs font-extrabold uppercase tracking-tight sm:text-sm">
                <span className="mr-2 text-violet-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {title}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-neutral-500">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
