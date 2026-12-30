import { Link } from "react-router";
import { Heart, MapPin, ArrowUpRight } from "lucide-react";

import { useFavorites } from "../../context/FavoritesContext";

function DestinationCard({ destination, isKhmer }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const saved = isFavorite(destination.id, "destination");

  // Handle favorite button
  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const currentUser = localStorage.getItem("cambodiaJourneyCurrentUser");

    if (!currentUser) {
      alert(
        isKhmer
          ? "សូមចូលគណនីដើម្បីរក្សាទុកកន្លែងដែលអ្នកចូលចិត្ត។"
          : "Please log in to save your favorites.",
      );

      return;
    }

    toggleFavorite({
      id: destination.id,
      type: "destination",
    });
  };

  return (
    <Link
      to={`/destinations/${destination.id}`}
      className="group block overflow-hidden rounded-lg bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
    >
      {/* =========================
          DESTINATION IMAGE
      ========================= */}
      <div className="relative h-[280px] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Category Badge */}
        <span className="absolute left-5 top-5 rounded-full bg-[#F8F7F2] px-4 py-2 text-[10px] font-bold tracking-wider text-[#234638]">
          {isKhmer ? destination.categoryKm : destination.category}
        </span>

        {/* =========================
            FAVORITE BUTTON
        ========================= */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={saved ? "Remove from favorites" : "Add to favorites"}
          title={saved ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition duration-300 hover:scale-110"
        >
          <Heart
            size={21}
            fill={saved ? "#EF4444" : "none"}
            color={saved ? "#EF4444" : "#234638"}
            strokeWidth={2}
          />
        </button>

        {/* Location */}
        <div className="absolute bottom-5 left-5 flex items-center gap-2 text-sm text-white">
          <MapPin size={16} />
          Cambodia
        </div>
      </div>

      {/* =========================
          DESTINATION INFORMATION
      ========================= */}
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#234638]">
            {isKhmer ? destination.nameKm : destination.name}
          </h3>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5DC] text-[#234638] transition group-hover:border-[#234638] group-hover:bg-[#234638] group-hover:text-white">
            <ArrowUpRight size={19} />
          </span>
        </div>

        <p className="mt-3 text-sm leading-7 text-[#707A72]">
          {isKhmer ? destination.descriptionKm : destination.description}
        </p>

        <div className="mt-5 border-t border-[#EEEEEA] pt-4 text-xs font-semibold tracking-wide text-[#234638]">
          {isKhmer ? "ស្វែងយល់បន្ថែម" : "EXPLORE DESTINATION"}
        </div>
      </div>
    </Link>
  );
}

export default DestinationCard;
