import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../reveal";
import packagingDesignImg from "@/assets/packaging-design.jpg";
import brandingImg from "@/assets/branding.jpg";
import strategyPlanningImg from "@/assets/strategy-planning.jpg";
import performanceMarketingImg from "@/assets/performance-marketing.png";
import seoImg from "@/assets/seo.jpg";
import adFilmVideo from "@/assets/ad-film.mp4";
import videoshootVideo from "@/assets/videoshoot.mp4";
import photoshootsImg from "@/assets/photoshoots.jpg";

interface SubService {
  label: string;
  title: string;
  description: string;
}

interface Service {
  n: string;
  t: string;
  defaultD: string;
  defaultTagIndex?: number;
  subServices: SubService[];
}

const services: Service[] = [
  {
    n: "01",
    t: "Strategy & Planning",
    defaultD:
      "Deep audience research, cultural alignment, and channel positioning to define how your brand speaks and converts.",
    defaultTagIndex: 0,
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
          "Visual identity systems, brand guidelines, and distinctive positioning crafted to make your brand unmistakable.",
      },
      {
        label: "Packaging Design",
        title: "Packaging Design",
        description:
          "Tactile, shelf-ready packaging design and structural dielines built to elevate product perception.",
      },
    ],
  },
  {
    n: "02",
    t: "Performance Marketing",
    defaultD:
      "High-impact, polished video content for campaigns, product launches, and broad-scale distribution.",
    defaultTagIndex: 0,
    subServices: [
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
          "Technical optimization, search architecture, and content strategy designed to drive sustainable organic growth.",
      },
    ],
  },
  {
    n: "03",
    t: "Ad Film Production",
    defaultD:
      "Short-form video assets optimized for social algorithms that capture immediate interest without shouting.",
    defaultTagIndex: 2,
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
          "Clean, consistent, and story-driven video shoots highlighting textures, details, and product craft.",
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
          <div className="grid gap-6 lg:grid-cols-3">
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
  const [activeTagIndex, setActiveTagIndex] = useState<number | null>(
    service.defaultTagIndex ?? null,
  );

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
       h-[490px]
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
          text-muted-foreground/60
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
        h-[190px]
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
            className="relative z-10"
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
            className="relative z-10 mt-4 min-h-[70px]"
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
  // Service 0 (Strategy & Planning / Branding / Packaging Design)
  if (serviceIdx === 0) {
    if (tagIdx === 2) {
      return (
        <img
          src={packagingDesignImg}
          alt="Packaging Design"
          className="h-full w-full object-cover"
        />
      );
    }
    if (tagIdx === 1) {
      return (
        <img
          src={brandingImg}
          alt="Branding"
          className="h-full w-full object-cover"
        />
      );
    }
    return (
      <img
        src={strategyPlanningImg}
        alt="Strategy & Planning"
        className="h-full w-full bg-white object-contain p-2"
      />
    );
  }

  // Service 1 (Performance Marketing / SEO)
  if (serviceIdx === 1) {
    if (tagIdx === 1) {
      return (
        <img
          src={seoImg}
          alt="SEO"
          className="h-full w-full bg-white object-contain p-1.5"
        />
      );
    }
    return (
      <img
        src={performanceMarketingImg}
        alt="Performance Marketing"
        className="h-full w-full bg-white object-contain p-1.5"
      />
    );
  }

  // Service 2 (Ad Film Production / Videoshoot / Photoshoots)
  if (serviceIdx === 2) {
    if (tagIdx === 0) {
      return (
        <img
          src={photoshootsImg}
          alt="Photoshoots"
          className="h-full w-full object-cover"
        />
      );
    }
    if (tagIdx === 1) {
      return (
        <video
          src={videoshootVideo}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
      );
    }
    return (
      <video
        src={adFilmVideo}
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full object-cover"
      />
    );
  }
  return null;
}
