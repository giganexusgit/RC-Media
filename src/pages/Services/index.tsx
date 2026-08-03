import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../reveal";

interface SubService {
  label: string;
  title: string;
  description: string;
}

interface Service {
  n: string;
  t: string;
  defaultD: string;
  subServices: SubService[];
}

const services: Service[] = [
  {
    n: "01",
    t: "Branding & Strategy",
    defaultD:
      "Always-on content systems, paid creative and community built around your editorial voice, not a template.",
    subServices: [
      {
        label: "Strategy & Planning",
        title: "Strategy & Planning",
        description:
          "Deep audience research, cultural alignment, and channel positioning to define how your brand speaks and converts.",
      },
      {
        label: "Branding",
        title: "Branding",
        description:
          "Always-on content systems and community management — built around your editorial voice, not a template.",
      },
      {
        label: "Packaging Design",
        title: "Packaging Design",
        description:
          "High-performance ad assets that look organic. Built to scale spend without sacrificing your brand equity.",
      },
    ],
  },
  {
    n: "02",
    t: "Digital Marketing",
    defaultD:
      "From treatment to colour. Brand films, commercials and documentary work shot with intent and edited with restraint.",
    subServices: [
      {
        label: "Web Development",
        title: "Web Development",
        description:
          "Cinematic narratives that define your brand's ethos. Shot with intent, edited with restraint, and scored to linger.",
      },
      {
        label: "Performance Marketing",
        title: "Performance Marketing",
        description:
          "High-impact, polished video content for campaigns, product launches, and broad-scale distribution.",
      },
      {
        label: "SEO",
        title: "SEO",
        description:
          "Authentic, character-driven stories that reveal the human elements, craft, and truth behind your brand.",
      },
    ],
  },
  {
    n: "03",
    t: "Creative Production",
    defaultD:
      "Editorial campaigns, lookbooks and short-form reels crafted with clarity and made to hold attention.",
    subServices: [
      {
        label: "Photoshoots",
        title: "Photoshoots",
        description:
          "Editorial photography and high-concept visuals that establish your brand's signature aesthetic for the season.",
      },
      {
        label: "Videoshoot",
        title: "Videoshoot",
        description:
          "Clean, consistent, and beautiful product photography highlighting textures, details, and drape for e-commerce.",
      },
      {
        label: "Ad Film Production",
        title: "Ad Film Production",
        description:
          "Short-form video assets optimized for social algorithms that capture immediate interest without shouting.",
      },
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-surface py-20 lg:py-20 lg:py-24 lg:flex lg:items-center"
    >
      {/* Ambient glow */}
      <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-accent-deep/5 blur-3xl" />

      <div className="container-x relative">
        {/* Header */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow">Services</span>

            <Reveal
              as="h4"
              className="
        mt-5
        max-w-[14ch]
        font-display
        text-[35px]
        font-medium
        leading-[0.9]
        tracking-tight
        md:text-[54px]
        lg:text-[42px]
      "
            >
              A studio for brands that <span className="italic text-accent-deep">feel</span> their
              way forward.
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="max-w-md border-l border-border pl-6">
              <p className="text-[12px] leading-8 text-muted-foreground">
                Three disciplines, one room. We develop strategy, production and content systems
                that work together, ensuring every touchpoint feels intentional, consistent and
                commercially effective.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-14 lg:mt-12">
          <div className="grid gap-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.n} service={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [activeTagIndex, setActiveTagIndex] = useState<number | null>(null);

  const activeSub = activeTagIndex !== null ? service.subServices[activeTagIndex] : null;

  const currentTitle = activeSub ? activeSub.title : service.t;

  const currentDescription = activeSub ? activeSub.description : service.defaultD;

  const handleDiscussBrief = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    document.getElementById("cta")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <Reveal delay={index * 0.08}>
      {" "}
      <article
        data-cursor=""
        className="
       group
       relative
       flex
       h-[550px]
       flex-col
       overflow-hidden
       rounded-[28px]
       border
       border-border/70
       bg-background
       p-4
       transition-all
       duration-500
       hover:-translate-y-1
       hover:border-accent-deep/20
       hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]
     "
      >
        {" "}
        <div
          className="
         absolute
         inset-0
         bg-gradient-to-br
         from-accent-soft/10
         via-transparent
         to-transparent
         opacity-0
         transition-opacity
         duration-500
         group-hover:opacity-100
         pointer-events-none
       "
        />
        {/* Number */}
        <div className="relative z-10 flex items-center justify-between">
          <span
            className="
          font-mono
          text-sm
          font-medium
          tracking-[0.24em]
          text-muted-foreground
        "
          >
            {service.n}
          </span>

          <span
            className="
          h-px
          w-8
          bg-border
          transition-all
          duration-500
          group-hover:w-14
          group-hover:bg-accent-deep
        "
          />
        </div>
        {/* Visual */}
        <div
          className="
        relative
        my-5
        min-h-[190px]
        overflow-hidden
        rounded-[22px]
        border
        border-border/50
        bg-gradient-to-b
        from-white
        to-[#f7f8f6]
      "
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTagIndex === null ? "default" : activeTagIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <ServiceArt serviceIdx={index} tagIdx={activeTagIndex} />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Title */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`title-${activeTagIndex}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 h-[72px]"
          >
            <h3
              className="
            font-display
            text-[30px]
            lg:text-[34px]
            font-medium
            leading-[1.05]
            tracking-tight
            transition-colors
            duration-300
            group-hover:text-accent-deep
          "
            >
              {currentTitle}
            </h3>

            <div
              className="
            mt-3
            h-px
            w-12
            bg-accent-deep/20
          "
            />
          </motion.div>
        </AnimatePresence>
        {/* Description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`desc-${activeTagIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 mt-4 h-[100px]"
          >
            <p
              className="
            text-[14px]
            leading-7
            text-muted-foreground
          "
            >
              {currentDescription}
            </p>
          </motion.div>
        </AnimatePresence>
        {/* Tags */}
        <div
          className="
        relative
        z-10
        mt-2
        flex
        flex-wrap
        gap-2
      "
        >
          {service.subServices.map((sub, idx) => {
            const active = activeTagIndex === idx;

            return (
              <button
                key={sub.label}
                onClick={() => setActiveTagIndex((prev) => (prev === idx ? null : idx))}
                className={` shrink-0 rounded-full px-2 py-1.5 text-[9px] uppercase tracking-[0.14em] transition-all duration-300 ${active ? "bg-accent-deep text-white" : "border border-border bg-background text-muted-foreground hover:border-accent-deep/20 hover:text-foreground"} `}
              >
                {" "}
                {sub.label}{" "}
              </button>
            );
          })}
        </div>
        {/* CTA */}
        <a
          href="#cta"
          onClick={handleDiscussBrief}
          className="
        group/link
        mt-auto
        flex
        items-center
        gap-3
        pt-5
        w-fit
      "
        >
          <span
            className="
          text-[11px]
          uppercase
          tracking-[0.18em]
          text-muted-foreground
          transition-colors
          duration-300
          group-hover/link:text-accent-deep
        "
          >
            Start Project
          </span>

          <div
            className="
          flex
          h-8
          w-8
          items-center
          justify-center
          rounded-full
          border
          border-border
          text-sm
          transition-all
          duration-300
          group-hover/link:border-accent-deep
          group-hover/link:bg-accent-deep
          group-hover/link:text-white
        "
          >
            ↗
          </div>
        </a>
      </article>
    </Reveal>
  );
}

function ServiceArt({ serviceIdx, tagIdx }: { serviceIdx: number; tagIdx: number | null }) {
  // Service 0 (Social Media Marketing)
  if (serviceIdx === 0) {
    if (tagIdx === 1 || tagIdx === null) {
      return (
        <div className="absolute inset-0 p-5">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[8px] uppercase tracking-[0.25em] text-muted-foreground">
                Content System
              </p>

              <p className="mt-1 text-[16px] font-medium">Weekly Publishing Flow</p>
            </div>

            <div
              className="
            rounded-full
            border
            border-accent-deep/15
            bg-accent-deep/5
            px-3
            py-1
          "
            >
              <span className="text-[8px] uppercase tracking-[0.15em] text-accent-deep">
                Active
              </span>
            </div>
          </div>

          {/* Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="
    mt-5
    rounded-2xl
    border
    border-black/[0.04]
    bg-white/70
    p-3
  "
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium">Campaign Concept</span>

              <span className="text-[10px] text-accent-deep">100%</span>
            </div>

            <div className="mt-2 h-1.5 rounded-full bg-black/[0.05]">
              <div className="h-full w-full rounded-full bg-accent-deep" />
            </div>
          </motion.div>
        </div>
      );
    }
    // Paid creative graphic (Mobile Sponsored Post with high-fidelity detail)
    return (
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="
      relative
      h-[94%]
      aspect-[9/16]
      overflow-hidden
      rounded-[26px]
      border
      border-black/[0.06]
      bg-white
      shadow-[0_20px_60px_rgba(0,0,0,0.08)]
    "
        >
          {/* Status */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-black/[0.04]">
            <div>
              <p className="text-[7px] uppercase tracking-[0.25em] text-muted-foreground">
                Paid Campaign
              </p>

              <p className="mt-1 text-[12px] font-medium">Summer Launch</p>
            </div>

            <div
              className="
          rounded-full
          bg-green-500/10
          px-2
          py-1
        "
            >
              <span className="text-[7px] font-medium text-green-600">LIVE</span>
            </div>
          </div>

          {/* Creative */}
          <div className="relative mx-3 mt-3 h-[58%] overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-soft via-accent-soft/30 to-background" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <div className="absolute bottom-4 left-4 right-4">
              <div className="h-2 w-3/4 rounded-full bg-white/90" />
              <div className="mt-2 h-1.5 w-1/2 rounded-full bg-white/60" />
            </div>
          </div>

          {/* Metrics */}
          <div className="px-4 py-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-black/[0.03] p-3">
                <p className="text-[7px] uppercase tracking-[0.15em] text-muted-foreground">
                  Reach
                </p>

                <p className="mt-1 text-[16px] font-medium">1.8M</p>
              </div>

              <div className="rounded-xl bg-black/[0.03] p-3">
                <p className="text-[7px] uppercase tracking-[0.15em] text-muted-foreground">CTR</p>

                <p className="mt-1 text-[16px] font-medium">7.4%</p>
              </div>
            </div>

            {/* Performance */}
            <div className="mt-4">
              <div className="flex items-center justify-between">
                <span className="text-[8px] text-muted-foreground">Performance</span>

                <span className="text-[8px] text-accent-deep">+184%</span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/[0.05]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "84%" }}
                  transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
              h-full
              rounded-full
              bg-gradient-to-r
              from-accent-deep
              to-accent-deep/60
            "
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-black/[0.04] px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-[7px] uppercase tracking-[0.2em] text-muted-foreground">
                Conversion Optimized
              </span>

              <span className="text-[10px] text-accent-deep">↗</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Service 1 (Video Production)
  if (serviceIdx === 1) {
    if (tagIdx === 0 || tagIdx === null) {
      // Brand film graphic (original / default)
      return (
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative aspect-video w-[80%] rounded-xl bg-foreground/90 shadow-2xl overflow-hidden border border-foreground/30">
            {/* Aspect ratio guide lines */}
            <div className="absolute inset-y-0 left-2 w-[1px] border-l border-dashed border-background/10" />
            <div className="absolute inset-y-0 right-2 w-[1px] border-r border-dashed border-background/10" />

            <div className="absolute left-3.5 top-3 flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-background/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-background/20" />
            </div>

            <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background text-foreground transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg font-bold text-[14px]">
              ▸
            </span>

            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[6px] text-background/50 font-mono">
              <span>02:14</span>
              <div className="flex-1 mx-3 h-1 bg-background/25 rounded-full overflow-hidden">
                <div className="h-full w-1/3 rounded-full bg-accent-deep" />
              </div>
              <span>-04:32</span>
            </div>
          </div>
        </div>
      );
    }
    if (tagIdx === 1) {
      // Commercial graphic (Timeline video editor)
      return (
        <div className="absolute inset-0 grid place-items-center p-3">
          <div className="w-[90%] bg-background/95 rounded-xl p-2.5 shadow-lg border border-foreground/5 backdrop-blur flex flex-col gap-2">
            {/* Timeline tracks */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[6.5px] font-mono text-muted-foreground w-3">V1</span>
                <div className="flex-1 flex gap-1 h-4 relative">
                  <div className="flex-1 rounded bg-foreground/10 flex items-center justify-center text-[7px] text-muted-foreground font-mono">
                    Clip_A
                  </div>
                  <div className="flex-[1.5] rounded border border-accent-deep/30 bg-accent-soft/60 flex items-center justify-center text-[7px] text-accent-deep font-bold font-mono">
                    Graded_V2
                  </div>
                  <div className="flex-1 rounded bg-foreground/10 flex items-center justify-center text-[7px] text-muted-foreground font-mono">
                    Clip_C
                  </div>
                  {/* Glowing needle indicator */}
                  <div className="absolute left-[45%] inset-y-0 w-[1.5px] bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] z-20" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[6.5px] font-mono text-muted-foreground w-3">A1</span>
                <div className="flex-1 h-3 bg-accent-deep/10 rounded relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-4/5 bg-accent-deep/20 flex items-center gap-0.5 px-1">
                    {[1, 2, 1, 3, 2, 4, 3, 1, 2].map((h, idx) => (
                      <div
                        key={idx}
                        className="w-[1.5px] bg-accent-deep/80 rounded-full"
                        style={{ height: `${h * 20}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Playhead time code */}
            <div className="flex items-center justify-between border-t border-foreground/5 pt-1.5 text-[6.5px] font-mono text-muted-foreground">
              <span>TIMELINE</span>
              <span className="text-red-500 font-bold">00:15:08</span>
            </div>
          </div>
        </div>
      );
    }
    // Documentary graphic (RED Cinematic Viewfinder)
    return (
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative aspect-video w-[82%] rounded-xl border border-foreground/20 bg-foreground/95 p-2 overflow-hidden shadow-2xl">
          {/* view finder brackets */}
          <div className="absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-background/60" />
          <div className="absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-background/60" />
          <div className="absolute left-2 bottom-2 h-2.5 w-2.5 border-l border-b border-background/60" />
          <div className="absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-background/60" />

          {/* Top details */}
          <div className="absolute inset-x-3.5 top-2.5 flex justify-between items-center text-[5.5px] text-background/80 font-mono">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_4px_rgba(239,68,68,0.8)]" />
              <span className="tracking-widest font-bold">RECORDING</span>
            </div>
            <span>23.976 FPS</span>
            <span>100% [■■■]</span>
          </div>

          {/* Center reticle */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <span className="absolute h-5 w-5 rounded-full border border-background/25" />
            <span className="absolute h-[1px] w-6 bg-background/20" />
            <span className="absolute h-6 w-[1px] bg-background/20" />
          </div>

          {/* Bottom details */}
          <div className="absolute inset-x-3.5 bottom-2.5 flex justify-between items-center text-[5.5px] text-background/80 font-mono">
            <span>8K REDCODE</span>
            <span className="text-accent-soft font-bold">AUDIO CH1 ◉◉◉◯◯</span>
            <span>ISO 800 · F4.0</span>
          </div>
        </div>
      </div>
    );
  }

  // Service 2 (Photography & Reels)
  if (serviceIdx === 2) {
    if (tagIdx === 0 || tagIdx === null) {
      // Campaign graphic (Fashion Polaroid / Editorial gallery layout)
      return (
        <div className="absolute inset-0 flex items-center justify-center gap-3 p-4">
          {[
            { rotate: "-4deg", offset: "translate-y-1" },
            { rotate: "0deg", offset: "-translate-y-1" },
            { rotate: "4deg", offset: "translate-y-1" },
          ].map((style, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08, rotate: "0deg", zIndex: 30 }}
              className={`rounded-lg bg-background p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-foreground/[0.04] flex flex-col gap-1.5 cursor-pointer transition-shadow hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] ${style.offset}`}
              style={{ width: "26%", aspectRatio: "3/4.2", transform: `rotate(${style.rotate})` }}
            >
              <div className="flex-1 rounded bg-foreground/[0.06] relative overflow-hidden" />
              <div className="h-2 flex justify-between items-center px-0.5">
                <div className="w-2/3 h-1 rounded-full bg-foreground/10" />
                <span className="text-[4px] font-mono text-muted-foreground/60">C_0{i + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      );
    }
    if (tagIdx === 1) {
      // Lookbook graphic (High fashion digital callout)
      return (
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative aspect-[3/4.2] h-[88%] rounded-lg bg-background p-2.5 shadow-xl border border-foreground/5 backdrop-blur flex flex-col justify-between">
            <div className="flex-1 rounded-md bg-gradient-to-b from-foreground/[0.04] to-foreground/[0.01] relative overflow-hidden border border-foreground/[0.02]">
              {/* Highlight selector */}
              <div className="absolute top-[35%] left-[55%] flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-deep animate-ping" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent-deep absolute" />
                <div className="bg-background text-[5px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded shadow-lg border border-foreground/[0.06] whitespace-nowrap text-foreground">
                  SILK DETAIL // AW26
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center text-[6px] tracking-widest text-muted-foreground/75 uppercase pt-2 border-t border-foreground/5 font-mono font-bold">
              <span>LOOK_08 / 12</span>
              <span className="text-accent-deep">AVAILABLE</span>
            </div>
          </div>
        </div>
      );
    }
    // Reels graphic (Mobile vertical video layout)
    return (
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative aspect-[9/16] h-[94%] rounded-xl border border-foreground/10 bg-background p-2.5 shadow-lg flex flex-col justify-end backdrop-blur overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          {/* Right side engagement icons */}
          <div className="absolute right-2 bottom-12 flex flex-col gap-3 items-center">
            {[
              { icon: "♥", count: "12.8k" },
              { icon: "💬", count: "482" },
              { icon: "➦", count: "1.9k" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
              >
                <span className="text-[9px] text-foreground/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                  {item.icon}
                </span>
                <span className="text-[4px] text-muted-foreground mt-0.5 font-sans font-bold">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
          {/* Left side details */}
          <div className="flex flex-col gap-1 pr-6 pb-1">
            <div className="flex items-center gap-1.5">
              <div className="h-4.5 w-4.5 rounded-full bg-accent-deep/30 border border-background/25 flex items-center justify-center text-[7px] font-bold text-accent-deep shadow-sm">
                RC
              </div>
              <span className="text-[7px] font-bold text-foreground drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                storycrafted
              </span>
            </div>
            <p className="text-[5.5px] text-muted-foreground/90 line-clamp-1">
              Visual rhythms that travel fast. #aesthetic #reels
            </p>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
