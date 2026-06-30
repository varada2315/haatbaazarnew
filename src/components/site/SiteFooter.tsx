import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Mail, Facebook, Clock } from "lucide-react";

export function SiteFooter() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <footer className="relative bg-[#0a0a0a] text-white/90 pt-20 pb-8 mt-24 border-t border-white/5">
      {/* Top Paint Brush Mask */}
      <div className="absolute top-0 inset-x-0 -translate-y-[95%] pointer-events-none select-none h-14 w-full overflow-hidden">
        <svg viewBox="0 0 1440 60" className="w-full h-full fill-[#0a0a0a]" preserveAspectRatio="none">
          <path d="M0,60 L0,35 C90,20 180,60 270,35 C360,10 450,55 540,30 C630,5 720,40 810,25 C900,10 990,45 1080,30 C1170,15 1260,50 1350,30 C1410,20 1420,40 1440,35 L1440,60 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center">
              <img src="/logo.png" alt="The Haat Bazar Logo" className="h-16 sm:h-20 w-auto object-contain" />
            </div>
            <p className="mt-4 text-white/60 max-w-sm leading-relaxed text-sm">
              We bring the urban shopping experience of city to a small rural town. All kinds of goods under one roof and best quality at best prices.
            </p>
            <div className="mt-6 space-y-2 text-sm text-white/70">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="text-[#e85c1a] mt-0.5 shrink-0" />
                <span>
                  K D Market Complex, Main Bazar, Bijni, Chirang — 783 390, Assam<br />
                  <span className="text-xs text-white/40 font-semibold">GST No: 18AHLPA3854G1ZD</span>
                </span>
              </p>
              <p className="flex items-center gap-2 text-[#cc1f1f] font-extrabold">
                <Clock size={16} className="shrink-0" />
                <span>Closed Every Friday</span>
              </p>
              <a href="tel:+917002211718" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={16} className="text-[#e85c1a]" />
                +91 70022 11718
              </a>
              <a href="mailto:thehaatbazar@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={16} className="text-[#e85c1a]" />
                thehaatbazar@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 font-sans text-xs uppercase tracking-widest text-[#e85c1a]">
              Explore
            </h4>
            <ul className="space-y-2 text-white/70 text-sm font-medium">
              <li><a href="#home" onClick={(e) => handleScroll(e, "home")} className="hover:text-[#e85c1a] transition-colors">Home</a></li>
              <li><a href="#about" onClick={(e) => handleScroll(e, "about")} className="hover:text-[#e85c1a] transition-colors">Our Story</a></li>
              <li><a href="#categories" onClick={(e) => handleScroll(e, "categories")} className="hover:text-[#e85c1a] transition-colors">Products</a></li>
              <li><a href="#contact" onClick={(e) => handleScroll(e, "contact")} className="hover:text-[#e85c1a] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 font-sans text-xs uppercase tracking-widest text-[#e85c1a]">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/thehaatbazar?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-[#e85c1a] hover:text-white hover:border-transparent transition-colors text-sm w-fit"
              >
                <Instagram size={16} />
                @thehaatbazar
              </a>
              <a
                href="https://www.facebook.com/thehaatbazar/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-[#e85c1a] hover:text-white hover:border-transparent transition-colors text-sm w-fit"
              >
                <Facebook size={16} />
                thehaatbazar
              </a>
            </div>
            <div className="mt-6 text-sm space-y-2">
              <Link to="/terms" className="block text-white/55 hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/privacy" className="block text-white/55 hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-xs text-white/40 flex flex-col sm:flex-row justify-between gap-3">
          <p>© 2026 The Haat. All rights reserved.</p>
          <p>Made with <span className="text-[#cc1f1f]">❤</span> for rural communities</p>
        </div>
      </div>
    </footer>
  );
}
