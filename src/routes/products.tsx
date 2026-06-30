import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { IMAGES } from "@/lib/stock-images";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products — The Haat Bazar | Grocery, Snacks, Beverages, Home" },
      { name: "description", content: "Browse our wide range of groceries, snacks & chocolates, beverages, and home & kitchen essentials. Best quality. Best price." },
      { property: "og:image", content: IMAGES.supermarketAisle },
    ],
  }),
  component: ProductsPage,
});

type Cat = "All" | "Grocery" | "Snacks & Chocolates" | "Beverages" | "Home & Kitchen" | "Baby Accessories" | "Baby Food" | "Baby Skin & Hair Care" | "Diapers & Wipes" | "School Stationery" | "Notebooks & Binders" | "Art & Craft Supplies" | "Bags & Geometry";

const PRODUCTS: { name: string; cat: Exclude<Cat, "All">; img: string }[] = [
  { name: "Premium Basmati Rice", cat: "Grocery", img: IMAGES.prodRice },
  { name: "Refined Cooking Oil", cat: "Grocery", img: IMAGES.prodOil },
  { name: "Mixed Indian Spices", cat: "Grocery", img: IMAGES.prodSpices },
  { name: "Assorted Biscuits", cat: "Snacks & Chocolates", img: IMAGES.prodBiscuits },
  { name: "Chocolate Selection", cat: "Snacks & Chocolates", img: IMAGES.prodChocolate },
  { name: "Snack Variety Box", cat: "Snacks & Chocolates", img: IMAGES.prodSnackBox },
  { name: "Instant Noodles", cat: "Snacks & Chocolates", img: IMAGES.prodNoodles },
  { name: "Premium Tea Leaves", cat: "Beverages", img: IMAGES.prodTea },
  { name: "Fresh Juice Range", cat: "Beverages", img: IMAGES.prodJuice },
  { name: "Mineral Water Pack", cat: "Beverages", img: IMAGES.prodWater },
  { name: "Stainless Utensil Set", cat: "Home & Kitchen", img: IMAGES.prodUtensil },
  { name: "Bath & Body Essentials", cat: "Home & Kitchen", img: IMAGES.prodSoap },
  
  // Baby Products
  { name: "Ergonomic Baby Carrier", cat: "Baby Accessories", img: "/baby_accessories.png" },
  { name: "Premium Foldable Stroller", cat: "Baby Accessories", img: "/baby_accessories.png" },
  { name: "Organic Wheat Cereal Box", cat: "Baby Food", img: "/baby_food.png" },
  { name: "Nutritious Milk Formula", cat: "Baby Food", img: "/baby_food.png" },
  { name: "Tear-Free Baby Shampoo", cat: "Baby Skin & Hair Care", img: "/baby_skin_hair.png" },
  { name: "Moisturizing Baby Lotion", cat: "Baby Skin & Hair Care", img: "/baby_skin_hair.png" },
  { name: "Ultra-Absorbent Diapers Pack", cat: "Diapers & Wipes", img: "/baby_diapers_wipes.png" },
  { name: "Soft Alcohol-Free Wipes Pack", cat: "Diapers & Wipes", img: "/baby_diapers_wipes.png" },

  // School Products
  { name: "Complete Stationery Box Set", cat: "School Stationery", img: "/school_stationery.png" },
  { name: "Safe Scissors & Glue Pack", cat: "School Stationery", img: "/school_stationery.png" },
  { name: "Durable Ruled Notebooks Pack", cat: "Notebooks & Binders", img: "/school_notebooks.png" },
  { name: "A4 Spiral Project Notebooks", cat: "Notebooks & Binders", img: "/school_notebooks.png" },
  { name: "Non-Toxic Watercolors Set", cat: "Art & Craft Supplies", img: "/school_art_craft.png" },
  { name: "Sparkly Glitter Glue Pack", cat: "Art & Craft Supplies", img: "/school_art_craft.png" },
  { name: "Lightweight Kids Backpack", cat: "Bags & Geometry", img: "/school_bags.png" },
  { name: "Complete Mathematical Set", cat: "Bags & Geometry", img: "/school_bags.png" },
];

const FILTERS: Cat[] = [
  "All",
  "Grocery",
  "Snacks & Chocolates",
  "Beverages",
  "Home & Kitchen",
  "Baby Accessories",
  "Baby Food",
  "Baby Skin & Hair Care",
  "Diapers & Wipes",
  "School Stationery",
  "Notebooks & Binders",
  "Art & Craft Supplies",
  "Bags & Geometry",
];

function ProductsPage() {
  const [active, setActive] = useState<Cat>("All");
  const visible = useMemo(
    () => (active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === active)),
    [active],
  );

  return (
    <>
      <section className="relative h-[40vh] min-h-[320px] w-full overflow-hidden flex items-center pt-20">
        <img src={IMAGES.marketplace} alt="Shop shelves" className="absolute inset-0 w-full h-full object-cover scale-110" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c2826]/90 via-[#1c2826]/75 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 reveal">
          <div className="text-xs uppercase font-extrabold tracking-widest text-[#ebb337]">Our Products</div>
          <h1 className="mt-3 font-display italic text-5xl sm:text-7xl font-black text-white">Everything you need</h1>
          <p className="mt-5 text-[#f4f1e8]/80 max-w-xl text-lg font-medium">All in one place. All at the best price.</p>
        </div>
      </section>

      <section className="py-16 bg-[#f4f1e8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center reveal">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-extrabold transition-all border ${
                  active === f
                    ? "bg-[#2e7471] text-white border-transparent shadow-lg shadow-teal-700/25"
                    : "bg-white text-[#1c2826]/70 border-[#1c2826]/10 hover:border-[#2e7471] hover:text-[#2e7471]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <article
                key={p.name}
                className="reveal card-lift group rounded-2xl overflow-hidden bg-white border border-[#1c2826]/5 shadow-sm"
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
              >
                <div className="relative h-60 overflow-hidden bg-[#fbf6ec]/30 flex items-center justify-center p-4">
                  <img src={p.img} alt={p.name} loading="lazy"
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2e7471] text-white text-[10px] uppercase font-bold tracking-widest">
                    {p.cat}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-black text-[#1c2826]">{p.name}</h3>
                  <p className="mt-1 text-xs text-[#1c2826]/60 font-semibold">Best quality. Best price.</p>
                  <a
                    href={`https://wa.me/917002211718?text=${encodeURIComponent(`Hi, I'm interested in ordering: ${p.name}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full justify-center items-center gap-2 px-5 py-3 rounded-full border-2 border-[#2e7471]/35 hover:bg-[#2e7471] hover:border-transparent text-[#2e7471] hover:text-white text-xs font-black uppercase tracking-wider transition-all"
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
