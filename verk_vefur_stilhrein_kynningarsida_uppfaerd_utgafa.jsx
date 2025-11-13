import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Hammer,
  Wrench,
  Paintbrush,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Construction,
  Image as ImageIcon,
} from "lucide-react";

// ======= Brand =======
const brand = { primary: "#0A2540", light: "#eef2f6" };

function LogoMark({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M10 20 L40 80 L60 40 L80 80 L90 20"
        fill="none"
        stroke={brand.primary}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 800 500"
      className="h-full w-full"
      role="img"
      aria-label="Sýndarmynd af stílhreinni iðnaðar-vefhönnun"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f6f8fb" />
          <stop offset="100%" stopColor="#edf1f6" />
        </linearGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#dbe2ea" strokeWidth="1" />
        </pattern>
        <linearGradient id="bar" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#0A2540" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0A2540" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#bg)" />
      <rect width="800" height="500" fill="url(#grid)" opacity="0.45" />

      <g>
        <rect x="70" y="300" width="80" height="120" rx="8" fill="#cfd8e3" />
        <rect x="170" y="260" width="90" height="160" rx="8" fill="#bfc9d6" />
        <rect x="280" y="320" width="70" height="100" rx="8" fill="#cfd8e3" />
        <rect x="370" y="280" width="110" height="140" rx="8" fill="#bfc9d6" />
        <rect x="500" y="310" width="90" height="110" rx="8" fill="#cfd8e3" />
        <rect x="610" y="250" width="100" height="170" rx="8" fill="#bfc9d6" />
      </g>

      <path
        d="M90 120 L210 380 L320 220 L450 380 L540 220 L650 360"
        fill="none"
        stroke="#0A2540"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g>
        <rect x="120" y="90" width="210" height="16" rx="8" fill="url(#bar)" />
        <rect x="120" y="120" width="150" height="10" rx="5" fill="#a7b4c6" opacity="0.8" />
        <rect x="120" y="140" width="260" height="10" rx="5" fill="#a7b4c6" opacity="0.7" />
      </g>

      <g fill="#0A2540" opacity="0.7">
        <circle cx="730" cy="90" r="4" />
        <circle cx="710" cy="110" r="3" />
        <circle cx="690" cy="95" r="3" />
      </g>
    </svg>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
    >
      {children}
    </a>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      {eyebrow && (
        <div className="text-xs tracking-widest font-semibold text-slate-500 uppercase mb-2">
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-slate-600">{subtitle}</p>}
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
        style={{ background: brand.light }}
        aria-hidden
      >
        <Icon className="w-5 h-5" style={{ color: brand.primary }} />
      </div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600 mt-1">{desc}</p>
    </div>
  );
}

function PriceCard({ tier, price, items, highlight }) {
  return (
    <div
      className={`rounded-2xl border ${
        highlight ? "border-slate-900" : "border-slate-200"
      } bg-white p-6 shadow-sm relative`}
      aria-label={`Verðpakki: ${tier}`}
    >
      {highlight && (
        <span
          className="absolute -top-3 left-6 px-2 py-1 text-xs rounded-full text-white"
          style={{ background: brand.primary }}
        >
          Vinsælast
        </span>
      )}
      <h3 className="text-lg font-semibold text-slate-900">{tier}</h3>
      <div className="mt-2 flex items-baseline gap-1">
        <div className="text-3xl font-bold text-slate-900">{price}</div>
        <div className="text-sm text-slate-500">með VSK</div>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
            <Check className="w-4 h-4 mt-0.5" style={{ color: brand.primary }} /> {it}
          </li>
        ))}
      </ul>
      <a
        href="#hafdu-samband"
        className="mt-6 inline-flex items-center justify-center w-full rounded-xl px-4 py-2.5 text-sm font-medium text-white"
        style={{ background: brand.primary }}
      >
        Velja pakka <ArrowRight className="w-4 h-4 ml-2" />
      </a>
    </div>
  );
}

export default function VerkVefurSite() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  // SEO + favicon
  useEffect(() => {
    document.documentElement.lang = "is";
    document.title = "VerkVefur – Gerum verkin sýnileg á netinu";

    const metaDesc =
      document.querySelector('meta[name="description"]') ||
      (() => {
        const m = document.createElement("meta");
        m.setAttribute("name", "description");
        document.head.appendChild(m);
        return m;
      })();
    metaDesc.setAttribute(
      "content",
      "Sérsmíðaðar, hraðar og áreiðanlegar vefsíður fyrir íslensk iðnaðarfyrirtæki. Afhending á 5–7 dögum."
    );

    const svg = encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M10 20 L40 80 L60 40 L80 80 L90 20' fill='none' stroke='${brand.primary}' stroke-width='14' stroke-linecap='round' stroke-linejoin='round'/></svg>`
    );
    const href = `data:image/svg+xml,${svg}`;
    let link = document.querySelector("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "icon");
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }, []);

  // ---- Configure your Formspree endpoint ----
  const FORM_ENDPOINT = "https://formspree.io/f/yourFormID"; // << set your Formspree ID

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const fd = new FormData(formRef.current);
      if (!fd.get("_subject"))
        fd.set("_subject", "Ný fyrirspurn af verkvefur.is");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Villa við innsendingu");
      setSent(true);
      formRef.current?.reset();
    } catch (err) {
      setError("Tókst ekki að senda. Prófaðu aftur eða hringdu í +354 8205902.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 scroll-smooth">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3" aria-label="Heim">
            <LogoMark className="w-8 h-8" />
            <div className="leading-tight">
              <div className="font-semibold text-slate-900">VerkVefur</div>
              <div className="text-[11px] text-slate-500 hidden sm:block">
                Gerum verkin sýnileg á netinu
              </div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6" aria-label="Aðalvalmynd">
            <NavLink href="#eiginleikar">Eiginleikar</NavLink>
            <NavLink href="#verdl">Verð</NavLink>
            <NavLink href="#ferli">Ferli</NavLink>
            <a
              href="#hafdu-samband"
              className="inline-flex items-center rounded-xl px-3 py-1.5 text-sm font-medium text-white"
              style={{ background: brand.primary }}
            >
              Hafðu samband
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ background: brand.primary }}
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-5xl font-semibold text-slate-900"
              >
                Vefsíður sem vinna verkin
              </motion.h1>
              <p className="mt-4 text-slate-600 max-w-prose">
                Sérsmíðað fyrir íslensk iðnaðarfyrirtæki — hraðar, áreiðanlegar og
                auðveldar í notkun. Afhending á 5–7 dögum.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="#hafdu-samband"
                  className="inline-flex items-center rounded-xl px-4 py-2.5 text-sm font-medium text-white"
                  style={{ background: brand.primary }}
                >
                  Fá tilboð <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[16/10] rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="eiginleikar" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            eyebrow="Eiginleikar"
            title="Það sem skilar pöntunum, ekki bara heimsóknum"
            subtitle="Við einblínum á hraða, áreiðanleika og skýra kynningu á þjónustunni þinni."
          />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Feature
              icon={Hammer}
              title="Sérsniðin hönnun"
              desc="Nútímalegt útlit fyrir iðnaðinn – traust og stílhreint."
            />
            <Feature
              icon={Wrench}
              title="Auðvelt viðhald"
              desc="Við sjáum um uppfærslur og hýsingu ef þú vilt."
            />
            <Feature
              icon={Paintbrush}
              title="Sterkt brand"
              desc="Litapalletta, letur og myndastíll sem passar þér."
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="ferli" className="py-12 md:py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            eyebrow="Ferli"
            title="Svona klárum við verkið"
            subtitle="Skýrt, einfalt og gegnsætt."
          />
          <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm">
            {[
              {
                t: "Hugmynd & stíll",
                d: "Þú sendir hugmyndir og dæmi af síðum sem þú fílar — litir, letur, mood.",
              },
              {
                t: "Efni & textar",
                d: "Þú sendir texta um fyrirtækið, þjónustu og myndir (við getum líka hjálpað).",
              },
              {
                t: "Yfirlestur & útgáfa",
                d: "Við sýnum drög, þú sendir athugasemdir og breytingar — svo gefum við síðuna út.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="text-xs font-semibold tracking-wider text-slate-500">
                  Skref {i + 1}
                </div>
                <div className="mt-1 font-semibold text-slate-900">{s.t}</div>
                <div className="mt-1 text-slate-600">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="verdl" className="py-12 md:py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            eyebrow="Verð"
            title="Einfaldir pakkar"
            subtitle="Veldu þann pakka sem hentar – þú getur alltaf bætt við."
          />
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <PriceCard
              tier="Grunnur"
              price="69.900 kr"
              items={[
                "1 síða",
                "Myndir + Google Maps",
                "Mobile-friendly",
                "Afhending á 5 dögum",
              ]}
            />
            <PriceCard
              tier="Verkpakki"
              price="149.000 kr"
              highlight
              items={[
                "3–5 síður",
                "Tæknileg uppsetning",
                "Myndasafn",
                "‚Verk í vinnslu‘ síða",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Work/Projects */}
      

      {/* Contact */}
      <section id="hafdu-samband" className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle
            eyebrow="Hafðu samband"
            title="Fáðu ókeypis ráðgjöf"
            subtitle="Fylltu út – við svörum samdægurs."
          />
          <form ref={formRef} onSubmit={submit} className="mt-8 grid gap-4" noValidate>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="sr-only" htmlFor="name">Nafn</label>
              <input
                id="name"
                required
                name="name"
                placeholder="Nafn"
                autoComplete="name"
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-300 bg-white"
              />
              <label className="sr-only" htmlFor="email">Netfang</label>
              <input
                id="email"
                required
                name="email"
                type="email"
                placeholder="Netfang"
                autoComplete="email"
                className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-300 bg-white"
              />
            </div>
            <label className="sr-only" htmlFor="company">Fyrirtæki</label>
            <input
              id="company"
              name="company"
              placeholder="Fyrirtæki (valfrjálst)"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-300 bg-white"
            />
            <label className="sr-only" htmlFor="message">Skilaboð</label>
            <textarea
              id="message"
              required
              name="message"
              rows={4}
              placeholder="Segðu okkur frá verkefninu"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-300 bg-white"
            />
            <input type="hidden" name="_subject" value="Ný fyrirspurn af verkvefur.is" />
            <button
              disabled={loading}
              type="submit"
              className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-medium text-white w-full md:w-auto disabled:opacity-60"
              style={{ background: brand.primary }}
            >
              {loading ? "Sendi…" : "Senda fyrirspurn"} <ArrowRight className="w-4 h-4 ml-2" />
            </button>
            {sent && (
              <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-xl px-3 py-2">
                Tókst! Við höfum samband fljótlega.
              </div>
            )}
            {error && (
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {error}
              </div>
            )}
          </form>

          <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" style={{ color: brand.primary }} />
              <a href="mailto:gudni@verkvefur.is" className="hover:underline">gudni@verkvefur.is</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" style={{ color: brand.primary }} />
              <a href="tel:+3548205902" className="hover:underline">+354 8205902</a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" style={{ color: brand.primary }} /> Reykjavík, Ísland
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-3">
            <LogoMark className="w-7 h-7" />
            <div className="leading-tight">
              <div className="font-semibold text-slate-900">VerkVefur</div>
              <div className="text-[11px] text-slate-500">Gerum verkin sýnileg á netinu</div>
            </div>
          </div>
          <div className="text-sm text-slate-700 space-y-1">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" style={{ color: brand.primary }} />
              <a href="mailto:gudni@verkvefur.is" className="hover:underline">gudni@verkvefur.is</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" style={{ color: brand.primary }} />
              <a href="tel:+3548205902" className="hover:underline">+354 8205902</a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" style={{ color: brand.primary }} /> Reykjavík, Ísland
            </div>
          </div>
          <div className="text-sm text-slate-500 md:text-right">
            © {new Date().getFullYear()} VerkVefur – Allur réttur áskilinn.
          </div>
        </div>
      </footer>

      {/* Floating action for mobile */}
      <a
        href="#hafdu-samband"
        className="fixed bottom-6 right-6 md:hidden inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-white shadow-lg"
        style={{ background: brand.primary }}
        aria-label="Hafðu samband"
      >
        <Construction className="w-4 h-4" /> Spyrja um tilboð
      </a>
    </div>
  );
}
