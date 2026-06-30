import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Weekly Deals & Specials — The Haat Bazar" },
      { name: "description", content: "New offers every week at The Haat Bazar in Bijni. A special deal on every day of the week." },
    ],
  }),
  component: OffersPage,
});

const DAYS = [
  { day: "Monday Special", color: "from-orange-500 to-red-600", desc: "Kick off the week with surprise grocery discounts." },
  { day: "Tuesday Deal", color: "from-amber-400 to-orange-600", desc: "Snack & chocolate combos at unbeatable prices." },
  { day: "Wednesday Wow", color: "from-red-500 to-pink-600", desc: "Beverages & dairy — mid-week refreshment savings." },
  { day: "Thursday Treat", color: "from-yellow-400 to-orange-500", desc: "Home essentials marked down — refresh your kitchen." },
  { day: "Friday Frenzy", color: "from-orange-500 to-red-700", desc: "Weekend prep starts here. Big basket bundle offers." },
  { day: "Saturday Steals", color: "from-rose-500 to-orange-600", desc: "Family-day specials. Bring the whole household." },
  { day: "Sunday Surprise", color: "from-amber-500 to-red-500", desc: "Surprise pick of the day — fresh every Sunday morning." },
];

function OffersPage() {
  return (
    <>
      <section className="relative h-[45vh] min-h-[340px] w-full overflow-hidden flex items-center justify-center bg-[#2e7471] pt-20">
        {/* confetti */}
        {Array.from({ length: 28 }).map((_, i) => {
          const left = (i * 37) % 100;
          const delay = (i % 14) * 0.4;
          const dur = 4 + (i % 5);
          const col = i % 3 === 0 ? "#ebb337" : i % 3 === 1 ? "#cc3e35" : "#47988e";
          return (
            <span
              key={i}
              className="confetti"
              style={{ left: `${left}%`, background: col, animationDelay: `${delay}s`, animationDuration: `${dur}s` }}
            />
          );
        })}
        <div className="absolute -top-32 left-1/3 w-[520px] h-[520px] rounded-full bg-white/5 blur-3xl" />

        <div className="relative z-10 text-center max-w-3xl px-5 reveal">
          <div className="text-xs uppercase font-extrabold tracking-widest text-[#ebb337]">Limited-Time</div>
          <h1 className="mt-3 font-display italic text-5xl sm:text-7xl font-black text-white">
            Weekly Deals & <span className="text-[#ebb337]">Specials</span>
          </h1>
          <p className="mt-5 text-[#f4f1e8]/90 text-lg font-medium">A fresh reason to visit, every single day.</p>
        </div>
      </section>

      <section className="py-24 bg-[#f4f1e8]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-6">
          {DAYS.map((d, i) => (
            <div
              key={d.day}
              className="reveal shine card-lift relative rounded-2xl bg-white border border-[#1c2826]/5 p-8 overflow-hidden shadow-sm"
              style={{ transitionDelay: `${(i % 2) * 120}ms` }}
            >
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${d.color}`} />
              <div className="text-xs uppercase font-bold tracking-wider text-[#2e7471]">In Store Only</div>
              <h3 className="mt-3 font-display text-3xl font-black text-[#1c2826]">{d.day}</h3>
              <p className="mt-3 text-[#1c2826]/75 text-sm font-semibold leading-relaxed">{d.desc}</p>
              <p className="mt-5 text-xs text-[#1c2826]/50 font-bold italic">
                Visit us in store for today's surprise deal!
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-20 px-5 sm:px-8 text-center reveal">
          <h2 className="font-display italic text-4xl sm:text-5xl font-black text-[#1c2826]">
            Never miss a <span className="text-[#2e7471]">deal</span>
          </h2>
          <p className="mt-4 text-[#1c2826]/70 max-w-xl mx-auto font-medium">
            Drop us a message and we'll let you know what's hot in store this week.
          </p>
          <a
            href="https://wa.me/917002211718?text=Hi, tell me about this week's offers!"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex px-8 py-4 rounded-full bg-[#cc3e35] hover:bg-[#b83c31] text-[#f4f1e8] text-xs font-black uppercase tracking-wider transition-all hover:scale-105 shadow-md"
          >
            Message Us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
