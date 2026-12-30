import { useState } from "react";
import { Search, Compass, X } from "lucide-react";

import destinations from "../data/destinations";
import { useLanguage } from "../context/LanguageContext";
import DestinationCard from "../components/destinations/DestinationCard";

function Destinations() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  // Destination categories
  const categories = [
    { id: "ALL", label: isKhmer ? "ទាំងអស់" : "All Places" },
    { id: "HISTORY", label: isKhmer ? "ប្រវត្តិសាស្ត្រ" : "History" },
    { id: "CITY", label: isKhmer ? "ទីក្រុង" : "Cities" },
    { id: "NATURE", label: isKhmer ? "ធម្មជាតិ" : "Nature" },
    { id: "BEACH", label: isKhmer ? "ឆ្នេរ និងកោះ" : "Beaches" },
  ];

  // Search and filter destinations
  const filteredDestinations = destinations.filter((destination) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      destination.name,
      destination.nameKm,
      destination.description,
      destination.descriptionKm,
      destination.category,
      destination.categoryKm,
    ].some((value) => value?.toLowerCase().includes(searchText));

    const matchesCategory =
      activeCategory === "ALL" ||
      destination.category?.includes(activeCategory);

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#F8F7F2]">
      {/* =========================
          PAGE HERO
      ========================= */}
      <section className="relative flex min-h-[360px] items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://toursbyjeeps.com/wp-content/uploads/2020/10/reasons-why-you-should-visit-Cambodia.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-[#142C21]/75" />

        <div className="container relative z-10 py-20 text-center">
          <div className="mb-5 flex items-center justify-center gap-2 text-[#D7B982]">
            <Compass size={19} />

            <span className="text-xs font-semibold tracking-[4px]">
              {isKhmer ? "ស្វែងយល់ពីប្រទេសកម្ពុជា" : "EXPLORE CAMBODIA"}
            </span>
          </div>

          <h1 className="font-[Playfair_Display] text-4xl font-semibold text-white md:text-6xl">
            {isKhmer ? "គោលដៅទេសចរណ៍" : "Discover Destinations"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            {isKhmer
              ? "ស្វែងរកកន្លែងដ៏ស្រស់ស្អាត ប្រវត្តិសាស្ត្រ និងបទពិសោធន៍ពិសេសៗនៅទូទាំងប្រទេសកម្ពុជា។"
              : "Discover beautiful places, ancient heritage, and unforgettable travel experiences across Cambodia."}
          </p>
        </div>
      </section>

      {/* =========================
          DESTINATION CONTENT
      ========================= */}
      <section className="section-padding">
        <div className="container">
          {/* Heading */}
          <div className="mb-10">
            <span className="section-label">
              {isKhmer ? "ដំណើរផ្សងព្រេងរបស់អ្នក" : "YOUR NEXT ADVENTURE"}
            </span>

            <h2 className="mt-3 font-[Playfair_Display] text-3xl font-semibold text-[#24332B] md:text-4xl">
              {isKhmer
                ? "ស្វែងរកកន្លែងដែលអ្នកចូលចិត្ត"
                : "Find Your Perfect Destination"}
            </h2>

            <p className="mt-3 text-sm text-[#707A72]">
              {isKhmer
                ? `មានគោលដៅទេសចរណ៍ ${filteredDestinations.length} កន្លែង`
                : `${filteredDestinations.length} destinations to explore`}
            </p>
          </div>

          {/* =========================
              SEARCH
          ========================= */}
          <div className="mb-7 flex max-w-xl items-center gap-3 rounded-lg border border-[#E5E5DC] bg-white px-5 py-4 shadow-sm focus-within:border-[#234638]">
            <Search size={20} className="shrink-0 text-[#929B94]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isKhmer ? "ស្វែងរកគោលដៅទេសចរណ៍..." : "Search destinations..."
              }
              className="w-full bg-transparent text-sm text-[#24332B] outline-none placeholder:text-[#A0A79F]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-[#929B94] hover:text-[#234638]"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* =========================
              CATEGORY FILTERS
          ========================= */}
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition duration-300 ${
                  activeCategory === category.id
                    ? "border-[#234638] bg-[#234638] text-white"
                    : "border-[#DCDDD5] bg-white text-[#536158] hover:border-[#234638] hover:text-[#234638]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* =========================
              DESTINATION CARDS
          ========================= */}
          {filteredDestinations.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  isKhmer={isKhmer}
                />
              ))}
            </div>
          ) : (
            /* =========================
                EMPTY SEARCH RESULT
            ========================= */
            <div className="py-20 text-center">
              <Compass size={42} className="mx-auto text-[#AAB1A8]" />

              <h3 className="mt-5 text-xl font-semibold text-[#24332B]">
                {isKhmer ? "រកមិនឃើញគោលដៅទេ" : "No Destinations Found"}
              </h3>

              <p className="mt-3 text-sm text-[#707A72]">
                {isKhmer
                  ? "សូមសាកល្បងស្វែងរកពាក្យផ្សេងទៀត។"
                  : "Try searching with a different keyword or category."}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("ALL");
                }}
                className="btn-primary mt-6"
              >
                {isKhmer ? "សម្អាតការស្វែងរក" : "Clear Filters"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Destinations;
