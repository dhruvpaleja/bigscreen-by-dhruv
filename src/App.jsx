import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useScroll, useTransform, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];
const BASE = import.meta.env.BASE_URL;
const BS = "https://bigscreenvr.com";
const REPO = "https://github.com/dhruvpaleja/bigscreen-by-dhruv";
const JOB = "https://docs.google.com/forms/d/e/1FAIpQLSe14dOLjWr-S0xUlMa1hbV2qBKVR2ebu3ILJusNxWI2u4S0tQ/viewform";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const HERO_WORDS = ["127 grams.", "Beyond 1.", "a 2023 photo."];

/* read from store.bigscreenvr.com, its product page and bigscreenvr.com on 7 Dec 2026 */
const TODAY = {
  title: "Bigscreen Beyond",
  desc: "The world's smallest VR headset. Micro-OLED displays with 2560 x 2560 pixels per eye, custom pancake optics, SteamVR tracking – all in an unbelievably small form factor weighing just 127 grams. And for ultimate comfort, each headset is custom-built for each customer using a 3D Face Scan.",
  img: `${BASE}store-og-2023.webp`,
  grams: 127,
};
/* the fix uses only Bigscreen's own current words: bigscreenvr.com's <title> and the Beyond 2 product page's description and image */
const FIXED = {
  title: "Bigscreen Beyond 2 | The world's smallest VR headset",
  desc: "The world's smallest VR headset: ultra-light form factor weighing just 107 grams with an unbelievable 116° field of view and eyetracking.",
  img: `${BASE}beyond2-og.webp`,
  grams: 107,
};
const CLIPS = [
  { src: `${BS}/landing/assets/123-asset.mp4`, label: "107 grams" },
  { src: `${BS}/landing/assets/087-asset.webm`, label: "Made yours" },
  { src: `${BS}/landing/assets/124-asset.mp4`, label: "Clarity" },
  { src: `${BS}/landing/assets/100-asset.webm`, label: "Face scan" },
  { src: `${BS}/landing/assets/125-asset.mp4`, label: "Per-eye IPD" },
];
const STORE_TICKER = ["Bigscreen Beyond 2", "Order now, ships in 1-7 business days", "Shipping to 50+ countries worldwide", "Beyond 2 now ships same day"];

function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    let lenis, id = 0, alive = true;
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const href = a?.getAttribute("href");
      if (!a || !href || href === "#" || !lenis) return;
      const el = document.querySelector(href);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -90 }); }
    };
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      lenis = new Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    });
    document.addEventListener("click", onClick);
    return () => { alive = false; cancelAnimationFrame(id); lenis?.destroy(); document.removeEventListener("click", onClick); };
  }, []);
}

function Reveal({ children, delay = 0, className = "", y = 22, as = "div", ...rest }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease }} {...rest}>
      {children}
    </M>
  );
}

function RotatingWord({ word }) {
  return (
    <span className="relative inline-block h-[1.06em] overflow-hidden align-top text-violet">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="inline-flex" initial="hidden" animate="show" exit="exit">
          {word.split("").map((ch, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ hidden: { y: "100%", opacity: 0, filter: "blur(6px)" }, show: { y: 0, opacity: 1, filter: "blur(0px)" }, exit: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.5, delay: k * 0.024, ease }}>{ch}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Grams({ value, className = "" }) {
  const ref = useRef(null);
  const prev = useRef(value);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (reduced()) { el.textContent = value; prev.current = value; return; }
    const c = animate(prev.current, value, { duration: 0.9, ease, onUpdate: (v) => { el.textContent = Math.round(v); } });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <span ref={ref} className={`tnum ${className}`}>{value}</span>;
}

const B = "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition duration-300 active:scale-[.97]";
const VIO = "bg-violet text-white hover:bg-volt hover:-translate-y-0.5";
const INK = "bg-ink text-white hover:bg-slate hover:-translate-y-0.5";
const LINE = "border border-ink/15 text-ink hover:border-ink/40 hover:-translate-y-0.5";
const LINE_D = "border border-white/20 text-white hover:bg-white/10 hover:-translate-y-0.5";

function ConceptStrip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-7 items-center justify-center bg-violet px-3 text-center text-[12px] leading-none text-white" style={{ fontFamily: "system-ui, sans-serif" }}>
      <span>Concept by <a href="https://dhruvpaleja.vercel.app" className="underline underline-offset-2">Dhruv Paleja</a> &middot; not Bigscreen&rsquo;s official site</span>
    </div>
  );
}

function Nav() {
  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="fixed inset-x-0 top-7 z-50 px-3 pt-3 sm:px-6">
      <div className="cut-sm mx-auto flex h-14 max-w-[1240px] items-center gap-6 bg-ink px-4 text-white sm:px-6">
        <a href="#top" aria-label="Back to top" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center bg-violet font-mono text-[12px]">DP</span>
          <span className="hidden text-[15px] font-bold tracking-[-0.02em] sm:inline">store card, fixed</span>
        </a>
        <nav className="mx-auto hidden items-center gap-7 font-mono text-[12px] uppercase tracking-[0.06em] text-white/75 md:flex">
          {[["#card", "The card"], ["#paste", "Paste it"], ["#fix", "The fix"], ["#me", "Me"]].map(([h, t]) => (
            <a key={h} href={h} className="transition hover:text-white">{t}</a>
          ))}
        </nav>
        <a href="https://store.bigscreenvr.com/" className="ml-auto border border-white/25 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] transition hover:bg-white hover:text-ink md:ml-0">The store</a>
      </div>
    </motion.header>
  );
}

/* ---------- a Discord-style embed, the way the store link unfurls in Bigscreen's own community ---------- */
function DiscordEmbed({ data, compact = false }) {
  return (
    <div className="flex gap-3 text-left">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet font-mono text-[11px] text-white">vr</span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-white/90" style={{ fontFamily: "system-ui, sans-serif" }}><b className="font-semibold">a_new_owner</b> <span className="text-[11px] text-white/40">Today at 9:41 PM</span></p>
        <p className="text-[14px] text-[#00a8fc]" style={{ fontFamily: "system-ui, sans-serif" }}>https://store.bigscreenvr.com/</p>
        <div className="mt-1.5 max-w-[440px] rounded-[4px] border-l-4 border-violet bg-[#2b2d31] p-3" style={{ fontFamily: "system-ui, sans-serif" }}>
          <p className="text-[12px] text-white/60">store.bigscreenvr.com</p>
          <p className="mt-1 text-[15px] font-semibold text-[#00a8fc]">{data.title}</p>
          <p className={`mt-1 text-[13px] leading-snug text-white/80 ${compact ? "line-clamp-3" : ""}`}>
            {data.grams === 127 ? (<>{data.desc.split("127 grams")[0]}<mark className="rounded-[2px] bg-[#e5484d]/30 px-0.5 text-white">127 grams</mark>{data.desc.split("127 grams")[1]}</>) : data.desc}
          </p>
          <img src={data.img} alt={data.grams === 127 ? "The store's current share image, a Beyond 1 photo" : "The Beyond 2 product image"} className="mt-3 aspect-[16/9] w-full rounded-[4px] object-cover" />
        </div>
      </div>
    </div>
  );
}

function HeroCard() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setOn((v) => !v), 4200);
    return () => clearInterval(t);
  }, []);
  const d = on ? FIXED : TODAY;
  return (
    <div className="relative">
      <div className="cut relative overflow-hidden bg-[#313338] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-white/50">
          <span># beyond-owners</span>
          <span className="flex items-center gap-2"><span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-[#23a55a]" : "bg-[#e5484d]"}`} />{on ? "after the fix" : "live today"}</span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={on ? "f" : "t"} initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(6px)" }} transition={{ duration: 0.5, ease }}>
            <DiscordEmbed data={d} compact />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute -bottom-5 -left-3 flex items-baseline gap-1 bg-violet px-4 py-2 text-white shadow-[0_14px_40px_-12px_rgba(77,30,247,.7)] sm:-left-6">
        <Grams value={d.grams} className="text-[34px] font-bold leading-none tracking-[-0.05em]" />
        <span className="font-mono text-[12px] uppercase">grams on the card</span>
      </div>
    </div>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, -60]);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="top" ref={ref} className="relative overflow-hidden px-5 pb-20 pt-[150px] sm:px-8 sm:pt-[170px]">
      <motion.img style={{ y: yImg, rotate: -8 }} src={`${BS}/images/home/model-chooser/chooser-shell-clear.webp`} alt="" aria-hidden="true"
        className="pointer-events-none absolute -left-[30%] top-[330px] w-[760px] max-w-none opacity-[.22] sm:-left-[12%] sm:top-[360px] sm:w-[1100px] sm:opacity-[.14]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ y: yCopy }}>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="font-mono text-[12px] uppercase tracking-[0.08em] text-steel">Store link check &middot; 7 Dec 2026</motion.p>
          <h1 className="mt-5 font-bold leading-[0.98] tracking-[-0.05em]" style={{ fontSize: "clamp(44px, 7.2vw, 108px)" }}>
            {["Your", "store", "still", "shares"].map((w, k) => (
              <motion.span key={k} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.1 + k * 0.07, ease }}>{w}</motion.span>
            ))}
            <br />
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}><RotatingWord word={HERO_WORDS[i]} /></motion.span>
          </h1>
          <Reveal delay={0.55} className="mt-7 max-w-[560px] text-[18px] leading-relaxed text-ink/75">
            <p>Beyond 2 weighs 107 grams. But paste store.bigscreenvr.com into Discord, Reddit, X or iMessage and the card still describes Beyond 1: 127 grams, with a share photo from February 2023. The product page is right. The store&rsquo;s front door isn&rsquo;t.</p>
          </Reveal>
          <Reveal delay={0.65} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#paste" className={`${B} cut-sm h-14 px-7 text-[16px] ${VIO}`}>Paste it yourself</a>
            <a href="#fix" className={`${B} cut-sm h-14 px-7 text-[16px] ${LINE}`}>The five-minute fix</a>
          </Reveal>
        </motion.div>
        <Reveal delay={0.35} y={30}><HeroCard /></Reveal>
      </div>
    </section>
  );
}

function StoreTicker() {
  const row = [...STORE_TICKER, ...STORE_TICKER, ...STORE_TICKER, ...STORE_TICKER];
  return (
    <div className="overflow-hidden bg-violet py-2.5 text-white" aria-hidden="true">
      <div className="flex w-max gap-10 font-mono text-[12px] uppercase tracking-[0.08em] [animation:ticker_40s_linear_infinite]">
        {row.map((t, k) => <span key={k} className="flex items-center gap-10">{t}<span className="opacity-60">&bull;</span></span>)}
      </div>
    </div>
  );
}

function Clip({ c }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "200px" });
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (inView && !reduced()) v.play().catch(() => {}); else v.pause();
  }, [inView]);
  return (
    <figure className="cut relative h-[280px] w-[220px] shrink-0 overflow-hidden bg-ink sm:h-[340px] sm:w-[280px]">
      <video ref={ref} src={c.src} muted loop playsInline preload="metadata" className="h-full w-full object-cover" />
      <figcaption className="absolute bottom-3 left-3 bg-paper px-2 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink">{c.label}</figcaption>
    </figure>
  );
}

function Marquee() {
  const row = [...CLIPS, ...CLIPS];
  return (
    <section aria-label="Bigscreen Beyond 2 clips from bigscreenvr.com" className="overflow-hidden py-16 sm:py-24">
      <Reveal className="mx-auto mb-9 max-w-[1240px] px-5 sm:px-8">
        <p className="max-w-[640px] text-[18px] leading-relaxed text-ink/75">This is what bigscreenvr.com sells today: 107 grams, a face-scanned cushion, per-eye IPD. Everything here comes straight from your homepage. The store&rsquo;s share card is the one place still telling the 2023 story.</p>
      </Reveal>
      <div className="flex w-max gap-4 [animation:ticker_52s_linear_infinite] hover:[animation-play-state:paused]">
        {row.map((c, k) => <Clip key={k} c={c} />)}
      </div>
    </section>
  );
}

/* ---------- side by side: three heads, one product ---------- */
const ROWS = [
  { k: "Page", a: "store.bigscreenvr.com/", b: "/products/bigscreen-beyond-2", c: "bigscreenvr.com" },
  { k: "<title>", a: "Bigscreen Beyond", b: "Bigscreen Beyond 2", c: "Bigscreen Beyond 2 | The world's smallest VR headset", bad: "a" },
  { k: "Weight in the description", a: "127 grams", b: "107 grams", c: "107 grams (in the page copy)", bad: "a" },
  { k: "og:image", a: "maxresdefault.webp, file version Feb 2023", b: "Clear_with_Strap.webp (Beyond 2)", c: "card-home.jpg", bad: "a" },
  { k: "Japanese storefront (/ja-jp, lang=\"ja\")", a: "Same English Beyond 1 text", b: "n/a", c: "Has its own /ja/ pages", bad: "a" },
];

function Gap() {
  return (
    <section id="card" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <h2 className="max-w-[900px] font-bold leading-[1] tracking-[-0.05em]" style={{ fontSize: "clamp(34px, 5vw, 72px)" }}>Three heads, one headset. One still lives in 2023.</h2>
          <p className="mt-6 max-w-[640px] text-[18px] leading-relaxed text-ink/70">The &lt;head&gt; is what every link preview, search snippet and AI answer reads first. I pulled all three with curl on 7 Dec 2026. Only the store homepage still describes the first Beyond.</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 space-y-3 md:hidden">
          {ROWS.slice(1).map((r) => (
            <div key={r.k} className="cut-sm bg-white p-4 ring-1 ring-ink/10">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-steel">{r.k}</p>
              <p className="mt-2 text-[16px] font-bold text-[#c8323a]"><span className="mr-2 font-mono text-[10px] font-normal uppercase tracking-[0.06em] text-steel">Store</span>{r.a}</p>
              <p className="mt-1 text-[15px]"><span className="mr-2 font-mono text-[10px] uppercase tracking-[0.06em] text-steel">Product</span>{r.b}</p>
              <p className="mt-1 text-[15px]"><span className="mr-2 font-mono text-[10px] uppercase tracking-[0.06em] text-steel">Main site</span>{r.c}</p>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="cut mt-12 hidden overflow-x-auto bg-white ring-1 ring-ink/10 md:block">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <thead className="font-mono text-[11px] uppercase tracking-[0.06em] text-steel">
              <tr className="border-b border-ink/10"><th className="p-4 font-normal"> </th><th className="p-4 font-normal">Store homepage</th><th className="p-4 font-normal">Beyond 2 product page</th><th className="p-4 font-normal">bigscreenvr.com</th></tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.k} className="border-b border-ink/10 last:border-0 align-top">
                  <th className="w-[210px] p-4 font-mono text-[12px] font-normal uppercase tracking-[0.04em] text-steel">{r.k}</th>
                  <td className={`p-4 ${r.bad === "a" ? "font-bold text-[#c8323a]" : ""}`}>{r.a}</td>
                  <td className="p-4">{r.b}</td>
                  <td className="p-4">{r.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal delay={0.15} className="mt-8 grid gap-4 md:grid-cols-2">
          <figure className="cut bg-ink p-4 text-white">
            <img src={TODAY.img} alt="The store's current og:image" className="aspect-[16/9] w-full object-cover" />
            <figcaption className="mt-3 font-mono text-[12px] uppercase tracking-[0.05em] text-white/60">Shared today: store og:image, ?v=1676272906 (13 Feb 2023)</figcaption>
          </figure>
          <figure className="cut bg-ink p-4 text-white">
            <img src={FIXED.img} alt="The Beyond 2 product image" className="aspect-[16/9] w-full bg-white object-contain" />
            <figcaption className="mt-3 font-mono text-[12px] uppercase tracking-[0.05em] text-white/60">Already on your product page: Beyond 2</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- the wow: paste the link into an app, flip today / fixed ---------- */
const APPS = [["discord", "Discord"], ["x", "X"], ["imessage", "iMessage"]];

function XCard({ d }) {
  return (
    <div className="mx-auto max-w-[480px] rounded-[16px] bg-black p-4 text-left text-white" style={{ fontFamily: "system-ui, sans-serif" }}>
      <p className="text-[15px]"><b>VR enjoyer</b> <span className="text-white/50">@owner · 2m</span></p>
      <p className="mt-1 text-[15px]">finally ordering one</p>
      <div className="relative mt-3 overflow-hidden rounded-[16px] border border-white/15">
        <img src={d.img} alt="" className="aspect-[1.91/1] w-full bg-white object-cover" />
        <span className="absolute bottom-2 left-2 rounded-[4px] bg-black/75 px-1.5 py-0.5 text-[13px]">{d.title}</span>
      </div>
      <p className="mt-1 text-[13px] text-white/50">From store.bigscreenvr.com</p>
    </div>
  );
}

function IMessageCard({ d }) {
  return (
    <div className="ml-auto max-w-[330px] overflow-hidden rounded-[18px] bg-[#e9e9eb] text-left" style={{ fontFamily: "system-ui, sans-serif" }}>
      <img src={d.img} alt="" className="aspect-[1.91/1] w-full bg-white object-cover" />
      <div className="px-3.5 py-2.5">
        <p className="text-[14px] font-semibold leading-snug text-black">{d.title}</p>
        <p className="text-[13px] text-black/50">store.bigscreenvr.com</p>
      </div>
    </div>
  );
}

function Paste() {
  const [app, setApp] = useState("discord");
  const [fixed, setFixed] = useState(false);
  const d = fixed ? FIXED : TODAY;
  const dark = app !== "imessage";
  return (
    <section id="paste" className="bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <h2 className="font-bold leading-[1] tracking-[-0.05em]" style={{ fontSize: "clamp(34px, 5vw, 72px)" }}>Paste the store link. Watch it lose 20 grams.</h2>
          <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-white/70">Pick where an owner shares it, then flip to the fixed head. Same page, same products. Only the title, description and share image change.</p>
          <div className="mt-9 space-y-5">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/45">Pasted into</p>
              <div role="tablist" aria-label="App" className="flex flex-wrap gap-2">
                {APPS.map(([k, t]) => (
                  <button key={k} role="tab" aria-selected={app === k} onClick={() => setApp(k)}
                    className={`cut-sm h-11 px-5 text-[15px] font-bold transition ${app === k ? "bg-white text-ink" : "bg-white/10 text-white hover:bg-white/20"}`}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/45">Store &lt;head&gt;</p>
              <button onClick={() => setFixed((v) => !v)} aria-pressed={fixed}
                className="cut-sm relative flex h-14 w-full max-w-[360px] items-center bg-white/10 p-1 text-[15px] font-bold">
                <motion.span layout transition={{ duration: 0.45, ease }} className={`absolute inset-y-1 w-[calc(50%-4px)] bg-violet ${fixed ? "right-1" : "left-1"}`} />
                <span className="relative z-10 flex-1 text-center">Today</span>
                <span className="relative z-10 flex-1 text-center">Fixed</span>
              </button>
            </div>
            <div className="flex items-baseline gap-2 pt-2">
              <Grams value={d.grams} className="font-bold leading-none tracking-[-0.05em] text-violet" />
              <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-white/60">grams, as the card says it</span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className={`cut relative min-h-[460px] overflow-hidden p-5 transition-colors duration-500 sm:p-8 ${app === "discord" ? "bg-[#313338]" : app === "x" ? "bg-[#16181c]" : "bg-white"}`}>
            <p className={`mb-5 font-mono text-[11px] uppercase tracking-[0.08em] ${dark ? "text-white/40" : "text-ink/40"}`}>Approximation of how each app draws og tags</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={app + fixed} initial={{ opacity: 0, y: 14, scale: 0.98, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.45, ease }}>
                {app === "discord" && <DiscordEmbed data={d} />}
                {app === "x" && <XCard d={d} />}
                {app === "imessage" && (
                  <div className="space-y-2">
                    <p className="ml-auto w-fit rounded-[18px] bg-[#0b84fe] px-3.5 py-2 text-[15px] text-white" style={{ fontFamily: "system-ui, sans-serif" }}>this is the one I&rsquo;m getting</p>
                    <IMessageCard d={d} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
      <style>{`#paste .tnum{font-size:clamp(56px,7vw,96px)}`}</style>
    </section>
  );
}

/* ---------- two shipping lines ---------- */
function Shipping() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><h2 className="max-w-[820px] font-bold leading-[1] tracking-[-0.05em]" style={{ fontSize: "clamp(30px, 4vw, 56px)" }}>While I was in there: two shipping promises.</h2></Reveal>
        <Reveal delay={0.1} className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="cut bg-white p-6 ring-1 ring-ink/10">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-steel">bigscreenvr.com announcement bar</p>
            <p className="mt-3 text-[28px] font-bold tracking-[-0.04em]">&ldquo;Beyond 2 now ships same day&rdquo;</p>
          </div>
          <div className="cut bg-white p-6 ring-1 ring-ink/10">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-steel">store.bigscreenvr.com ticker</p>
            <p className="mt-3 text-[28px] font-bold tracking-[-0.04em]">&ldquo;Order now, ships in 1-7 business days&rdquo;</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}><p className="mt-6 max-w-[640px] text-[17px] leading-relaxed text-ink/70">Both can be true (same-day for Beyond 2, 1-7 days for accessories, say), but a buyer moving from one site to the other reads them as one promise. One line on both, or a word saying which product each covers, settles it.</p></Reveal>
      </div>
    </section>
  );
}

/* ---------- the fix ---------- */
function Copy({ text }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1600); }); }}
      className="border border-white/20 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-white/80 transition hover:bg-white hover:text-ink">{ok ? "Copied" : "Copy"}</button>
  );
}

function Block({ title, text, note }) {
  return (
    <div className="cut overflow-hidden bg-ink text-white">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-white/60">{title}</p>
        <Copy text={text} />
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap px-5 py-4 font-mono text-[13px] leading-relaxed text-white/90">{text}</pre>
      {note && <p className="border-t border-white/10 px-5 py-3 text-[14px] text-white/60">{note}</p>}
    </div>
  );
}

const CHECK = `curl -s https://store.bigscreenvr.com/ \\
  | grep -oE '(og:title|og:description|og:image)" content="[^"]*"'
curl -s https://store.bigscreenvr.com/ja-jp \\
  | grep -oE 'name="description" content="[^"]*"'
# pass when neither prints "127 grams" or "maxresdefault"`;

function Fix() {
  const steps = [
    ["Shopify admin, Online Store, Preferences", "Set the homepage title and meta description. Both lines below are already yours: the title is bigscreenvr.com's own, the description is the Beyond 2 product page's."],
    ["Same screen: social sharing image", "Swap the 2023 photo for the Beyond 2 shot the product page already uses (Clear_with_Strap.webp), or bigscreenvr.com's card-home.jpg."],
    ["Translate & Adapt, Japanese", "/ja-jp is served with lang=\"ja\" but falls back to the English description. Your /ja/ site already has Japanese copy to borrow."],
    ["Re-share once", "Discord and X cache cards for a while, so the old one can linger. Run the check below, then post the link once to confirm the new card."],
  ];
  return (
    <section id="fix" className="bg-mist px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <h2 className="max-w-[860px] font-bold leading-[1] tracking-[-0.05em]" style={{ fontSize: "clamp(34px, 5vw, 72px)" }}>No code. Four fields in Shopify.</h2>
          <p className="mt-6 max-w-[620px] text-[18px] leading-relaxed text-ink/70">Your theme reads the homepage head from the store&rsquo;s preferences, so this is a settings change, not a deploy. I wrote nothing new: every word is already on one of your pages.</p>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <ol className="space-y-6">
            {steps.map(([h, p], k) => (
              <Reveal as="li" key={h} delay={k * 0.06} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center bg-violet font-mono text-[13px] text-white">{k + 1}</span>
                <div><p className="text-[19px] font-bold tracking-[-0.02em]">{h}</p><p className="mt-1 text-[16px] leading-relaxed text-ink/70">{p}</p></div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.1} className="space-y-4">
            <Block title="Homepage title" text={FIXED.title} />
            <Block title="Homepage meta description" text={FIXED.desc} note="137 characters, so Google shows it whole." />
            <Block title="Check it (CI or by hand)" text={CHECK} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="cut mx-auto grid max-w-[1240px] gap-10 overflow-hidden bg-ink p-6 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <h2 className="font-bold leading-[1] tracking-[-0.05em]" style={{ fontSize: "clamp(36px, 4.8vw, 64px)" }}>Hi, I&rsquo;m Dhruv.</h2>
          <p className="mt-5 max-w-[580px] text-[18px] leading-relaxed text-white/75">I&rsquo;m applying for Business Operations. I&rsquo;m not from investment banking, so here&rsquo;s what I&rsquo;d bring instead: the marketing side of the role (2 years of SEO, hands-on Meta and Google ads, content and video editing), hiring (600+ interviews at Go Shoonya), and 5 years of building software, so small store fixes like this get done instead of ticketed. I live in India, work remotely, and can join immediately.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={JOB} className={`${B} cut-sm h-14 px-7 text-[16px] ${VIO}`}>The role</a>
            <a href="https://dhruvpaleja.vercel.app" className={`${B} cut-sm h-14 px-7 text-[16px] ${LINE_D}`}>Portfolio</a>
            <a href={REPO} className={`${B} cut-sm h-14 px-7 text-[16px] ${LINE_D}`}>This page&rsquo;s code</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="self-end">
          <img src={`${BS}/images/home/model-chooser/chooser-shell-purple.webp`} alt="Bigscreen Beyond 2 in purple, from bigscreenvr.com" className="mx-auto w-full max-w-[380px]" />
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <ConceptStrip />
      <Nav />
      <main>
        <Hero />
        <StoreTicker />
        <Marquee />
        <Gap />
        <Paste />
        <Shipping />
        <Fix />
        <Me />
      </main>
      <footer className="px-5 pb-10 text-center text-[13px] text-steel sm:px-8">
        Unsolicited concept by Dhruv Paleja, not affiliated with Bigscreen. Product clips, images and fonts belong to Bigscreen and are shown from bigscreenvr.com and store.bigscreenvr.com for this review. Page text quoted as fetched on 7 Dec 2026.
      </footer>
    </>
  );
}
