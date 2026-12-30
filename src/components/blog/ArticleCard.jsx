import { Link } from "react-router";
import { ArrowUpRight, Clock3, Heart } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { useFavorites } from "../../context/FavoritesContext";

function ArticleCard({ article }) {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const { toggleFavorite, isFavorite } = useFavorites();
  const saved = isFavorite(article.id, "article");

  const handleFavoriteClick = () => {
    const currentUser = localStorage.getItem("cambodiaJourneyCurrentUser");

    if (!currentUser) {
      alert(
        isKhmer
          ? "សូមចូលគណនីដើម្បីរក្សាទុកអត្ថបទដែលអ្នកចូលចិត្ត។"
          : "Please log in to save your favorite articles.",
      );
      return;
    }

    toggleFavorite({
      id: article.id,
      type: "article",
    });
  };

  return (
    <article className="group overflow-hidden rounded-lg bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl">
      {/* Article Image */}
      <div className="relative h-[250px] overflow-hidden">
        <Link to={`/blog/${article.id}`} className="block h-full w-full">
          <img
            src={article.image}
            alt={isKhmer ? article.titleKm : article.title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

          <span className="absolute left-5 top-5 rounded-sm bg-[#F8F7F2] px-3 py-2 text-[10px] font-bold tracking-wider text-[#234638] pointer-events-none">
            {isKhmer ? article.categoryKm : article.category}
          </span>
        </Link>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={saved ? "Remove from favorites" : "Add to favorites"}
          title={saved ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition duration-300 hover:scale-110"
        >
          <Heart
            size={22}
            fill={saved ? "#EF4444" : "none"}
            color={saved ? "#EF4444" : "#234638"}
            strokeWidth={2}
          />
        </button>
      </div>

      {/* Article Information */}
      <div className="p-6">
        <div className="flex items-center justify-between text-xs text-[#929B94]">
          <span>{isKhmer ? article.dateKm : article.date}</span>

          <span className="flex items-center gap-1">
            <Clock3 size={14} />
            {isKhmer ? article.readTimeKm : article.readTime}
          </span>
        </div>

        <Link to={`/blog/${article.id}`}>
          <h3 className="mt-5 font-[Playfair_Display] text-xl font-semibold leading-snug text-[#24332B] transition group-hover:text-[#A68A57]">
            {isKhmer ? article.titleKm : article.title}
          </h3>
        </Link>

        <p className="mt-4 text-sm leading-7 text-[#707A72]">
          {isKhmer ? article.excerptKm : article.excerpt}
        </p>

        <Link
          to={`/blog/${article.id}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#234638] transition group-hover:gap-4"
        >
          {isKhmer ? "អានបន្ថែម" : "Read More"}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default ArticleCard;
