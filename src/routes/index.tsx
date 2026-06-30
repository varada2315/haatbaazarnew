import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook, Star, Tag, Users, Clock } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Haat Bazar — One Stop Shop For All | Bijni, Assam" },
      { name: "description", content: "Discover the urban haven in the heart of the countryside at The Haat Bazar, Bijni, Assam. Grocery, biscuits, snacks, beverages, home & kitchen under one roof." },
    ],
  }),
  component: Home,
});
const CATEGORIES_DATA = {
  grocery_staple: {
    title: "Grocery & Staples",
    icon: "🌾",
    items: [
      { title: "Atta & Flours", img: "/grocery_atta_flours.png", subs: ["Aashirvaad Whole Wheat Atta", "Fortune Premium Besan", "Maida, Suji & Rice Flour"] },
      { title: "Pulses", img: "/grocery_pulses.png", subs: ["Premium Toor Dal & Chana Dal", "Moong Dal & Urad Dal", "Kabuli Chana & Rajma"] },
      { title: "Edible Oil", img: "/grocery_edible_oil.png", subs: ["Engine Kachi Ghani Mustard Oil", "Patanjali Sarso Oil Packets", "Fortune Soyabean & Sunflower Oil"] },
      { title: "Ghee & Vanaspati", img: "/grocery_ghee_vanaspati.png", subs: ["Anik Pure Cow Ghee Tins", "Patanjali Cow's Ghee Boxes", "Vegetable Ghee & Vanaspati"] },
      { title: "Dry Fruits & Nuts", img: "/grocery_dry_fruits_nuts.png", subs: ["Premium Cashews & Almonds", "Walnuts & Pistachios", "Mixed Dry Fruit Assortments"] },
      { title: "Rice & Grains", img: "/grocery_rice_grains.png", subs: ["Fortune Biryani Basmati Rice", "Rajdhani Poha & Flakes", "Nutrela Soya Chunks"] },
      { title: "Salt & Sugar", img: "/grocery_salt_sugar.png", subs: ["Tata Iodized Salt", "Patanjali Bura Sugar", "Refined White Sugar"] },
      { title: "Spices", img: "/grocery_spices.png", subs: ["Turmeric & Chilli Powder", "Coriander & Cumin Powder", "Whole Garam Masalas"] },
    ]
  },
  breakfast_dairy: {
    title: "Breakfast & Dairy",
    icon: "🥛",
    items: [
      { title: "Breakfast Cereal", img: "/breakfast_cereal.png", subs: ["Kellogg's Corn Flakes", "Horlicks Oats Packets", "Muesli & Granola Bowls"] },
      { title: "Paneer", img: "/breakfast_paneer.png", subs: ["Amul Fresh Malai Paneer", "Paneer Blocks & Cubes", "Frozen & Sterilised Paneer"] },
      { title: "Milk Products", img: "/breakfast_milk_products.png", subs: ["Amul Mithai Mate Condensed Milk", "Nestle EveryDay Dairy Whitener", "Milk Powders & Tea Mixes"] },
      { title: "Butter & Cheese", img: "/breakfast_butter_cheese.png", subs: ["Sundrop Crunchy Peanut Butter", "Peanut Butter with Grape Jelly", "Table Butter & Cheese Spreads"] },
      { title: "Honey & Spreads", img: "/breakfast_honey_spreads.png", subs: ["Patanjali Pure Honey", "Annapurna Pineapple Jam", "Mixed Fruit Jams & Marmalades"] },
    ]
  },
  biscuits_snacks: {
    title: "Biscuits, Snacks & Chocolates",
    icon: "🍪",
    items: [
      { title: "Biscuits & Cookies", img: "/snacks_biscuits_cookies.png", subs: ["Britannia NutriChoice Digestive", "Unibic Choco Ripple Cookies", "Cashew & Butter Cookies"] },
      { title: "Chips & Crisps", img: "/snacks_chips_crisps.png", subs: ["Pringles Potato Crisps", "Bingo! Salted Chips", "Spicy Namkeens & Bhujia"] },
      { title: "Chocolates", img: "/snacks_chocolates.png", subs: ["Cadbury Dairy Milk Silk", "Nestle KitKat Wafer Bars", "Ferrero Rocher Box Pack"] },
      { title: "Papad & Fryums", img: "/snacks_papad_fryums.png", subs: ["Sri Jain Masala Papad", "Jain Crunchy Papad", "Fryums & Corn Snacks"] },
    ]
  },
  noodles_instant: {
    title: "Noodles, Sauce & Instant Food",
    icon: "🍜",
    items: [
      { title: "Noodles & Vermicelli", img: "/noodles_vermicelli.png", subs: ["Maggi 2-Min Noodles", "Bambino Vermicelli", "Hakka & Cup Noodles"] },
      { title: "Pasta & Soups", img: "/noodles_pasta_soups.png", subs: ["Maggi Pazzta & Macaroni", "Tomato & Sweet Corn Soups", "Instant Hot Soups"] },
      { title: "Readymade Meals", img: "/noodles_readymade_meals.png", subs: ["Gits Dhoka & Idli Mixes", "Act II Instant Popcorn", "Ready-to-Eat Curries & Rice"] },
      { title: "Pickles & Chutney", img: "/noodles_pickles_chutney.png", subs: ["Mother's Mango Pickle", "Nilon's Green Chilli Pickle", "Mixed Veg Pickles & Chutneys"] },
      { title: "Baking & Dessert", img: "/noodles_baking_dessert.png", subs: ["Hershey's Chocolate Syrup", "Dark Compound Chocolate", "Baking Cocoa & Vanilla Essence"] },
    ]
  },
  food_bev: {
    title: "Food & Beverages",
    icon: "🥤",
    items: [
      { title: "Juices & Drinks", img: "/beverages_juices_drinks.png", subs: ["Real Fruit Power Juices", "Pepsi & Soft Drinks", "Paper Boat Alphonso Aam"] },
      { title: "Tea & Coffee", img: "/beverages_tea_coffee.png", subs: ["Lipton Green Tea", "Nescafe Classic Coffee", "Premium Assam Milk Tea"] },
      { title: "Health Drinks", img: "/beverages_health_drinks.png", subs: ["Horlicks Malt Nutrition", "Dabur Glucose-D", "Energy & Cocoa Powders"] },
      { title: "Milk Drinks", img: "/beverages_milk_drinks.png", subs: ["Amul Kool Café & Milkshakes", "Amul Mango Lassi", "Flavored Milk Drinks"] },
      { title: "Syrups", img: "/beverages_syrups.png", subs: ["Ganesh Kesaria Thandai", "Ganesh Khus & Rose Syrups", "Fruit Sharbats & Concentrates"] },
    ]
  },
  fresh_frozen: {
    title: "Fresh & Frozen Food",
    icon: "❄",
    items: [
      { title: "Icecream & Deserts", img: "/frozen_icecream_desserts.png", subs: ["Kwality Wall's Vanilla Tubs", "Cornetto Ice Cream Cones", "Choco Bars & Cassattas"] },
      { title: "Frozen & Canned", img: "/frozen_canned.png", subs: ["Safal Frozen Green Peas", "Amul Malai Paneer Tins", "Canned Fruits & Vegetables"] },
    ]
  },
  baby: {
    title: "Baby & Kids",
    icon: "👶",
    items: [
      { title: "Baby Food", img: "/baby_food.png", subs: ["Nestle Cerelac Cereals", "Easum Baby Food Cereals", "Organic Purees & Formulas"] },
      { title: "Diaper & Wipes", img: "/baby_diapers_wipes.png", subs: ["Pampers Baby Dry Pants", "Johnson's Baby Wipes", "MamyPoko Pants & Diapers"] },
      { title: "Skin & Hair Care", img: "/baby_skin_hair.png", subs: ["Johnson's Baby Shampoos", "Johnson's Baby Lotion", "Himalaya & Dabur Baby Oils"] },
      { title: "Baby Accessories", img: "/baby_accessories.png", subs: ["BPA-Free Water Bottles", "Baby Laundry Detergents", "Baby Strollers & Carriers"] },
      { title: "Kids Game & Toys", img: "/baby_toys_games.png", subs: ["Cricket Bat & Stumps Sets", "Helicopter & Action Toys", "Board Games & Puzzles"] },
    ]
  },
  personal: {
    title: "Personal Care",
    icon: "🧴",
    items: [
      { title: "Hair Care", img: "/personal_hair_care.png", subs: ["Head & Shoulders Shampoos", "Clear Cool Sport Men", "L'Oreal Casting Crème Gloss"] },
      { title: "Skin Care", img: "/personal_skin_care.png", subs: ["Lakme Sun Expert Lotion", "Lotus WhiteGlow Gel Creme", "Moisturizers & Body Lotions"] },
      { title: "Oral Care", img: "/personal_oral_care.png", subs: ["Colgate Vedshakti Toothpaste", "Listerine Cool Mint Mouthwash", "Pepsodent Toothbrushes"] },
      { title: "Mens Grooming", img: "/personal_mens_grooming.png", subs: ["Gillette Shaving Foams", "Gillette Fusion Razors", "Aftershaves & Beard Care"] },
      { title: "Health & Wellness", img: "/personal_health_wellness.png", subs: ["Dettol Antiseptic Liquid", "Vicks VapoRub Jars", "First Aid & Wellness Needs"] },
      { title: "Bath & Body", img: "/personal_bath_body.png", subs: ["Lux Velvet Body Wash", "Dettol Liquid Handwash", "Fiama Di Wills Gel Bars"] },
      { title: "Cosmetics", img: "/personal_cosmetics.png", subs: ["Nivea Lip Balms", "Pushp Henna Packs", "Hair Dyes & Lip Care"] },
      { title: "Face Care", img: "/personal_face_care.png", subs: ["Cinthol Shave + Face Wash", "Clean & Clear Face Wash", "Scrubs & Foaming Washes"] },
      { title: "Feminine Hygiene", img: "/personal_feminine_hygiene.png", subs: ["Stayfree Secure Sanitary Pads", "Gillette Venus Razors", "Intimate & Female Care"] },
    ]
  },
  home_kitchen: {
    title: "Home & Kitchen",
    icon: "🍳",
    items: [
      { title: "Dining & Serving", img: "/kitchen_dining_serving.png", subs: ["Treo Glass Containers", "Melamine Dining Plates", "Casseroles & Serving Sets"] },
      { title: "Cookware", img: "/kitchen_cookware.png", subs: ["Stainless Steel Cookers", "Non-Stick Kadai with Lid", "Steel Handis & Frypans"] },
      { title: "Bathroom Essential", img: "/kitchen_bathroom_essential.png", subs: ["Soap Trays & Dispensers", "Toilet Cleaning Brushes", "Bathroom Corner Organizers"] },
      { title: "Cleaning Equipments", img: "/kitchen_cleaning_equipment.png", subs: ["Spin Mop & Bucket Sets", "Floor Brooms & Wipers", "Dustpans & Cleaning Cloths"] },
      { title: "Kitchen Utilities", img: "/kitchen_tools_2.png", subs: ["Steel Oil Dispensers", "Steel Mortar & Pestle", "Storage Spice Jars"] },
    ]
  },
  household: {
    title: "Household Items",
    icon: "🧹",
    items: [
      { title: "Pooja Needs", img: "/household_pooja_needs.jpg", subs: ["Agarbatti & Dhoop Sticks", "Pure Pooja Ghee & Oils", "Camphor, Matchboxes & Diya"] },
      { title: "Laundry Detergent", img: "/household_laundry.png", subs: ["Surf Excel & Rin Powders", "Sunlight & Rin Bars", "Comfort & Ezee Liquids"] },
      { title: "Air Fresheners", img: "/household_air_freshners.png", subs: ["Odonil Room Sprays", "Godrej Aer Pocket Fresheners", "Camphor Cones & Fragrances"] },
      { title: "Repellents", img: "/household_repellents_2.png", subs: ["HIT Insect & Mosquito Sprays", "Good Knight Liquid & Cards", "Krazy Ratmaar & Rat Killers"] },
      { title: "Dishwasher", img: "/household_dishwasher.png", subs: ["Vim Liquid & Gel", "Patanjali Dishwash Bars", "Dishwashing Tubs & Scrubs"] },
      { title: "Disposables", img: "/household_disposables.png", subs: ["Royal Paper Cups & Napkins", "Royal Plus Toilet Rolls", "Kitchen Rolls & Tissues"] },
      { title: "Cleaners", img: "/household_cleaners.png", subs: ["Harpic Toilet Cleaner", "Lizol Floor Cleaner", "Bathroom & Surface Sprays"] },
    ]
  }
} as const;

function Home() {
  const [activeTab, setActiveTab] = useState<keyof typeof CATEGORIES_DATA>("grocery_staple");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [offerSlide, setOfferSlide] = useState(0);

  // Slider banners data matching the newly uploaded banner images
  const SLIDES = [
    "/hero_banner_1.png",
    "/hero_banner_2.jpg",
    "/hero_banner_3.jpg",
    "/hero_banner_4.jpg",
    "/hero_banner_5.jpg",
    "/hero_banner_6.jpg",
    "/hero_banner_7.jpg",
    "/hero_banner_8.jpg",
    "/hero_banner_9.jpg",
  ];

  const OFFER_SLIDES = [
    "/offer_sunday.jpg",
    "/offer_wednesday.jpg",
    "/offer_thursday.jpg",
    "/offer_smartcard.png",
  ];

  // Auto-slide effect for hero banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Auto-slide effect for weekly specials
  useEffect(() => {
    const timer = setInterval(() => {
      setOfferSlide((prev) => (prev + 1) % OFFER_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "Customer"}`);
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\n\n${form.message}`);
    window.location.href = `mailto:thehaatbazar@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div id="home" className="pt-20 bg-[#0a0a0a] text-white/90 min-h-screen overflow-x-hidden font-sans scroll-mt-20">
      
      {/* 1. HERO SLIDER BANNER CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8 relative">
        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[1024/377] w-full bg-[#141414] transition-all duration-700">
          <div className="w-full h-full relative z-20">
            <img
              src={SLIDES[currentSlide]}
              alt={`Hero Banner ${currentSlide + 1}`}
              className="w-full h-full object-fill hover:scale-[1.01] transition-transform duration-500 rounded-2xl sm:rounded-[2.5rem]"
            />
          </div>
        </div>

        {/* Slide navigation controls */}
        <button
          onClick={prevSlide}
          className="absolute left-6 sm:left-10 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#141414]/80 hover:bg-[#141414] text-white border border-white/10 flex items-center justify-center shadow-md hover:scale-110 transition-all z-30 cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#141414]/80 hover:bg-[#141414] text-white border border-white/10 flex items-center justify-center shadow-md hover:scale-110 transition-all z-30 cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight size={18} />
        </button>

        {/* Dots indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all cursor-pointer ${
                currentSlide === index ? "bg-[#e85c1a] w-5 sm:w-6" : "bg-white/20"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. METADATA RIBBON */}
      <section className="py-2 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-8 sm:gap-14 py-4 text-xs sm:text-sm font-extrabold text-[#e85c1a] tracking-widest uppercase">
          <span className="flex items-center gap-2"><span className="text-base text-[#cc1f1f]">✔</span> Best Quality</span>
          <span className="flex items-center gap-2"><span className="text-base text-[#cc1f1f]">✔</span> Best Rates</span>
          <span className="flex items-center gap-2"><span className="text-base text-[#cc1f1f]">✔</span> Urban Shopping</span>
          <span className="flex items-center gap-2"><span className="text-base text-[#cc1f1f]">✔</span> Under One Roof</span>
        </div>
      </section>

      {/* 3. WEEKLY SPECIALS & OFFERS SECTION (Moved to just below Home / Metadata Ribbon) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="bg-[#141414] rounded-[2.5rem] p-6 sm:p-10 md:p-16 shadow-sm border border-white/5">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#ebb337] block">Exclusive Savings</span>
                <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-tight">
                  Weekly Specials & Offers
                </h2>
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-semibold max-w-lg">
                Enjoy a special offer on each day of Every Week! We bring unmatched value, premium quality, and the best rates to the heart of rural India. Check in-store daily or chat with our care team to discover today's highlighted deals.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="https://wa.me/917002211718"
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-3.5 rounded-full bg-[#e85c1a] text-white text-xs font-black uppercase tracking-wider hover:bg-[#ff7a3d] transition-colors shadow-md cursor-pointer"
                >
                  Chat to Order
                </a>
              </div>
            </div>

            {/* Right Image (Slider of 4 Offers) */}
            <div className="md:col-span-5 flex flex-col justify-center items-center">
              <div className="relative w-full max-w-[340px] aspect-square rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-[#0a0a0a]">
                <img
                  src={OFFER_SLIDES[offerSlide]}
                  alt="Weekly Specials Offer"
                  className="w-full h-full object-cover transition-all duration-700 animate-fade-in"
                />
                
                {/* Dots indicators overlayed at the bottom */}
                <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5 z-30">
                  {OFFER_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setOfferSlide(idx)}
                      className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                        offerSlide === idx ? "bg-[#e85c1a] w-4" : "bg-white/45 hover:bg-white/80"
                      }`}
                      aria-label={`Go to offer slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ALL CATEGORIES & SUB-CATEGORIES SECTION */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-8 py-24 scroll-mt-20">
        
        <div className="flex flex-col items-center mb-16 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#e85c1a]">Departments</span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white text-center">
            Everything Under One Roof
          </h2>
          <div className="w-12 h-1 bg-[#cc1f1f] mx-auto mt-2" />
          
          {/* Switcher Tab Buttons with swipeable scroll on mobile */}
          <div className="flex flex-row overflow-x-auto max-w-full pb-2 md:pb-0 md:flex-wrap md:justify-center bg-[#141414] p-1.5 rounded-3xl sm:rounded-full border border-white/5 shadow-sm mt-6 gap-1 relative z-20 scrollbar-none whitespace-nowrap">
            {(Object.keys(CATEGORIES_DATA) as Array<keyof typeof CATEGORIES_DATA>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 ${
                  activeTab === key
                    ? "bg-[#e85c1a] text-white shadow-sm"
                    : "text-white/60 hover:text-[#e85c1a]"
                }`}
              >
                {CATEGORIES_DATA[key].icon} {CATEGORIES_DATA[key].title}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Category Card Grid using Configured Array */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {CATEGORIES_DATA[activeTab].items.map((card, idx) => (
            <div key={idx} className="flex flex-col items-center group">
              <div className="bg-gradient-to-br from-[#e85c1a] to-[#cc1f1f] p-[2.5px] sm:p-[3.5px] rounded-2xl sm:rounded-[2rem] w-full aspect-square relative shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="bg-[#141414] rounded-[14px] sm:rounded-[20px] overflow-hidden flex flex-col h-full justify-between">
                  <div className="flex-1 flex items-center justify-center p-3 sm:p-6 bg-[#141414] group-hover:scale-105 transition-transform duration-300">
                    <img src={card.img} alt={card.title} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="bg-gradient-to-r from-[#e85c1a] to-[#cc1f1f] py-2 sm:py-3.5 text-center text-white font-extrabold uppercase text-[10px] sm:text-xs tracking-widest leading-none">
                    {card.title}
                  </div>
                </div>
              </div>
              <ul className="mt-3 space-y-1 text-[10px] sm:text-xs font-bold text-white/70 text-center">
                {card.subs.map((sub, sIdx) => (
                  <li key={sIdx}>• {sub}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ABOUT BRAND STORY */}
      <section id="about" className="py-24 bg-[#141414] border-b border-white/5 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#e85c1a]">Our Story</span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-tight">
              Revolutionizing Rural Shopping
            </h2>
            <div className="w-12 h-1 bg-[#cc1f1f] mx-auto mt-2" />
          </div>

          <div className="text-white/80 text-center text-base sm:text-lg leading-relaxed font-semibold max-w-3xl mx-auto space-y-6">
            <p>
              At The Haat, we're driven by a single-minded passion - to revolutionize the shopping experience for rural communities. Born from a vision to bridge the gap between urban and rural, we bring the world under one roof, where the finest products and exceptional value come together in perfect harmony. Our journey began with a simple yet powerful idea - to make the best quality goods accessible to everyone, regardless of their location.
            </p>
            <p className="text-sm sm:text-base text-white/60">
              With The Haat, you're not just a customer, you're a part of our community. We're committed to understanding your needs, exceeding your expectations, and delivering a shopping experience that's unparalleled in the heart of rural India. Our promise of 'One Stop Shop For All' is more than just a tagline - it's a guarantee of convenience, quality, and value that we're dedicated to upholding every day, with every interaction, and in every product we bring to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-6">
            {[
              { Icon: Star, title: "Mission Statement", desc: "At The Haat, our mission is to revolutionize rural shopping by delivering an unparalleled urban retail experience, where every essential and desirable product is brought together under one roof, at unbeatable prices.", accent: "border-[#e85c1a] text-[#e85c1a] bg-[#e85c1a]/5" },
              { Icon: Users, title: "Vision Statement", desc: "Empowering rural communities, one shopping experience at a time, by revolutionizing the way people live, shop, and thrive in harmony with urban convenience and rural charm.", accent: "border-[#cc1f1f] text-[#cc1f1f] bg-[#cc1f1f]/5" },
              { Icon: Tag, title: "Our Promise (USP)", desc: "Best quality at best rates. Convenience, quality, and value that we are dedicated to upholding every day, with every interaction, and in every product we bring to you.", accent: "border-[#ebb337] text-[#ebb337] bg-[#ebb337]/5" },
            ].map((v) => (
              <div key={v.title} className="p-6 sm:p-8 rounded-2xl bg-[#0a0a0a]/50 border border-white/5 text-center flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full border-2 grid place-items-center mb-4 ${v.accent}`}>
                  <v.Icon size={20} />
                </div>
                <h3 className="font-display text-lg font-black text-white mb-2">{v.title}</h3>
                <p className="text-xs text-white/60 font-semibold leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* 7. CONTACT & VISIT US */}
      <section id="contact" className="py-24 bg-[#0a0a0a] text-white/90 scroll-mt-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          
          <div className="reveal-left space-y-6">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#e85c1a]">Visit Us</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black text-white">Our Store Location</h2>
              <div className="w-12 h-1 bg-[#cc1f1f] mt-2" />
            </div>

            <div className="space-y-4 text-white/80 text-sm font-semibold">
              <div className="flex gap-4 p-4 sm:p-5 bg-[#141414] rounded-2xl border border-white/5 shadow-sm">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#e85c1a]/10 text-[#e85c1a] shrink-0">
                  <MapPin size={18} />
                </span>
                <div className="leading-relaxed pt-1.5 text-white/90">
                  <span className="font-extrabold text-white">The Haat</span><br />
                  <span className="text-xs text-white/50 font-bold block mb-1">GST No: 18AHLPA3854G1ZD</span>
                  K D Market Complex, Main Bazar,<br />
                  Bijni, Chirang — 783 390, Assam
                </div>
              </div>

              <div className="flex gap-4 p-4 sm:p-5 bg-[#141414] rounded-2xl border border-white/5 shadow-sm">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#cc1f1f]/10 text-[#cc1f1f] shrink-0">
                  <Clock size={18} />
                </span>
                <div className="leading-relaxed pt-1.5 text-white/90">
                  <span className="font-extrabold text-white">Store Schedule</span><br />
                  <span className="text-sm font-black text-[#cc1f1f] block mt-0.5">⚠️ Closed Every Friday</span>
                  <span className="text-xs text-white/60">Open Saturday to Thursday</span>
                </div>
              </div>

              <a href="tel:+917002211718" className="flex items-center gap-4 p-4 sm:p-5 bg-[#141414] rounded-2xl border border-white/5 shadow-sm hover:scale-[1.01] transition-transform">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#e85c1a]/10 text-[#e85c1a] shrink-0">
                  <Phone size={18} />
                </span>
                <span className="text-white text-base font-black">+91 70022 11718</span>
              </a>

              <a href="mailto:thehaatbazar@gmail.com" className="flex items-center gap-4 p-4 sm:p-5 bg-[#141414] rounded-2xl border border-white/5 shadow-sm hover:scale-[1.01] transition-transform">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#e85c1a]/10 text-[#e85c1a] shrink-0">
                  <Mail size={18} />
                </span>
                <span className="text-white text-base font-black">thehaatbazar@gmail.com</span>
              </a>

              <a href="https://www.instagram.com/thehaatbazar?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 sm:p-5 bg-[#141414] rounded-2xl border border-white/5 shadow-sm hover:scale-[1.01] transition-transform">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#e85c1a]/10 text-[#e85c1a] shrink-0">
                  <Instagram size={18} />
                </span>
                <span className="text-white text-base font-black">@thehaatbazar</span>
              </a>

              <a href="https://www.facebook.com/thehaatbazar/" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 sm:p-5 bg-[#141414] rounded-2xl border border-white/5 shadow-sm hover:scale-[1.01] transition-transform">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#e85c1a]/10 text-[#e85c1a] shrink-0">
                  <Facebook size={18} />
                </span>
                <span className="text-white text-base font-black">thehaatbazar</span>
              </a>
            </div>

            <a
              href="https://maps.app.goo.gl/GgdFGCkvwdiYYm6G7"
              target="_blank"
              rel="noreferrer"
              className="inline-flex px-7 py-3.5 rounded-full bg-[#e85c1a] hover:bg-[#ff7a3d] text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              Get Directions on Map
            </a>
          </div>

          <form onSubmit={onSubmit} className="reveal-right p-8 sm:p-10 rounded-3xl bg-[#141414] border border-white/5 shadow-md">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#e85c1a]">Send Message</span>
            <h2 className="mt-2 font-display text-3xl font-black text-white mb-6">Leave an Enquiry</h2>

            <div className="space-y-4">
              {[
                { id: "name", label: "Your Name", type: "text" },
                { id: "phone", label: "Phone Number", type: "tel" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="text-[10px] uppercase tracking-widest text-white/60 font-bold">{f.label}</label>
                  <input
                    type={f.type}
                    required
                    value={(form as any)[f.id]}
                    onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                    className="mt-2 w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#e85c1a] outline-none transition-colors font-medium text-sm"
                  />
                </div>
              ))}
              <div>
                <label className="text-[10px] uppercase tracking-widest text-white/60 font-bold">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#e85c1a] outline-none transition-colors resize-none font-medium text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 px-7 py-3.5 rounded-full bg-[#e85c1a] hover:bg-[#ff7a3d] text-white text-xs font-black uppercase tracking-wider transition-all hover:scale-[1.02] shadow-sm cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>

        </div>

        {/* Google Maps iFrame */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 reveal">
          <div className="rounded-3xl overflow-hidden border border-white/5 h-[400px] shadow-md">
            <iframe
              title="Map of The Haat Bazar, Bijni, Assam"
              src="https://www.google.com/maps?q=THE+HAAT+BAZAR,+Main+Bazar+Road,+Bijni,+Assam+783390&ftid=0x3759069131087c9d:0x58eef0a6e62437e9&output=embed"
              className="w-full h-full grayscale-[15%]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
