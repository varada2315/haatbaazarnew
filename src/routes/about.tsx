import { createFileRoute } from "@tanstack/react-router";
import { Star, Tag, Users } from "lucide-react";
import { IMAGES } from "@/lib/stock-images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About The Haat — Our Story in Bijni, Assam" },
      { name: "description", content: "Born from a vision to bridge urban and rural India. Learn the story behind The Haat Bazar in Bijni, Assam." },
      { property: "og:title", content: "About The Haat — Our Story" },
      { property: "og:image", content: IMAGES.ruralStreet },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden flex items-center">
        <img src={IMAGES.ruralStreet} alt="Rural India market street" className="absolute inset-0 w-full h-full object-cover scale-110" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 reveal">
          <div className="text-xs uppercase font-extrabold tracking-widest text-[#ebb337]">About Us</div>
          <h1 className="mt-3 font-display italic text-5xl sm:text-7xl font-black text-white">
            Our Story Begins in <span className="text-[#ebb337]">Bijni</span>
          </h1>
          <p className="mt-5 text-[#f4f1e8]/80 max-w-xl text-lg font-medium">
            A bold idea, a community to serve, and a single roof to do it all under.
          </p>
        </div>
      </section>

      <section className="py-24 bg-[#f4f1e8] text-[#1c2826]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-8">
          <div className="reveal p-10 rounded-2xl bg-white border-l-4 border-[#2e7471] shadow-sm">
            <div className="text-xs uppercase font-extrabold tracking-widest text-[#2e7471] mb-2">Our Mission</div>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-black">Make quality essentials accessible to every family in rural Assam.</h3>
            <p className="mt-4 text-[#1c2826]/75 leading-relaxed font-semibold text-sm">
              To deliver an honest, modern, and welcoming shopping experience — one where price, choice,
              and quality are never at odds.
            </p>
          </div>
          <div className="reveal p-10 rounded-2xl bg-white border-l-4 border-[#cc3e35] shadow-sm" style={{ transitionDelay: "120ms" }}>
            <div className="text-xs uppercase font-extrabold tracking-widest text-[#cc3e35] mb-2">Our Vision</div>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-black">A future where the gap between urban and rural retail disappears.</h3>
            <p className="mt-4 text-[#1c2826]/75 leading-relaxed font-semibold text-sm">
              To be the most trusted retail destination in the Chirang district — and an inspiration for
              what local commerce can become.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white text-[#1c2826] border-y border-[#1c2826]/5">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-7 text-base sm:text-lg leading-relaxed text-[#1c2826]/80 font-medium">
          <div className="text-center mb-12 reveal">
            <div className="text-xs uppercase font-extrabold tracking-widest text-[#2e7471] mb-2">Brand Story</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black text-[#1c2826]">
              From a town to a <em className="text-[#2e7471] not-italic font-black">whole-new chapter</em>
            </h2>
          </div>
          {[
            "The Haat began with a simple belief: the people of Bijni and the wider Chirang district deserve the same shopping experience as the residents of any big city. For too long, families had to travel hours — or settle for less — just to find the brands and products that make daily life a little easier.",
            "We set out to change that. We built a space that brings together the variety of an urban supermarket, the warmth of a neighbourhood shop, and the trust that comes from being run by people who live and breathe this community.",
            "Every shelf at The Haat is curated with care. Every price is set with fairness in mind. Every visit is meant to feel like coming home — but with a little more choice, a little more delight, and a lot more value.",
            "This is more than a store. It's a promise to our town: the city has come to you.",
          ].map((p, i) => (
            <p key={i} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>{p}</p>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#f4f1e8]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center reveal">
            <div className="text-xs uppercase font-extrabold tracking-widest text-[#2e7471] mb-2">Our Values</div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black text-[#1c2826]">What we stand for</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { Icon: Star, title: "Quality", desc: "Hand-picked products from trusted brands, with freshness you can taste and trust you can feel." },
              { Icon: Tag, title: "Affordability", desc: "Fair prices, every day. No hidden costs, no inflated tags — just honest value." },
              { Icon: Users, title: "Community", desc: "Built by locals, for locals. Every visit supports the people and families of Bijni." },
            ].map((v, i) => (
              <div key={v.title} className="reveal card-lift p-8 rounded-2xl bg-white border border-[#1c2826]/5 shadow-sm"
                style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="w-14 h-14 rounded-full border-2 border-[#2e7471] grid place-items-center text-[#2e7471] bg-[#2e7471]/10">
                  <v.Icon size={26} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-black text-[#1c2826]">{v.title}</h3>
                <p className="mt-3 text-[#1c2826]/75 leading-relaxed text-sm font-semibold">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
