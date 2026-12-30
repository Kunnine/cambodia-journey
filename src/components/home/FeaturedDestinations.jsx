import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

import destinations from "../../data/destinations";
import { useLanguage } from "../../context/LanguageContext";

function FeaturedDestinations() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <section className="section-padding bg-[#F8F7F2]">
      <div className="container">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="section-label">
              {isKhmer ? "ស្វែងយល់ពីប្រទេសកម្ពុជា" : "EXPLORE CAMBODIA"}
            </span>

            <h2 className="mt-4 font-[Playfair_Display] text-3xl font-semibold text-[#24332B] md:text-5xl">
              {isKhmer
                ? "គោលដៅទេសចរណ៍ដ៏ស្រស់ស្អាត"
                : "Discover Beautiful Destinations"}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#606A63] md:text-base">
              {isKhmer
                ? "ស្វែងយល់ពីកន្លែងដ៏អស្ចារ្យ និងបទពិសោធន៍ពិសេសៗនៅទូទាំងប្រទេសកម្ពុជា។"
                : "From ancient temples to tropical islands, discover the places that make Cambodia unforgettable."}
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-3 font-semibold text-[#234638] transition hover:gap-5"
          >
            {isKhmer ? "មើលគោលដៅទាំងអស់" : "View All Destinations"}
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Destination Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination, index) => (
            <Link
              to={`/destinations/${destination.id}`}
              key={destination.id}
              className="group block overflow-hidden rounded-lg bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-[280px] overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-[#F8F7F2] px-3 py-2 text-[10px] font-bold tracking-wider text-[#234638]">
                  0{index + 1}
                </span>

                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-sm text-white">
                  <MapPin size={15} />
                  Cambodia
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5">
                <p className="text-[10px] font-bold tracking-[2px] text-[#A68A57]">
                  {isKhmer ? destination.categoryKm : destination.category}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#234638]">
                    {isKhmer ? destination.nameKm : destination.name}
                  </h3>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e5df] text-[#234638] transition group-hover:border-[#234638] group-hover:bg-[#234638] group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-[#707A72]">
                  {isKhmer
                    ? destination.descriptionKm
                    : destination.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedDestinations;
