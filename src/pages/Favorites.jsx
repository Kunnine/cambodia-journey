import { useState } from "react";
import { Link } from "react-router";
import { Heart, Compass, BookOpen, ArrowRight } from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import { useFavorites } from "../context/FavoritesContext";

import destinations from "../data/destinations";
import articles from "../data/articles";

import DestinationCard from "../components/destinations/DestinationCard";
import ArticleCard from "../components/blog/ArticleCard";

function Favorites() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const { favorites } = useFavorites();

  const [activeTab, setActiveTab] = useState("ALL");

  // Get saved destinations
  const savedDestinations = favorites
    .filter((item) => item.type === "destination")
    .map((item) =>
      destinations.find(
        (destination) => String(destination.id) === String(item.id),
      ),
    )
    .filter(Boolean);

  // Get saved articles
  const savedArticles = favorites
    .filter((item) => item.type === "article")
    .map((item) =>
      articles.find((article) => String(article.id) === String(item.id)),
    )
    .filter(Boolean);

  // Filter according to selected tab
  const showDestinations = activeTab === "ALL" || activeTab === "DESTINATIONS";

  const showArticles = activeTab === "ALL" || activeTab === "ARTICLES";

  const totalFavorites = savedDestinations.length + savedArticles.length;

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      {/* =================================
          PAGE HERO
      ================================= */}
      <section className="relative overflow-hidden bg-[#183529] px-5 py-20 text-center md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full border border-white" />
          <div className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full border border-white" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mb-5 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D7B982]/40 bg-white/10">
              <Heart size={26} className="text-[#D7B982]" />
            </div>
          </div>

          <span className="text-xs font-bold uppercase tracking-[4px] text-[#D7B982]">
            {isKhmer ? "ការរក្សាទុករបស់អ្នក" : "YOUR COLLECTION"}
          </span>

          <h1 className="mt-5 font-[Playfair_Display] text-4xl font-semibold text-white md:text-6xl">
            {isKhmer ? "ចំណូលចិត្តរបស់ខ្ញុំ" : "My Favorites"}
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/75 md:text-base">
            {isKhmer
              ? "រក្សាទុកកន្លែងទេសចរណ៍ និងអត្ថបទដែលអ្នកចូលចិត្ត ដើម្បីស្វែងយល់នៅពេលក្រោយ។"
              : "Keep your favorite destinations and travel stories together in one place."}
          </p>
        </div>
      </section>

      {/* =================================
          FAVORITES CONTENT
      ================================= */}
      <section className="section-padding">
        <div className="container">
          {/* SECTION HEADING */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-label">
                {isKhmer ? "បណ្ណាល័យរបស់អ្នក" : "YOUR SAVED COLLECTION"}
              </span>

              <h2 className="mt-3 font-[Playfair_Display] text-3xl font-semibold text-[#24332B] md:text-4xl">
                {isKhmer ? "អ្វីដែលអ្នកចូលចិត្ត" : "Saved for Later"}
              </h2>

              <p className="mt-3 text-sm text-[#707A72]">
                {isKhmer
                  ? `អ្នកបានរក្សាទុក ${totalFavorites} ធាតុ`
                  : `${totalFavorites} saved ${
                      totalFavorites === 1 ? "item" : "items"
                    }`}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#234638]">
              <Heart size={17} />
              <span>{isKhmer ? "ចំណូលចិត្ត" : "My Collection"}</span>
            </div>
          </div>

          {/* =================================
              FILTER TABS
          ================================= */}
          <div className="mb-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("ALL")}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                activeTab === "ALL"
                  ? "border-[#234638] bg-[#234638] text-white"
                  : "border-[#D9DED8] bg-white text-[#606A63] hover:border-[#234638]"
              }`}
            >
              {isKhmer ? "ទាំងអស់" : "All"} ({totalFavorites})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("DESTINATIONS")}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                activeTab === "DESTINATIONS"
                  ? "border-[#234638] bg-[#234638] text-white"
                  : "border-[#D9DED8] bg-white text-[#606A63] hover:border-[#234638]"
              }`}
            >
              {isKhmer ? "គោលដៅ" : "Destinations"} ({savedDestinations.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("ARTICLES")}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                activeTab === "ARTICLES"
                  ? "border-[#234638] bg-[#234638] text-white"
                  : "border-[#D9DED8] bg-white text-[#606A63] hover:border-[#234638]"
              }`}
            >
              {isKhmer ? "អត្ថបទ" : "Articles"} ({savedArticles.length})
            </button>
          </div>

          {/* =================================
              EMPTY STATE
          ================================= */}
          {totalFavorites === 0 ? (
            <div className="rounded-xl border border-dashed border-[#D9DED8] bg-white px-6 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F4EE]">
                <Heart size={30} className="text-[#A0A99F]" />
              </div>

              <h3 className="mt-6 font-[Playfair_Display] text-2xl font-semibold text-[#24332B]">
                {isKhmer
                  ? "មិនទាន់មានចំណូលចិត្តទេ"
                  : "Your Favorites Are Empty"}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#707A72]">
                {isKhmer
                  ? "ចាប់ផ្តើមរក្សាទុកគោលដៅទេសចរណ៍ និងអត្ថបទដែលអ្នកចូលចិត្ត។"
                  : "Explore Cambodia and save the destinations and travel stories you love."}
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to="/destinations"
                  className="inline-flex items-center gap-2 rounded-md bg-[#234638] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183529]"
                >
                  {isKhmer ? "ស្វែងរកគោលដៅ" : "Explore Destinations"}
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 rounded-md border border-[#D9DED8] bg-white px-6 py-3 text-sm font-semibold text-[#234638] transition hover:border-[#234638]"
                >
                  {isKhmer ? "អានអត្ថបទ" : "Explore Articles"}
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              {/* =================================
                  SAVED DESTINATIONS
              ================================= */}
              {showDestinations && savedDestinations.length > 0 && (
                <div>
                  <div className="mb-7 flex items-center gap-3">
                    <Compass size={22} className="text-[#234638]" />

                    <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#24332B]">
                      {isKhmer ? "គោលដៅទេសចរណ៍" : "Saved Destinations"}
                    </h3>

                    <span className="text-sm text-[#929B94]">
                      ({savedDestinations.length})
                    </span>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {savedDestinations.map((destination) => (
                      <DestinationCard
                        key={destination.id}
                        destination={destination}
                        isKhmer={isKhmer}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* =================================
                  SAVED ARTICLES
              ================================= */}
              {showArticles && savedArticles.length > 0 && (
                <div>
                  <div className="mb-7 flex items-center gap-3">
                    <BookOpen size={22} className="text-[#234638]" />

                    <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#24332B]">
                      {isKhmer ? "អត្ថបទទេសចរណ៍" : "Saved Articles"}
                    </h3>

                    <span className="text-sm text-[#929B94]">
                      ({savedArticles.length})
                    </span>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {savedArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
              )}

              {/* =================================
                  NO RESULTS FOR SELECTED TAB
              ================================= */}
              {activeTab === "DESTINATIONS" &&
                savedDestinations.length === 0 && (
                  <div className="py-16 text-center">
                    <Compass size={36} className="mx-auto text-[#A0A99F]" />

                    <p className="mt-4 text-[#707A72]">
                      {isKhmer
                        ? "មិនមានគោលដៅដែលបានរក្សាទុកទេ។"
                        : "No saved destinations yet."}
                    </p>
                  </div>
                )}

              {activeTab === "ARTICLES" && savedArticles.length === 0 && (
                <div className="py-16 text-center">
                  <BookOpen size={36} className="mx-auto text-[#A0A99F]" />

                  <p className="mt-4 text-[#707A72]">
                    {isKhmer
                      ? "មិនមានអត្ថបទដែលបានរក្សាទុកទេ។"
                      : "No saved articles yet."}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Favorites;
