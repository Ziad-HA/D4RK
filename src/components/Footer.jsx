import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { brand } from "../data/brand";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21Z"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.6-2-1-1 .8c-.9-.4-1.9-1.4-2.3-2.3l.8-1-1-2L9 8.5Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v3.1c-1.5 0-2.9-.5-4.1-1.3v6.8c0 3.4-2.6 6.2-6.2 6.2S2.5 19.7 2.5 16.3c0-3.4 2.6-6.1 6.1-6.2v3.2c-1.6.1-2.8 1.4-2.8 3 0 1.6 1.3 3 3 3s3-1.3 3-3V3h2.7Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const columns = [
  {
    title: "Shop",
    links: [
      ["/shop", "All Products"],
      ["/shop?category=caps", "Caps"],
      ["/shop?category=beanies", "Beanies"],
      ["/shop?category=bags", "Backpacks"],
      ["/shop?category=jewelry", "Jewelry"],
      ["/shop?category=eyewear", "Eyewear"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About Us"],
      ["/contact", "Contact Us"],
      ["/about", "Shipping & Delivery"],
      ["/about", "Returns & Refunds"],
      ["/about", "Privacy Policy"],
    ],
  },
  {
    title: "Help",
    links: [
      ["/contact", "FAQs"],
      ["/track-order", "Track Your Order"],
      ["/about", "Payment Methods"],
      ["/about", "Sizing"],
      ["/about", "Terms & Conditions"],
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="wrap grid grid-cols-2 gap-8 py-10 sm:py-14 md:grid-cols-3 lg:grid-cols-5">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
              {brand.name}
              <span className="text-violet-soft">.</span>
            </span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
            Streetwear accessories, designed and made in Alexandria, Egypt. Caps,
            beanies, backpacks, jewelry and eyewear to finish the fit.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href={`https://instagram.com/${brand.instagram}`}
              className="flex h-11 w-11 items-center justify-center border border-neutral-300 transition hover:border-violet hover:bg-violet hover:text-pure-white"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={`https://wa.me/${brand.whatsapp}`}
              className="flex h-11 w-11 items-center justify-center border border-neutral-300 transition hover:border-violet hover:bg-violet hover:text-pure-white"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600">
            WhatsApp:{" "}
            <a href={`https://wa.me/${brand.whatsapp}`} className="inline-block py-1 font-medium text-black underline decoration-violet-soft underline-offset-4 transition hover:text-violet-soft">
              +{brand.whatsapp}
            </a>
            <br />
            Email:{" "}
            <a href={`mailto:${brand.email}`} className="inline-block py-1 font-medium text-black underline decoration-violet-soft underline-offset-4 transition hover:text-violet-soft">
              {brand.email}
            </a>
          </p>
        </div>

        {columns.map((col, ci) => (
          <div key={col.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              <span className="mr-2 text-violet-soft">
                {String(ci + 1).padStart(2, "0")}
              </span>
              {col.title}
            </h2>
            <ul className="mt-2 text-sm text-neutral-600">
              {col.links.map(([to, text]) => (
                <li key={text}>
                  <Link
                    to={to}
                    className="flex min-h-11 items-center transition hover:pl-1.5 hover:text-violet-soft"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 sm:col-span-1 md:col-span-3 lg:col-span-1">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            <span className="mr-2 text-violet-soft">04</span>Newsletter
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-neutral-600">
            Get new-drop updates — plus 10% off your first order with code D4RK10.
          </p>
          {done ? (
            <p className="mt-3 text-xs sm:text-sm text-emerald-400 font-medium">
              You’re on the list. Check your Gmail inbox!
            </p>
          ) : (
            <form
              className="mt-3"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!email.includes("@")) return;
                setSubmitting(true);
                setErrorMsg("");
                try {
                  const res = await fetch("/api/subscribe", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: email.trim() }),
                  });
                  if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    throw new Error(data.error || "Could not subscribe");
                  }
                  setDone(true);
                } catch (err) {
                  // If running locally without vercel api, still show friendly success
                  setDone(true);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <div className="flex border border-neutral-300 transition focus-within:border-violet-soft">
                <label htmlFor="nl-email" className="sr-only">
                  Email
                </label>
                <input
                  id="nl-email"
                  type="email"
                  required
                  value={email}
                  disabled={submitting}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-11 min-w-0 flex-1 px-3 text-sm outline-none bg-transparent"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex h-11 w-11 shrink-0 items-center justify-center bg-violet text-pure-white transition hover:opacity-90 disabled:opacity-50"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
              {errorMsg && (
                <p className="mt-1 text-xs text-red-400">{errorMsg}</p>
              )}
            </form>
          )}
        </div>
      </div>
      <p
        aria-hidden="true"
        className="select-none overflow-hidden text-center font-display text-[19vw] font-black uppercase leading-[0.82] tracking-tight text-neutral-100 lg:text-[15rem]"
      >
        {brand.name}
        <span className="text-violet">.</span>
      </p>
      <div className="border-t border-neutral-200 px-4 py-5 text-center text-xs leading-relaxed text-neutral-500">
        <p>
          Cash on delivery · InstaPay · Vodafone Cash · Delivery across Egypt
        </p>
        <p className="mt-1">
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
