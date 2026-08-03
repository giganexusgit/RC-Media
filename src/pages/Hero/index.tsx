import { motion } from "framer-motion";
import heroBg from "../../assets/hero-bg.jpg";
import shoot from "../../assets/story-shoot.jpg";

export function Hero() {
  const clients = [
    {
      name: "Real Haydrofit",
      url: "https://instagram.com/",
    },
    {
      name: "Trendy Things",
      url: "https://instagram.com/",
    },
    {
      name: "My Happy Space",
      url: "https://instagram.com/",
    },
    {
      name: "Arahaa Candle",
      url: "https://instagram.com/",
    },
    {
      name: "Pravin Habib",
      url: "https://instagram.com/",
    },
    {
      name: "Meigha Darjje",
      url: "https://instagram.com/",
    },
    {
      name: "100CR",
      url: "https://instagram.com/",
    },
    {
      name: "ReCreative",
      url: "https://instagram.com/",
    },
    {
      name: "Kayko",
      url: "https://instagram.com/",
    },
    {
      name: "Blue Bell Villa",
      url: "https://instagram.com/",
    },
    {
      name: "M POP",
      url: "https://instagram.com/",
    },
    {
      name: "Arch To Arts",
      url: "https://instagram.com/",
    },
    {
      name: "Decora Fabrics",
      url: "https://instagram.com/",
    },
    {
      name: "Maren",
      url: "https://instagram.com/",
    },
    {
      name: "Praline",
      url: "https://instagram.com/",
    },
    {
      name: "Continuum",
      url: "https://instagram.com/",
    },
  ];
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32">
      <img
        src={heroBg}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] w-full object-cover opacity-90"
      />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[900px] text-center"
        >
          {/* Studio Badge */}

          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/60 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Creative Media Studio · Est. 2023
            </span>
          </div>

          {/* Heading */}

          <h1 className="mt-8 text-balance font-display text-[42px] font-medium leading-[1.05] tracking-tight md:text-[64px] lg:text-[78px]">
            Smarter creative marketing.
            <br />
            <span className="text-accent-deep">Powered by real stories.</span>
          </h1>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-[680px] text-[17px] leading-relaxed text-muted-foreground md:text-[18px]">
            We help brands grow through cinematic storytelling, social media
            campaigns, commercial production and digital content that delivers
            measurable results.
          </p>

          {/* CTA Buttons */}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#cta"
              className="group inline-flex items-center gap-3 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-black/90"
            >
              Start a Project
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10 transition group-hover:translate-x-0.5">
                →
              </span>
            </a>

            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/60 px-7 py-3.5 text-sm font-medium backdrop-blur-sm transition hover:bg-white"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/20">
                ▸
              </span>
              Watch Our Work
            </a>
          </div>

          {/* Trust Stats */}

          <div className="mt-12 flex flex-wrap items-center justify-center gap-10 text-sm">
            <div className="text-center">
              <p className="text-3xl font-display font-medium">120+</p>
              <p className="text-muted-foreground">Campaigns</p>
            </div>

            <div className="hidden h-8 w-px bg-border md:block" />

            <div className="text-center">
              <p className="text-3xl font-display font-medium">35M+</p>
              <p className="text-muted-foreground">Audience Reach</p>
            </div>

            <div className="hidden h-8 w-px bg-border md:block" />

            <div className="text-center">
              <p className="text-3xl font-display font-medium">50+</p>
              <p className="text-muted-foreground">Brand Partners</p>
            </div>
          </div>
        </motion.div>

        {/* Floating composition */}
        <div className="
relative
mx-auto
mt-16
h-[300px]
md:h-[360px]
lg:h-[520px]
w-full
max-w-[900px]
lg:max-w-[1280px]
">
          {/* Center card — analytics mockup */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            className="
absolute
left-1/2
top-8
z-20
w-[92%]
max-w-[560px]
lg:max-w-[700px]
-translate-x-1/2
rounded-2xl
border
border-border
bg-card
p-5
shadow-[var(--shadow-card)]
"
          >
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Campaign · Lumen Skincare
              </span>
              <span>Last 30 days</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-4">
              {[
                { k: "Reach", v: "4.2M", d: "+128%" },
                { k: "Engagement", v: "312k", d: "+64%" },
                { k: "Conversions", v: "8.9k", d: "+41%" },
              ].map((s) => (
                <div key={s.k} className="rounded-xl bg-surface p-4">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.k}
                  </p>
                  <p className="mt-2 font-display text-2xl">{s.v}</p>
                  <p className="mt-1 text-[11px] text-accent-deep">{s.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <svg
                viewBox="0 0 400 80"
                className="h-16 w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="oklch(0.79 0.06 152)"
                      stopOpacity="0.4"
                    />
                    <stop
                      offset="100%"
                      stopColor="oklch(0.79 0.06 152)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M0 60 C 60 50, 90 30, 140 40 S 230 70, 280 30 S 360 10, 400 25 L400 80 L0 80 Z"
                  fill="url(#g)"
                />
                <path
                  d="M0 60 C 60 50, 90 30, 140 40 S 230 70, 280 30 S 360 10, 400 25"
                  stroke="oklch(0.6 0.07 150)"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </div>
          </motion.div>

          {/* Left card — reel thumbnail */}
          <motion.div
            initial={{ x: -60, y: 40, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="
absolute
left-[-35px]
top-30
hidden
w-[260px]
overflow-hidden
rounded-2xl
border
border-border
bg-card
shadow-[var(--shadow-soft)]
float-y
lg:block
"
          >
            <img
              src={shoot}
              alt="Behind the scenes"
              loading="lazy"
              width={1280}
              height={896}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Reel · 0:48
                </p>
                <p className="mt-1 font-display text-sm">Field Notes · ed.04</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background">
                ▸
              </span>
            </div>
          </motion.div>

          {/* Right card — testimonial */}
          <motion.div
            initial={{ x: 40, y: 60, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="
absolute
right-[-50px]
top-52
hidden
w-[280px]
rounded-2xl
border
border-border
bg-card
p-5
shadow-[var(--shadow-soft)]
lg:block
"
            style={{ animation: "float-y 9s ease-in-out infinite" }}
          >
            <p className="text-[13px] leading-relaxed text-foreground/80">
              “They didn't just film our launch — they framed our brand for the
              next five years.”
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/40 font-display text-sm">
                M
              </span>
              <div>
                <p className="text-[12px] font-medium">Maya Okafor</p>
                <p className="text-[11px] text-muted-foreground">
                  Founder, Lumen
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Marquee trust strip */}
        <section className="relative mt-24 ">
          {/* Background Glow */}
          <div className="pointer-events-none absolute inset-0  " />

          {/* Heading */}
          <div className="mb-16 text-center">
            <p className="text-[11px] uppercase tracking-[0.35em] text-primary">
              Select Clients
            </p>

            <h2 className="mt-4 text-4xl md:text-6xl font-medium tracking-tight">
              Trusted by ambitious brands
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-muted-foreground">
              Helping brands grow through strategic content, production and
              digital storytelling.
            </p>
          </div>

          {/* Top Marquee */}
          <div className=" border-y border-border/30 py-8">
            <div className="marquee-left flex w-max items-center gap-20">
              {[...clients, ...clients].map((client, index) => (
                <a
                  key={`top-${index}`}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 whitespace-nowrap"
                >
                  <span
                    className="
              text-2xl
              md:text-xl
              font-medium
              tracking-tight
              text-foreground/65
              transition-all
              duration-100
              group-hover:text-foreground
              group-hover:tracking-wide
            "
                  >
                    {client.name}
                  </span>

                  <span
                    className="
              text-2xl
              opacity-0
              -translate-x-2
              transition-all
              duration-300
              group-hover:opacity-100
              group-hover:translate-x-0
            "
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Marquee */}
          {/* <div className="overflow-hidden py-8">
            <div className="marquee-right flex w-max items-center gap-20">
              {[...clients.slice().reverse(), ...clients.slice().reverse()].map((client, index) => (
                <a
                  key={`bottom-${index}`}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 whitespace-nowrap"
                >
                  <span
                    className="
                text-3xl
                md:text-xl
                font-medium
                tracking-tight
                text-foreground/35
                transition-all
                duration-300
                group-hover:text-foreground
                group-hover:tracking-wide
              "
                  >
                    {client.name}
                  </span>

                  <span
                    className="
                text-2xl
                opacity-0
                -translate-x-2
                transition-all
                duration-300
                group-hover:opacity-100
                group-hover:translate-x-0
              "
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div> */}
        </section>
      </div>
    </section>
  );
}
