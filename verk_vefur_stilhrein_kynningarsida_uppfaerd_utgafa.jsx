<!doctype html>
<html lang="is" class="scroll-smooth">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>VerkVefur – Gerum verkin sýnileg á netinu</title>
  <meta name="description" content="Sérsmíðaðar, hraðar og áreiðanlegar vefsíður fyrir íslensk iðnaðarfyrirtæki. Afhending á 5–7 dögum." />
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10 20 L40 80 L60 40 L80 80 L90 20' fill='none' stroke='%230A2540' stroke-width='14' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E" />
  <style>
    :root { --brand:#0A2540; --brand-light:#eef2f6; }
    #loader {
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      z-index: 1000;
      transition: opacity 0.6s ease;
    }
    #loader.hide { opacity: 0; pointer-events: none; }
  </style>
</head>
<body class="min-h-screen bg-slate-50">

  <!-- Loader -->
  <div id="loader">
    <div class="flex flex-col items-center">
      <svg viewBox="0 0 100 100" class="w-10 h-10 animate-spin text-slate-900" fill="none" stroke="currentColor" stroke-width="8">
        <circle cx="50" cy="50" r="40" stroke-opacity="0.2" />
        <path d="M90 50A40 40 0 0 1 50 90" stroke="var(--brand)" />
      </svg>
      <p class="mt-3 text-slate-600 text-sm">Hleð inn...</p>
    </div>
  </div>

  <!-- Header -->
  <header class="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="#" class="flex items-center gap-3" aria-label="Heim">
        <svg viewBox="0 0 100 100" class="w-8 h-8" aria-hidden>
          <path d="M10 20 L40 80 L60 40 L80 80 L90 20"
                fill="none" stroke="var(--brand)" stroke-width="10"
                stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div class="leading-tight">
          <div class="font-semibold text-slate-900">VerkVefur</div>
          <div class="text-[11px] text-slate-500 hidden sm:block">
            Gerum verkin sýnileg á netinu
          </div>
        </div>
      </a>
      <nav class="hidden md:flex items-center gap-6" aria-label="Aðalvalmynd">
        <a href="#eiginleikar" class="text-sm text-slate-600 hover:text-slate-900 transition-colors">Eiginleikar</a>
        <a href="#verdl" class="text-sm text-slate-600 hover:text-slate-900 transition-colors">Verð</a>
        <a href="#ferli" class="text-sm text-slate-600 hover:text-slate-900 transition-colors">Ferli</a>
        <a href="#hafdu-samband"
           class="inline-flex items-center rounded-xl px-3 py-1.5 text-sm font-medium text-white"
           style="background:var(--brand)">
          Hafðu samband
        </a>
      </nav>
    </div>
  </header>

  <!-- Hero -->
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20"
           style="background:var(--brand)"></div>
    </div>
    <div class="max-w-6xl mx-auto px-4 py-16 md:py-20">
      <div class="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 class="text-4xl md:text-5xl font-semibold text-slate-900">
            Vefsíður sem vinna verkin
          </h1>
          <p class="mt-4 text-slate-600 max-w-prose">
            Sérsmíðað fyrir íslensk iðnaðarfyrirtæki — hraðar, áreiðanlegar og
            auðveldar í notkun. Afhending á 5–7 dögum.
          </p>
          <div class="mt-6">
            <a href="#hafdu-samband"
               class="inline-flex items-center rounded-xl px-4 py-2.5 text-sm font-medium text-white"
               style="background:var(--brand)">
              Fá tilboð
              <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
            </a>
          </div>
        </div>
        <div class="relative">
          <div class="aspect-[16/10] rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <!-- Simple illustration -->
            <svg viewBox="0 0 800 500" class="h-full w-full" role="img"
                 aria-label="Sýndarmynd af vefsíðu fyrir iðnað">
              <defs>
                <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stop-color="#f6f8fb" />
                  <stop offset="100%" stop-color="#edf1f6" />
                </linearGradient>
              </defs>
              <rect width="800" height="500" fill="url(#bg)" />
              <rect x="80" y="90" width="520" height="260" rx="18" fill="#ffffff"
                    stroke="#cfd8e3" stroke-width="3" />
              <rect x="110" y="130" width="180" height="18" rx="9" fill="#0A2540" opacity="0.85" />
              <rect x="110" y="170" width="140" height="10" rx="5" fill="#c3ccd9" />
              <rect x="110" y="190" width="220" height="10" rx="5" fill="#c3ccd9" />
              <rect x="110" y="230" width="90" height="70" rx="10" fill="#eef2f6" />
              <rect x="220" y="230" width="90" height="70" rx="10" fill="#eef2f6" />
              <rect x="330" y="230" width="90" height="70" rx="10" fill="#eef2f6" />
              <rect x="450" y="230" width="120" height="70" rx="10" fill="#0A2540" opacity="0.85" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section id="eiginleikar" class="py-12 md:py-16">
    <div class="max-w-6xl mx-auto px-4">
      <div class="max-w-2xl mx-auto text-center">
        <div class="text-xs tracking-widest font-semibold text-slate-500 uppercase mb-2">
          Eiginleikar
        </div>
        <h2 class="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
          Það sem skilar pöntunum, ekki bara heimsóknum
        </h2>
        <p class="mt-3 text-slate-600">
          Við einblínum á hraða, áreiðanleika og skýra kynningu á þjónustunni þinni.
        </p>
      </div>
      <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div class="w-10 h-10 rounded-full flex items-center justify-center mb-3"
               style="background:var(--brand-light)">
            <i data-lucide="hammer" class="w-5 h-5" style="color:var(--brand)"></i>
          </div>
          <h3 class="font-semibold text-slate-900">Sérsniðin hönnun</h3>
          <p class="text-sm text-slate-600 mt-1">
            Nútímalegt útlit fyrir iðnaðinn – traust og stílhreint.
          </p>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div class="w-10 h-10 rounded-full flex items-center justify-center mb-3"
               style="background:var(--brand-light)">
            <i data-lucide="wrench" class="w-5 h-5" style="color:var(--brand)"></i>
          </div>
          <h3 class="font-semibold text-slate-900">Auðvelt viðhald</h3>
          <p class="text-sm text-slate-600 mt-1">
            Við sjáum um uppfærslur og hýsingu ef þú vilt.
          </p>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div class="w-10 h-10 rounded-full flex items-center justify-center mb-3"
               style="background:var(--brand-light)">
            <i data-lucide="paintbrush" class="w-5 h-5" style="color:var(--brand)"></i>
          </div>
          <h3 class="font-semibold text-slate-900">Sterkt brand</h3>
          <p class="text-sm text-slate-600 mt-1">
            Litapalletta, letur og myndastíll sem passar þér.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Process -->
  <section id="ferli" class="py-12 md:py-16 bg-white border-y border-slate-200">
    <div class="max-w-6xl mx-auto px-4">
      <div class="max-w-2xl mx-auto text-center">
        <div class="text-xs tracking-widest font-semibold text-slate-500 uppercase mb-2">
          Ferli
        </div>
        <h2 class="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
          Svona klárum við verkið
        </h2>
        <p class="mt-3 text-slate-600">Skýrt, einfalt og gegnsætt.</p>
      </div>
      <div class="mt-8 grid md:grid-cols-3 gap-4 text-sm">
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="text-xs font-semibold tracking-wider text-slate-500">
            Skref 1
          </div>
          <div class="mt-1 font-semibold text-slate-900">Hugmynd & stíll</div>
          <div class="mt-1 text-slate-600">
            Þú sendir hugmyndir og dæmi af síðum sem þú fílar — litir, letur, mood.
          </div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="text-xs font-semibold tracking-wider text-slate-500">
            Skref 2
          </div>
          <div class="mt-1 font-semibold text-slate-900">Efni & textar</div>
          <div class="mt-1 text-slate-600">
            Þú sendir texta um fyrirtækið, þjónustu og myndir (við getum líka hjálpað).
          </div>
        </div>
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="text-xs font-semibold tracking-wider text-slate-500">
            Skref 3
          </div>
          <div class="mt-1 font-semibold text-slate-900">Yfirlestur & útgáfa</div>
          <div class="mt-1 text-slate-600">
            Við sýnum drög, þú sendir athugasemdir og breytingar — svo gefum við síðuna út.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section id="verdl" class="py-12 md:py-16 bg-white border-y border-slate-200">
    <div class="max-w-6xl mx-auto px-4">
      <div class="max-w-2xl mx-auto text-center">
        <div class="text-xs tracking-widest font-semibold text-slate-500 uppercase mb-2">
          Verð
        </div>
        <h2 class="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
          Einfaldir pakkar
        </h2>
        <p class="mt-3 text-slate-600">
          Veldu þann pakka sem hentar – þú getur alltaf bætt við.
        </p>
      </div>
      <div class="mt-8 grid md:grid-cols-2 gap-4">
        <!-- Grunnur -->
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" aria-label="Verðpakki: Grunnur">
          <h3 class="text-lg font-semibold text-slate-900">Grunnur</h3>
          <div class="mt-2 flex items-baseline gap-1">
            <div class="text-3xl font-bold text-slate-900">69.900 kr</div>
            <div class="text-sm text-slate-500">með VSK</div>
          </div>
          <ul class="mt-4 space-y-2 text-sm text-slate-700">
            <li>1 síða</li>
            <li>Myndir + Google Maps</li>
            <li>Mobile-friendly</li>
            <li>Afhending á 5 dögum</li>
          </ul>
        </div>

        <!-- Verkpakki -->
        <div class="rounded-2xl border border-slate-900 bg-white p-6 shadow-sm relative" aria-label="Verðpakki: Verkpakki">
          <span class="absolute -top-3 left-6 px-2 py-1 text-xs rounded-full text-white"
                style="background:var(--brand)">Vinsælast</span>
          <h3 class="text-lg font-semibold text-slate-900">Verkpakki</h3>
          <div class="mt-2 flex items-baseline gap-1">
            <div class="text-3xl font-bold text-slate-900">149.000 kr</div>
            <div class="text-sm text-slate-500">með VSK</div>
          </div>
          <ul class="mt-4 space-y-2 text-sm text-slate-700">
            <li>3–5 síður</li>
            <li>Tæknileg uppsetning</li>
            <li>Myndasafn</li>
            <li>„Verk í vinnslu“ síða</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section id="hafdu-samband" class="py-12 md:py-16">
    <div class="max-w-3xl mx-auto px-4">
      <div class="max-w-2xl mx-auto text-center">
        <div class="text-xs tracking-widest font-semibold text-slate-500 uppercase mb-2">
          Hafðu samband
        </div>
        <h2 class="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
          Fáðu ókeypis ráðgjöf
        </h2>
        <p class="mt-3 text-slate-600">
          Fylltu út – við svörum samdægurs.
        </p>
      </div>

      <form id="contact-form" class="mt-8 grid gap-4" novalidate>
        <div class="grid md:grid-cols-2 gap-4">
          <input
            id="name"
            name="name"
            required
            placeholder="Nafn"
            autocomplete="name"
            class="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none
                   focus:ring-2 focus:ring-slate-300 bg-white"
          />
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Netfang"
            autocomplete="email"
            class="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none
                   focus:ring-2 focus:ring-slate-300 bg-white"
          />
        </div>
        <input
          id="company"
          name="company"
          placeholder="Fyrirtæki (valfrjálst)"
          class="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none
                 focus:ring-2 focus:ring-slate-300 bg-white"
        />
        <textarea
          id="message"
          name="message"
          rows="4"
          required
          placeholder="Segðu okkur frá verkefninu"
          class="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none
                 focus:ring-2 focus:ring-slate-300 bg-white"
        ></textarea>

        <button
          id="submitBtn"
          type="submit"
          class="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm
                 font-medium text-white w-full md:w-auto disabled:opacity-60"
          style="background:var(--brand)"
        >
          Senda fyrirspurn
          <i data-lucide="arrow-right" class="w-4 h-4 ml-2"></i>
        </button>

        <div id="successBox"
             class="hidden text-sm text-green-700 bg-green-50 border border-green-200
                    rounded-xl px-3 py-2">
          Tókst! Við höfum samband fljótlega.
        </div>
        <div id="errorBox"
             class="hidden text-sm text-red-700 bg-red-50 border border-red-200
                    rounded-xl px-3 py-2">
        </div>
      </form>

      <div class="mt-8 grid md:grid-cols-3 gap-4 text-sm text-slate-700">
        <div class="flex items-center gap-2">
          <i data-lucide="mail" class="w-4 h-4" style="color:var(--brand)"></i>
          <a href="mailto:gudni@verkvefur.is" class="hover:underline">gudni@verkvefur.is</a>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="phone" class="w-4 h-4" style="color:var(--brand)"></i>
          <a href="tel:+3548205902" class="hover:underline">+354 8205902</a>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="map-pin" class="w-4 h-4" style="color:var(--brand)"></i>
          Reykjavík, Ísland
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-10 border-t border-slate-200 bg-white">
    <div class="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-center">
      <div class="flex items-center gap-3">
        <svg viewBox="0 0 100 100" class="w-7 h-7" aria-hidden>
          <path d="M10 20 L40 80 L60 40 L80 80 L90 20"
                fill="none" stroke="var(--brand)" stroke-width="10"
                stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div class="leading-tight">
          <div class="font-semibold text-slate-900">VerkVefur</div>
          <div class="text-[11px] text-slate-500">
            Gerum verkin sýnileg á netinu
          </div>
        </div>
      </div>
      <div class="text-sm text-slate-700 space-y-1">
        <div class="flex items-center gap-2">
          <i data-lucide="mail" class="w-4 h-4" style="color:var(--brand)"></i>
          <a href="mailto:gudni@verkvefur.is" class="hover:underline">gudni@verkvefur.is</a>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="phone" class="w-4 h-4" style="color:var(--brand)"></i>
          <a href="tel:+3548205902" class="hover:underline">+354 8205902</a>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="map-pin" class="w-4 h-4" style="color:var(--brand)"></i>
          Reykjavík, Ísland
        </div>
      </div>
      <div class="text-sm text-slate-500 md:text-right">
        © <span id="year"></span> VerkVefur – Allur réttur áskilinn.
      </div>
    </div>
  </footer>

  <!-- Scroll-to-top button -->
  <button id="scrollTop"
          class="hidden fixed bottom-6 right-6 p-3 rounded-full shadow-lg bg-slate-900 text-white"
          aria-label="Efst á síðu">
    <i data-lucide="arrow-up" class="w-4 h-4"></i>
  </button>

  <script>
    // Loader & year
    window.addEventListener("load", () => {
      document.getElementById("year").textContent = new Date().getFullYear();
      setTimeout(() => document.getElementById("loader").classList.add("hide"), 400);
      if (window.lucide) window.lucide.createIcons();
    });

    // Scroll to top
    const scrollBtn = document.getElementById("scrollTop");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) scrollBtn.classList.remove("hidden");
      else scrollBtn.classList.add("hidden");
    });
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Formspree
    const FORM_ENDPOINT = "https://formspree.io/f/xovyvrjn";
    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("submitBtn");
    const successBox = document.getElementById("successBox");
    const errorBox = document.getElementById("errorBox");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      successBox.classList.add("hidden");
      errorBox.classList.add("hidden");
      submitBtn.disabled = true;
      submitBtn.innerText = "Sendi...";
      try {
        const fd = new FormData(form);
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: fd,
          headers: { "Accept": "application/json" }
        });
        if (!res.ok) throw new Error("Villa");
        form.reset();
        successBox.classList.remove("hidden");
      } catch (err) {
        errorBox.textContent =
          "Tókst ekki að senda. Prófaðu aftur eða hringdu í +354 8205902.";
        errorBox.classList.remove("hidden");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = "Senda fyrirspurn";
        if (window.lucide) window.lucide.createIcons();
      }
    });
  </script>

</body>
</html>
