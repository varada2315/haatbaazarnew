import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact The Haat Bazar — Bijni, Assam" },
      { name: "description", content: "Visit, call, or message The Haat Bazar in Bijni, Assam. We'd love to hear from you." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "Customer"}`);
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\n\n${form.message}`);
    window.location.href = `mailto:thehaatbazar@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="pt-32 pb-12 bg-[#2e7471] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 reveal text-center">
          <div className="text-xs uppercase font-extrabold tracking-widest text-[#ebb337]">Get in Touch</div>
          <h1 className="mt-3 font-display italic text-5xl sm:text-7xl font-black text-white">
            Let's <span className="text-[#ebb337]">talk</span>
          </h1>
          <p className="mt-4 text-[#f4f1e8]/85 max-w-xl mx-auto font-medium">
            Questions, special orders, partnerships — drop us a line.
          </p>
        </div>
      </section>

      <section className="py-24 bg-[#f4f1e8] text-[#1c2826]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10">
          <div className="reveal-left space-y-5">
            <div className="p-7 rounded-2xl bg-white border border-[#1c2826]/5 card-lift shadow-sm">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-[#2e7471]/10 text-[#2e7471] shrink-0">
                  <MapPin size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#1c2826]/55 font-bold">Visit Us</div>
                  <p className="mt-1 text-[#1c2826] font-semibold leading-relaxed">
                    The Haat, K D Market Complex,<br />
                    Main Bazar, Bijni, Chirang — 783 390,<br />Assam, India
                  </p>
                </div>
              </div>
            </div>

            <a href="tel:+917002211718" className="block p-7 rounded-2xl bg-white border border-[#1c2826]/5 card-lift shadow-sm">
              <div className="flex items-center gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-[#2e7471]/10 text-[#2e7471]">
                  <Phone size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#1c2826]/55 font-bold">Call Us</div>
                  <div className="mt-1 text-[#1c2826] text-lg font-black">+91 70022 11718</div>
                </div>
              </div>
            </a>

            <a href="mailto:thehaatbazar@gmail.com" className="block p-7 rounded-2xl bg-white border border-[#1c2826]/5 card-lift shadow-sm">
              <div className="flex items-center gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-[#2e7471]/10 text-[#2e7471]">
                  <Mail size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#1c2826]/55 font-bold">Email Us</div>
                  <div className="mt-1 text-[#1c2826] text-lg font-black">thehaatbazar@gmail.com</div>
                </div>
              </div>
            </a>

            <a href="https://www.instagram.com/thehaatbazar" target="_blank" rel="noreferrer" className="block p-7 rounded-2xl bg-white border border-[#1c2826]/5 card-lift shadow-sm">
              <div className="flex items-center gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-[#2e7471]/10 text-[#2e7471]">
                  <Instagram size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#1c2826]/55 font-bold">Follow Us</div>
                  <div className="mt-1 text-[#1c2826] text-lg font-black">@weathersnack</div>
                </div>
              </div>
            </a>

            <a
              href="https://www.google.com/maps/search/The+Haat+Bijni+Assam"
              target="_blank"
              rel="noreferrer"
              className="block p-7 rounded-2xl border border-dashed border-[#2e7471]/40 bg-[#2e7471]/5 hover:bg-[#2e7471]/10 transition-colors"
            >
              <div className="text-[#2e7471] font-black uppercase text-xs tracking-wider">Find us on Google Maps →</div>
              <div className="text-xs text-[#1c2826]/60 mt-1 font-semibold">Open directions in a new tab</div>
            </a>
          </div>

          <form onSubmit={onSubmit} className="reveal-right p-8 sm:p-10 rounded-2xl bg-white border border-[#1c2826]/5 shadow-sm">
            <div className="text-xs uppercase font-extrabold tracking-widest text-[#2e7471]">Send a Message</div>
            <h2 className="mt-2 font-display text-3xl font-black text-[#1c2826]">We'd love to hear from you</h2>

            <div className="mt-6 space-y-4">
              {[
                { id: "name", label: "Your Name", type: "text" },
                { id: "phone", label: "Phone", type: "tel" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="text-[10px] uppercase tracking-widest text-[#1c2826]/65 font-bold">{f.label}</label>
                  <input
                    type={f.type}
                    required
                    value={(form as any)[f.id]}
                    onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                    className="mt-2 w-full bg-[#f4f1e8]/50 border border-[#1c2826]/10 rounded-lg px-4 py-3 text-[#1c2826] focus:border-[#2e7471] outline-none transition-colors font-medium text-sm"
                  />
                </div>
              ))}
              <div>
                <label className="text-[10px] uppercase tracking-widest text-[#1c2826]/65 font-bold">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full bg-[#f4f1e8]/50 border border-[#1c2826]/10 rounded-lg px-4 py-3 text-[#1c2826] focus:border-[#2e7471] outline-none transition-colors resize-none font-medium text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 px-7 py-3.5 rounded-full bg-[#2e7471] hover:bg-[#18635c] text-white text-xs font-black uppercase tracking-wider transition-all hover:scale-[1.02] shadow-sm cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-10 reveal">
          <div className="rounded-2xl overflow-hidden border border-[#1c2826]/5 h-[380px] shadow-sm">
            <iframe
              title="Map of Bijni, Assam"
              src="https://www.google.com/maps?q=Bijni,+Assam&output=embed"
              className="w-full h-full grayscale-[20%]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
