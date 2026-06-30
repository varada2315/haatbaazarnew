import { useState, useEffect } from "react";
import { Menu, X, Search, User } from "lucide-react";

const NAV = [
  { id: "home", label: "Home" },
  { id: "categories", label: "Products" },
  { id: "about", label: "Our Story" },
  { id: "contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#home" onClick={(e) => handleScroll(e, "home")} className="flex items-center">
          <img src="/logo.png" alt="The Haat Bazar Logo" className="h-12 sm:h-16 w-auto object-contain" />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-white/80">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => handleScroll(e, n.id)}
              className="nav-link hover:text-[#e85c1a] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <button className="text-white/80 hover:text-[#e85c1a] transition-colors p-1" aria-label="Search">
            <Search size={20} />
          </button>
          <button className="text-white/80 hover:text-[#e85c1a] transition-colors p-1" aria-label="Account">
            <User size={20} />
          </button>
          <a
            href="https://wa.me/917002211718"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-6 py-2.5 text-xs uppercase tracking-wider font-bold rounded-full bg-[#e85c1a] text-white hover:bg-[#ff7a3d] transition-colors shadow-sm"
          >
            Chat With Us
          </a>
        </div>

        <div className="flex md:hidden items-center gap-4">
          <button className="text-white/80 hover:text-[#e85c1a] p-1" aria-label="Search">
            <Search size={20} />
          </button>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="p-2 text-white"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      <div
        className={`md:hidden fixed inset-0 z-[60] transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[78%] max-w-xs bg-[#0a0a0a] border-l border-white/10 p-6 transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center">
              <img src="/logo.png" alt="The Haat Bazar Logo" className="h-8 w-auto object-contain" />
            </div>
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="text-white">
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col gap-5 text-base font-semibold text-white/90">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => handleScroll(e, n.id)}
                className="nav-link hover:text-[#e85c1a]"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="https://wa.me/917002211718"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex w-full justify-center px-5 py-3 text-xs uppercase tracking-wider font-bold rounded-full bg-[#e85c1a] text-white"
          >
            Chat on WhatsApp
          </a>
        </aside>
      </div>
    </header>
  );
}
