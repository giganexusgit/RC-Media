import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../reveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";

import "swiper/css";
import "swiper/css/navigation";

import ph1 from "@/assets/ph-1.jpg";
import ph2 from "@/assets/ph-2.jpg";
import ph3 from "@/assets/ph-3.jpg";
import ph4 from "@/assets/ph-1.jpg";
import ph5 from "@/assets/ph-2.jpg";
import ph6 from "@/assets/ph-3.jpg";
import vd1 from "@/assets/vd-1.jpg";
import vd2 from "@/assets/vd-2.jpg";
import vd3 from "@/assets/vd-3.jpg";
import vd4 from "@/assets/vd-1.jpg";
import vd5 from "@/assets/vd-2.jpg";
import vd6 from "@/assets/vd-3.jpg";
import sm1 from "@/assets/sm-1.jpg";
import sm2 from "@/assets/sm-2.jpg";
import sm3 from "@/assets/sm-3.jpg";
import sm4 from "@/assets/sm-1.jpg";
import sm5 from "@/assets/sm-2.jpg";
import sm6 from "@/assets/sm-3.jpg";

type WorkItem = {
  img: string;
  client: string;
  title: string;
  meta: string;
  tag: string;
  aspect: string;
  description?: string;
};

type Category = {
  title: string;
  items: WorkItem[];
};

type Discipline = {
  id: string;
  n: string;
  label: string;
  sub: string;
  categories: Category[];
};

const disciplines: Discipline[] = [
  {
    id: "photo",
    n: "01",
    label: "Branding & Strategy",
    sub: " ",
    categories: [
      {
        title: "Strategy & Planning",
        items: [
          {
            img: ph1,
            client: "Forma Knitwear",
            title: "Quiet Cashmere — AW26 lookbook",
            meta: "Editorial · 84 frames",
            tag: "Fashion",
            aspect: "aspect-[4/5]",
            description: "A comprehensive brand identity and editorial lookbook capturing the tactile elegance of sustainable cashmere. Designed for effortless brand recognition across print and digital touchpoints."
          },
          {
            img: ph6,
            client: "Forma Knitwear",
            title: "Quiet Cashmere II",
            meta: "Editorial · 84 frames",
            tag: "Fashion",
            aspect: "aspect-[4/5]",
            description: "The second iteration in the Quiet Cashmere narrative, focusing on minimalist aesthetics, subtle textures, and refined art direction for high-end retail audiences."
          },
        ],
      },
      {
        title: "Branding",
        items: [
          {
            img: ph3,
            client: "Maren Ceramics",
            title: "Stillwork — product story",
            meta: "Still life · 32 frames",
            tag: "Product",
            aspect: "aspect-[4/5]",
            description: "Highlighting handmade craftsmanship through high-contrast still life visual direction and clean typographic framing."
          },
          {
            img: ph4,
            client: "Kayko",
            title: "Spring Story — Product Collection",
            meta: "Product · 72 frames",
            tag: "Product",
            aspect: "aspect-[4/5]",
            description: "An vibrant seasonal launch campaign blending contemporary product photography with soft pastel tones."
          },
        ],
      },
      {
        title: "Packaging Design",
        items: [
          {
            img: ph2,
            client: "Blue Bell Villa",
            title: "Winter Collection — Campaign",
            meta: "Editorial · 56 frames",
            tag: "Social",
            aspect: "aspect-[4/5]",
            description: "Bespeak packaging design and campaign assets created to elevate guest touchpoints and seasonal gift boxes."
          },
          {
            img: ph5,
            client: "Praline Atelier",
            title: "Olive Hour — Capsule Story",
            meta: "Campaign · 42 frames",
            tag: "Social",
            aspect: "aspect-[4/5]",
            description: "Artisan confectionery packaging highlighting organic textures, eco-friendly materials, and sophisticated foiling."
          },
        ],
      },
    ],
  },
  {
    id: "video",
    n: "02",
    label: "Digital Marketing",
    sub: "Brand films, commercials and documentary work, end-to-end.",
    categories: [
      {
        title: "Web Development",
        items: [
          {
            img: vd1,
            client: "Continuum Coffee",
            title: "Slow Mornings — Brand Film",
            meta: "Film · 02:14",
            tag: "Brand Film",
            aspect: "aspect-video",
            description: "A cinematic digital experience paired with a brand film showcasing the daily ritual of specialty coffee brewing."
          },
          {
            img: vd4,
            client: "Blue Bell Villa",
            title: "Luxury Escape",
            meta: "Film · 01:45",
            tag: "Brand Film",
            aspect: "aspect-video",
            description: "An immersive digital showcase for a ultra-luxury boutique resort, blending video storytelling with high-converting web architecture."
          },
        ],
      },
      {
        title: "Performance Marketing",
        items: [
          {
            img: vd2,
            client: "Halcyon Outdoors",
            title: "Field Notes ed.04",
            meta: "Documentary · 06:48",
            tag: "Documentary",
            aspect: "aspect-video",
            description: "Targeted video ad sequences and performance assets engineered to maximize reach and conversion across paid channels."
          },
          {
            img: vd5,
            client: "Kayko",
            title: "Behind The Brand",
            meta: "Documentary · 04:22",
            tag: "Documentary",
            aspect: "aspect-video",
            description: "Authentic founder storytelling formatted for multi-channel performance campaigns and audience acquisition."
          },
        ],
      },
      {
        title: "SEO",
        items: [
          {
            img: vd3,
            client: "Atelier 9 Motors",
            title: "Coast Run",
            meta: "Commercial · 00:60",
            tag: "Commercial",
            aspect: "aspect-video",
            description: "Technical SEO and high-intent content strategy designed to rank high-end automotive experiences organic search."
          },
          {
            img: vd6,
            client: "Real Haydrofit",
            title: "Performance Campaign",
            meta: "Commercial · 00:45",
            tag: "Commercial",
            aspect: "aspect-video",
            description: "Data-driven organic content optimization delivering sustained visibility for wellness brands."
          },
        ],
      },
      {
        title: "Content Marketing",
        items: [
          {
            img: vd1,
            client: "Kira Design",
            title: "Visual Storytelling",
            meta: "Editorial · 03:10",
            tag: "Strategy",
            aspect: "aspect-video",
            description: "Comprehensive organic content editorial engine built to establish brand authority and audience loyalty."
          },
          {
            img: vd2,
            client: "Aura Apparel",
            title: "Modern Minimalist",
            meta: "Campaign · 01:20",
            tag: "Content",
            aspect: "aspect-video",
            description: "Cross-platform editorial strategy engineered for sustainable digital organic growth."
          },
        ],
      },
    ],
  },
  {
    id: "social",
    n: "03",
    label: "Creative Production",
    sub: "Always-on content systems, paid creative and reels that travel.",
    categories: [
      {
        title: "Photoshoots",
        items: [
          {
            img: sm1,
            client: "Nordhaus Hotels",
            title: "Morning Ritual",
            meta: "Series · 48 posts",
            tag: "Content System",
            aspect: "aspect-[4/5]",
            description: "High-volume photography production crafted to supply multi-channel social calendars with premium imagery."
          },
          {
            img: sm4,
            client: "Blue Bell Villa",
            title: "Luxury Lifestyle Feed",
            meta: "Series · 32 posts",
            tag: "Content System",
            aspect: "aspect-[4/5]",
            description: "Curated lifestyle photography system focused on architectural highlights, guest amenities, and fine dining."
          },
        ],
      },
      {
        title: "Videoshoot",
        items: [
          {
            img: sm2,
            client: "Lumen Skincare",
            title: "Stillness — Reels Series",
            meta: "Reels · 12 episodes",
            tag: "Reels",
            aspect: "aspect-[4/5]",
            description: "Short-form vertical video production tailored for Instagram Reels and TikTok viral reach."
          },
          {
            img: sm5,
            client: "Arahaa Candle",
            title: "Product Storytelling",
            meta: "Reels · 18 episodes",
            tag: "Reels",
            aspect: "aspect-[4/5]",
            description: "Macro video captures highlighting scent profiles, candle pouring, and serene interior spaces."
          },
        ],
      },
      {
        title: "Ad Film Production",
        items: [
          {
            img: sm3,
            client: "Studio Vale",
            title: "Creator Desk",
            meta: "Campaign · 90 days",
            tag: "Campaign",
            aspect: "aspect-[4/5]",
            description: "End-to-end ad film production from concept development to post-production and multi-format export."
          },
          {
            img: sm6,
            client: "Trendy Things",
            title: "Summer Launch",
            meta: "Campaign · 60 days",
            tag: "Campaign",
            aspect: "aspect-[4/5]",
            description: "Upbeat commercial spot production built for seasonal e-commerce ad campaigns."
          },
        ],
      },
    ],
  },
];

type ModalState = {
  categoryTitle: string;
  items: WorkItem[];
  initialIndex: number;
} | null;

export function Disciplines() {
  const [active, setActive] = useState("photo");
  const [modalData, setModalData] = useState<ModalState>(null);
  const [activeModalIndex, setActiveModalIndex] = useState(0);
  const [modalSwiper, setModalSwiper] = useState<SwiperClass | null>(null);

  const current = disciplines.find((d) => d.id === active)!;

  const handleOpenModal = (category: Category, itemIndex: number) => {
    setModalData({
      categoryTitle: category.title,
      items: category.items,
      initialIndex: itemIndex,
    });
    setActiveModalIndex(itemIndex);
  };

  const handleCloseModal = () => {
    setModalData(null);
  };

  const renderCategoryCard = (category: Category, idx: number) => (
    <div
      key={`${category.title}-${idx}`}
      className="rounded-[28px] border border-border bg-background p-5"
    >
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 font-display text-[22px] font-medium">
            {category.title}
          </h3>
        </div>

        <div className="flex gap-2">
          <button
            className={`prev-${idx} flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all duration-300 hover:bg-foreground hover:text-background`}
          >
            ←
          </button>
          <button
            className={`next-${idx} flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all duration-300 hover:bg-foreground hover:text-background`}
          >
            →
          </button>
        </div>
      </div>

      {/* Inner Item Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView={1}
        spaceBetween={20}
        loop
        speed={600}
        navigation={{
          prevEl: `.prev-${idx}`,
          nextEl: `.next-${idx}`,
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
      >
        {category.items.map((item, i) => (
          <SwiperSlide key={i}>
            <article
              className="group cursor-pointer"
              onClick={() => handleOpenModal(category, i)}
            >
              <div className="relative overflow-hidden rounded-[22px]">
                <img
                  src={item.img}
                  alt={item.title}
                  className={`${"aspect-video"} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                  {item.tag}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {item.client}
                </p>
                <h3 className="mt-2 font-display text-[20px] font-medium leading-snug transition-colors group-hover:text-accent-deep">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.meta}</p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );

  return (
    <section id="disciplines" className="relative bg-surface py-12 md:py-16 lg:py-20">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Left Content */}
          <div className="max-w-xl">
            <span className="eyebrow text-[11px] tracking-[0.25em]">Selected Work</span>

            <Reveal
              as="h4"
              className="mt-3 font-display text-[26px] sm:text-[32px] md:text-[42px] lg:text-[48px] font-medium leading-[0.95] tracking-tight"
            >
              Crafted for brands{" "}
              <span className="italic text-accent-deep">built to stand out.</span>
            </Reveal>

            <Reveal
              delay={0.1}
              className="mt-4 max-w-xl text-[14px] leading-7 text-muted-foreground"
            >
              From editorial campaigns and commercial films to social-first content systems, every
              project is designed to tell stronger stories and measurable results.
            </Reveal>

            {/* Compact Stats */}
            <Reveal className="mt-6 flex flex-wrap justify-center rounded-[24px] border border-border bg-background sm:inline-flex sm:rounded-full">
              {[
                { value: "650+", label: "Projects" },
                { value: "75+", label: "Clients" },
                { value: "03+", label: "Years" },
              ].map((item, i) => (
                <div key={item.label} className="flex items-center gap-3 px-4 py-2">
                  <div>
                    <p className="font-display text-[22px] leading-none">{item.value}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                  {i !== 2 && <div className="ml-2 h-8 w-px bg-border" />}
                </div>
              ))}
            </Reveal>
          </div>

          {/* Tabs */}
          <Reveal delay={0.2} className="w-full lg:w-auto">
            <div className="flex w-full overflow-x-auto rounded-full border border-border bg-background p-1 shadow-sm scrollbar-none lg:w-auto">
              {disciplines.map((d) => {
                const on = active === d.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setActive(d.id)}
                    className={`relative min-w-[100px] sm:min-w-[130px] rounded-full px-5 py-2.5 text-[12px] font-medium transition-all duration-300 ${
                      on ? "text-background" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="disc-pill"
                        className="absolute inset-0 rounded-full bg-foreground"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative flex items-center justify-center gap-2">
                      <span>{d.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Active discipline panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
            className="mt-16"
          >
            {active === "video" ? (
  <>
    {/* Desktop/Tablet Slider Controls */}
    <div className="mb-6 hidden justify-end gap-2 md:flex">
      <button className="video-prev flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:bg-foreground hover:text-background">
        ←
      </button>
      <button className="video-next flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:bg-foreground hover:text-background">
        →
      </button>
    </div>

    {/* Mobile: Vertical Stacked Cards */}
    <div className="flex flex-col gap-6 md:hidden">
      {current.categories.map((category, idx) => (
        <div key={`mobile-${category.title}-${idx}`}>
          {renderCategoryCard(category, idx)}
        </div>
      ))}
    </div>

    {/* Desktop/Tablet: Horizontal Swiper Slider */}
    <div className="hidden md:block">
      <Swiper
        modules={[Navigation]}
        spaceBetween={32}
        navigation={{
          prevEl: ".video-prev",
          nextEl: ".video-next",
        }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {current.categories.map((category, idx) => (
          <SwiperSlide key={`desktop-${category.title}-${idx}`}>
            {renderCategoryCard(category, idx)}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </>
) : (
              /* Grid Layout for Branding (01) and Creative Production (03) */
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {current.categories.map((category, idx) =>
                  renderCategoryCard(category, idx)
                )}
              </div>
            )}

            {/* Footer */}
            <div className="mt-8 flex flex-col gap-1 border-t border-border pt-4 text-[12px] text-muted-foreground md:flex-row md:items-center md:justify-between">
              <span className="uppercase tracking-[0.25em]">{current.label} · Selected Work</span>
              <a
                href="#cta"
                className="flex w-full lg:w-auto items-center gap-2 text-foreground transition hover:text-accent-deep"
              >
                Brief us on a {current.label.toLowerCase()}
                <span>→</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Expanded Detail Modal */}
      <AnimatePresence>
        {modalData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative z-10 flex h-[90vh] max-h-[90vh] flex-col w-full max-w-5xl overflow-hidden rounded-[28px] border border-border bg-background shadow-2xl"
            >
              {/* Top Bar / Close Button */}
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {modalData.categoryTitle} · {activeModalIndex + 1} / {modalData.items.length}
                </span>
                <button
                  onClick={handleCloseModal}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition hover:bg-foreground hover:text-background"
                >
                  ✕
                </button>
              </div>

              {/* Modal Swiper Container */}
              <Swiper
                initialSlide={modalData.initialIndex}
                onSwiper={(swiper) => {
                  setModalSwiper(swiper);
                  requestAnimationFrame(() => {
                    swiper.slideToLoop(modalData.initialIndex, 0);
                  });
                }}
                onSlideChange={(swiper) => setActiveModalIndex(swiper.realIndex)}
                slidesPerView={1}
                speed={500}
                loop={true}
                className="w-full flex-1"
              >
                {modalData.items.map((item, idx) => (
                  <SwiperSlide key={idx} className="h-full">
                    <div className="grid h-full grid-cols-1 lg:grid-cols-2">
                      {/* Left Side: Image */}
                      <div className="relative flex min-h-[280px] items-center justify-center bg-surface sm:min-h-[380px] lg:min-h-[480px]">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-6 top-6 rounded-full bg-background/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                          {item.tag}
                        </span>
                      </div>

                      {/* Right Side: Details & Controls */}
                      <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                        <div>
                          <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                            {item.client}
                          </span>
                          <h2 className="mt-3 font-display text-[26px] sm:text-[32px] font-medium leading-tight text-foreground">
                            {item.title}
                          </h2>
                          <p className="mt-2 text-xs uppercase tracking-[0.15em] text-accent-deep">
                            {item.meta}
                          </p>

                          <div className="mt-6 h-px w-full bg-border" />

                          <p className="mt-6 text-sm sm:text-base leading-relaxed text-muted-foreground">
                            {item.description ||
                              "Crafted with meticulous attention to detail, leveraging strategic creative direction to elevate brand perception and create lingering resonance."}
                          </p>
                        </div>

                        {/* Slider Controls Bottom */}
                        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                          <a
                            href="#cta"
                            onClick={handleCloseModal}
                            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-foreground transition hover:text-accent-deep"
                          >
                            Inquire project <span>→</span>
                          </a>

                          <div className="relative flex gap-2">
                            <button
                              onClick={() => modalSwiper?.slidePrev()}
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition hover:bg-foreground hover:text-background"
                            >
                              ←
                            </button>
                            <button
                              onClick={() => modalSwiper?.slideNext()}
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition hover:bg-foreground hover:text-background"
                            >
                              →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}