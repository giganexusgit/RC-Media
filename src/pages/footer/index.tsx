import Logo from "../../assets/logo.png";
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaBehance, // Placeholder for Behance
} from "react-icons/fa6";

export function Footer() {
const footerSections = [
  {
    title: "Studio",
    links: ["Work", "Services", "About", "Journal"],
  },
  {
    title: "Services",
    links: ["Brand Strategy", "Digital Marketing", "Creative Production"],
  },
  {
  title: "Contact",
  links: [
    {
      label: "rcmedia@gmail.com",
      href: "mailto:rcmedia@gmail.com",
    },
    {
      label: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      label:
        "Room No - 20, Prince Park PMGP Colony, B-Wing Near Maharashtra Nature Park Sion Dharavi Mumbai, Maharashtra 400017",
      href: "https://maps.google.com/?q=Room No - 20, Prince Park PMGP Colony, B-Wing Near Maharashtra Nature Park Sion Dharavi Mumbai, Maharashtra 400017",
    },
  ],
},
  {
    title: "Social",
    links: [
      {
        label: "Instagram",
        icon: FaInstagram,
        href: "https://instagram.com",
      },
      {
        label: "LinkedIn",
        icon: FaLinkedin,
        href: "https://linkedin.com",
      },
      {
        label: "YouTube",
        icon: FaYoutube,
        href: "https://youtube.com",
      },
      {
        label: "Behance",
        icon: FaBehance, // Lucide doesn't have a Behance icon
        href: "https://behance.net",
      },
    ],
  },
];  return (
    <footer className="relative overflow-hidden bg-[#050505] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(123,160,133,0.08),transparent_45%)]" />
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-accent-deep/5 blur-[140px]" />

      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-5">
            <a href="#" data-cursor="Home" className="inline-flex items-center">
              <img src={Logo} alt="RC Media" className="w-[95px]" />
            </a>

            <h2
              className="
    mt-8
    max-w-md
    font-display
    text-[38px]
    md:text-[54px]
    font-medium
    leading-[0.95]
    tracking-tight
  "
            >
              <span className="text-white/90">
                Building brands
                <br />
                through
              </span>
              <br />
              <span className="italic text-accent">cinematic storytelling.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[14px] leading-7 text-white/60">
              Creative production, social content, photography and films built for ambitious brands
              that want lasting impact.
            </p>

            {/* Stats */}
            <div className="mt-8 flex gap-8">
              <div>
                <p className="font-display text-xl font-medium">650+</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/35">
                  Projects
                </p>
              </div>

              <div>
                <p className="font-display text-xl font-medium">75+</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/35">
                  Clients
                </p>
              </div>

              <div>
                <p className="font-display text2xl font-medium">03+</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/35">Years</p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
  {footerSections.map((section) => (
    <div key={section.title}>
      <p className="text-[11px] uppercase tracking-[0.25em] text-white/35">
        {section.title}
      </p>

      <ul className="mt-5 space-y-3">
        {section.links.map((link, index) => (
  <li key={index}>
    {typeof link === "string" ? (
      // Studio & Services links
      <a
        href="#services"
        className="inline-block text-[14px] text-white/70 transition-all duration-300 hover:text-accent hover:translate-x-1"
      >
        {link}
      </a>
    ) : (
      // Contact & Social links
      <a
        href={link.href}  
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="inline-flex items-center gap-2 text-[14px] text-white/70 transition-all duration-300 hover:text-accent hover:translate-x-1"
      >
        {"icon" in link && link.icon && (
          <link.icon size={16} />
        )}

        <span>{link.label}</span>
      </a>
    )}
  </li>
))}
      </ul>
    </div>
  ))}
</div>

            {/* Premium CTA */}
            <div
              className="
                mt-12
                relative
                overflow-hidden
                rounded-[28px]
                border
                border-white/15
                bg-white/[0.05]
                p-6
                md:p-8
              "
            >
              <div className="absolute right-0 top-0 h-full w-[40%] bg-gradient-to-l from-accent/10 to-transparent" />

              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-white/35">
                    Ready to start?
                  </p>

                  <h3
                    className="
    mt-3
    max-w-md
    font-display
    text-[24px]
    font-medium
    leading-[1.15]
    text-white
    md:text-[30px]
  "
                  >
                    Let's create something
                    <br />
                    memorable together.
                  </h3>
                </div>

                <a
                  href="#cta"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-4
                    rounded-full
                    bg-white
                    px-6
                    py-3.5
                    text-[14px]
                    font-medium
                    text-black
                    transition-all
                    duration-500
                    hover:scale-[1.02]
                  "
                >
                  Start a Project
                  <span
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  >
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="
            mt-5
            flex
            flex-col
            gap-5
            border-t
            border-white/10
            pt-8
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-white/35">
            © {new Date().getFullYear()} RC MEDIA · ALL RIGHTS RESERVED
          </p>

          <div className="flex gap-8">
            <a
              href="/legal/privacy-policy"
              className="text-[11px] uppercase tracking-[0.25em] text-white/35 hover:text-white"
            >
              Privacy
            </a>

            <a
              href="/legal/terms-of-service"
              className="text-[11px] uppercase tracking-[0.25em] text-white/35 hover:text-white"
            >
              Terms
            </a>

            <a
              href="/legal/cookie-policy"
              className="text-[11px] uppercase tracking-[0.25em] text-white/35 hover:text-white"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
