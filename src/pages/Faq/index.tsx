import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "../reveal";

const faqs = [
  {
    q: "How do projects usually start?",
    a: "With a 30-minute call and a one-page intent doc. We share whether we're the right fit within a week — and refer out if we're not.",
  },
  {
    q: "What does an engagement cost?",
    a: "Films start at $24k. Quarterly social retainers begin at $9k/mo. Every estimate is line-itemed and ties to deliverables, not hours.",
  },
  {
    q: "Do you travel for shoots?",
    a: "Frequently. Half of our recent work was shot outside our home city. We scout, permit and crew locally wherever possible.",
  },
  {
    q: "Can you work alongside our in-house team?",
    a: "Yes — that's how we do our best work. We embed for sprints and hand back assets in formats your team already uses.",
  },
  {
    q: "Who actually owns the work?",
    a: "You do. Full transfer on delivery. We keep portfolio rights only, and ask before publishing anything.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-16 lg:py-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Side */}
          <div className="lg:col-span-4">
            <span className="eyebrow">Frequently Asked</span>

            <Reveal
              as="h2"
              className="
    mt-4
    max-w-md
    font-display
    text-[36px]
    font-medium
    leading-[0.95]
    tracking-tight
    md:text-[44px]
    lg:text-[42px]
  "
            >
              Everything you need to know{" "}
              <span className="italic text-accent-deep">before we begin.</span> 
            </Reveal>

            <Reveal
              delay={0.1}
              className="
  mt-4
  max-w-sm
  text-[14px]
  leading-6
"
            >
              Common questions about timelines, budgets, production, strategy and working together.
            </Reveal>

            <div
              className="
    mt-6
    inline-flex
    items-center
    gap-6
    rounded-full
    border
    border-border
    px-5
    py-3
    bg-background
  "
            >
              <div>
                <p className="font-display text-2xl">75+</p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Clients
                </p>
              </div>

              <div>
                <p className="font-display text-2xl">650+</p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Projects
                </p>
              </div>
            </div>
          </div>
          {/* FAQ */}
          <div className="lg:col-span-8 lg:pl-4">
            <ul className="space-y-4">
              {faqs.map((f, i) => {
                const isOpen = open === i;

                return (
                  <li key={f.q}>
                    <div
                      className={`
                        overflow-hidden
                        rounded-[22px]
                        border
                        transition-all
                        duration-300
                        ${
                          isOpen
                            ? "border-accent-deep/20 bg-background shadow-[0_15px_50px_rgba(0,0,0,0.06)]"
                            : "border-border bg-background hover:border-accent-deep/20"
                        }
                      `}
                    >
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="
                          flex
                          w-full
                          items-center
                          justify-between
                          gap-6
                          px-6
                          py-6
                          text-left
                        "
                      >
                        <div className="flex items-center gap-6">
                          <span className="text-[12px] text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </span>

                          <h3
                            className="
                              font-display
                              text-[18px]
md:text-[20px]
                              font-medium
                              leading-tight
                              
                            "
                          >
                            {f.q}
                          </h3>
                        </div>

                        <motion.div
                          animate={{
                            rotate: isOpen ? 45 : 0,
                          }}
                          transition={{
                            duration: 0.25,
                          }}
                          className="
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-surface
                            text-lg
                            shadow-sm
                          "
                        >
                          +
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{
                              height: 0,
                              opacity: 0,
                            }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.35,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="px-8 pb-8 pl-[68px]">
                              <p
                                className="
                                  max-w-2xl
                                  text-[12px]
                                  leading-7
                                  text-muted-foreground
                                "
                              >
                                {f.a}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* CTA */}
            <div
              className="
                mt-10
                rounded-[24px]
                border
                border-border
                bg-surface
                p-6
              "
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Still have questions?</p>

                  <h4 className="mt-1 font-display text-xl">Let's discuss your project.</h4>
                </div>

                <a
                  href="#contact"
                  className="
                    inline-flex
                    items-center
                    gap-3
                    rounded-full
                    bg-foreground
                    px-8
                    py-4
                    text-sm
                    text-background
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                  "
                >
                  Book a Discovery Call ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
