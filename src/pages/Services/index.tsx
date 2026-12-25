import { useEffect, useState } from "react";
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
  const [lightboxMedia, setLightboxMedia] = useState<ServiceMedia | null>(null);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxMedia(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxMedia]);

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
              <ServiceCard key={s.n} service={s} index={i} onOpenMedia={setLightboxMedia} />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxMedia(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-[92vw] flex-col items-center"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxMedia(null)}
                className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg font-medium text-foreground shadow-lg transition hover:scale-105"
              >
                ×
              </button>
              {lightboxMedia.type === "video" ? (
                <video
                  src={lightboxMedia.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[85vh] max-w-[90vw] rounded-2xl bg-black shadow-2xl"
                />
              ) : (
                <img
                  src={lightboxMedia.src}
                  alt={lightboxMedia.alt}
                  className="max-h-[85vh] max-w-[90vw] rounded-2xl bg-white object-contain shadow-2xl"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  onOpenMedia,
}: {
  service: Service;
  index: number;
  onOpenMedia: (media: ServiceMedia) => void;
}) {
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
          role="button"
          tabIndex={0}
          onClick={() => {
            const media = getServiceMedia(index, activeTagIndex);
            if (media) onOpenMedia(media);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              const media = getServiceMedia(index, activeTagIndex);
              if (media) onOpenMedia(media);
            }
          }}
          className="
        relative
        my-5
        h-[190px]
        cursor-pointer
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

interface ServiceMedia {
  type: "image" | "video";
  src: string;
  alt: string;
  feather?: boolean;
}

function getServiceMedia(serviceIdx: number, tagIdx: number | null): ServiceMedia | null {
  if (serviceIdx === 0) {
    if (tagIdx === 2) {
      return { type: "image", src: packagingDesignImg, alt: "Packaging Design", feather: true };
    }
    if (tagIdx === 1) {
      return { type: "image", src: brandingImg, alt: "Branding", feather: true };
    }
    return { type: "image", src: strategyPlanningImg, alt: "Strategy & Planning" };
  }
  if (serviceIdx === 1) {
    if (tagIdx === 1) return { type: "image", src: seoImg, alt: "SEO" };
    return { type: "image", src: performanceMarketingImg, alt: "Performance Marketing" };
  }
  if (serviceIdx === 2) {
    if (tagIdx === 0) {
      return { type: "image", src: photoshootsImg, alt: "Photoshoots", feather: true };
    }
    if (tagIdx === 1) return { type: "video", src: videoshootVideo, alt: "Videoshoot" };
    return { type: "video", src: adFilmVideo, alt: "Ad Film Production" };
  }
  return null;
}

function ServiceArt({ serviceIdx, tagIdx }: { serviceIdx: number; tagIdx: number | null }) {
  const media = getServiceMedia(serviceIdx, tagIdx);
  if (!media) return null;

  if (media.type === "video") {
    return (
      <video
        src={media.src}
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full bg-black object-contain"
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      {media.feather && (
        <img
          src={media.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl opacity-95"
        />
      )}
      <img
        src={media.src}
        alt={media.alt}
        className={`relative z-10 h-full w-full object-contain ${
          media.feather
            ? "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
            : ""
        }`}
      />
    </div>
  );
}
