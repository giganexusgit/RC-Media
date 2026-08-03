import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from '../../assets/logo.png'
import { Link, useLocation } from "react-router-dom";
import { blogData } from "../../../data/blogData";


const blogHref = blogData.length > 0 ? `/blog/${blogData[0].slug}` : "/blog";

const links = [
  { label: "Work", href: "/work", type: "route" },
  { label: "Blogs", href: blogHref, type: "route" },
  { label: "Services", href: "/#services", type: "home" },
  { label: "Story", href: "/#story", type: "home" },
  { label: "Impact", href: "/#impact", type: "home" },
  { label: "Contact", href: "/#cta", type: "home" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  const location = useLocation();

  const handleLogoClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
};
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b border-border ${scrolled ? "backdrop-blur-md bg-background/70" : ""
          }`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          {/* <a href="#" data-cursor="Home" className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-green-gradient">
              <span className="h-1.5 w-1.5 rounded-full bg-background" />
            </span>
            <span className="font-display text-[15px] font-medium tracking-tight">Aevummmm</span>
            <span className="ml-1 hidden text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">Studio</span>
          </a> */}
<Link
  to="/"
  onClick={handleLogoClick}
  data-cursor="Home"
  className="flex items-center gap-2"
>
  <img src={Logo} alt="Logo" className="w-[50px]" />
</Link>


<nav className="hidden items-center gap-9 md:flex">
  {links.map((l) => (
    <Link
      key={l.href}
      to={l.href}
      data-cursor="View"
      className="
        group relative text-[13px]
        text-foreground/70
        transition hover:text-foreground
      "
    >
      {l.label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-deep transition-all duration-300 group-hover:w-full" />
    </Link>
  ))}
</nav>

          <div className="flex items-center gap-3">
            <a href="#cta" data-cursor="Start"
              className="hidden rounded-full bg-foreground px-4 py-2 text-[12px] font-medium text-background transition hover:bg-foreground/85 md:inline-flex">
              Start a project
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-px w-full bg-foreground transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute left-0 bottom-0 h-px w-full bg-foreground transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-x flex h-full flex-col justify-center gap-2 pt-20">
              {links.map((l, i) => (
                <motion.div
      key={l.href}
      initial={{ y: 30, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        transition: {
          delay: 0.1 + i * 0.06,
          duration: 0.5,
        },
      }}
    >
      <Link
        to={l.href}
        onClick={() => setOpen(false)}
        className="block border-b border-border py-5 font-display text-3xl tracking-tight"
      >
        {l.label}
      </Link>
    </motion.div>
              ))}
              <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">hello@aevum.studio</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
