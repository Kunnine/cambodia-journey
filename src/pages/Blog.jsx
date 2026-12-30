import { useMemo, useState } from "react";
import { Search, X, BookOpen } from "lucide-react";

import articles from "../data/articles";
import { useLanguage } from "../context/LanguageContext";
import ArticleCard from "../components/blog/ArticleCard";

// Blog Categories
const categories = [
  {
    value: "ALL",
    label: "All Stories",
    labelKm: "អត្ថបទទាំងអស់",
  },
  {
    value: "Travel Guide",
    label: "Travel Guide",
    labelKm: "ទេសចរណ៍",
  },
  {
    value: "Food",
    label: "Food",
    labelKm: "ម្ហូបអាហារ",
  },
  {
    value: "Culture",
    label: "Culture",
    labelKm: "វប្បធម៌",
  },
  {
    value: "Nature",
    label: "Nature",
    labelKm: "ធម្មជាតិ",
  },
];

function Blog() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  // Search and Filter Articles
  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const title = isKhmer ? article.titleKm : article.title;

      const excerpt = isKhmer ? article.excerptKm : article.excerpt;

      const matchesSearch =
        (title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (excerpt || "").toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        activeCategory === "ALL" || article.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory, isKhmer]);

  // Clear Search and Filters
  const clearFilters = () => {
    setSearchTerm("");
    setActiveCategory("ALL");
  };

  return (
    <div className="bg-[#F8F7F2]">
      {/* =================================
          BLOG HERO
      ================================= */}
      <section className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-[#183529] px-5 py-24 text-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#183529]/70 to-[#183529]" />

        {/* Hero Content */}
        <div className="container relative z-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[4px] text-[#D7B982]">
            Cambodia Journey Journal
          </span>

          <h1 className="mt-5 text-4xl font-semibold text-white md:text-6xl">
            {isKhmer ? "រឿងរ៉ាវ និងការបំផុសគំនិត" : "Stories & Inspiration"}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
            {isKhmer
              ? "ស្វែងយល់ពីកម្ពុជាតាមរយៈរឿងរ៉ាវ មគ្គុទ្ទេសក៍ទេសចរណ៍ ម្ហូបអាហារ និងវប្បធម៌។"
              : "Discover Cambodia through inspiring stories, travel guides, local food, and beautiful culture."}
          </p>
        </div>
      </section>

      {/* =================================
          BLOG CONTENT
      ================================= */}
      <section className="section-padding">
        <div className="container">
          {/* SECTION HEADING */}
          <div className="mb-10 text-center">
            <span className="section-label">
              {isKhmer ? "ទស្សនាវដ្តីទេសចរណ៍" : "THE TRAVEL JOURNAL"}
            </span>

            <h2 className="mt-3 text-3xl text-[#24332B] md:text-4xl">
              {isKhmer ? "ស្វែងរករឿងរ៉ាវ" : "Explore Our Stories"}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#606A63]">
              {isKhmer
                ? "ស្វែងរកគំនិត និងបទពិសោធន៍ថ្មីៗសម្រាប់ដំណើរកម្សាន្តបន្ទាប់របស់អ្នក។"
                : "Find inspiration and helpful ideas for your next Cambodian adventure."}
            </p>
          </div>

          {/* =================================
              SEARCH
          ================================= */}
          <div className="mx-auto mb-7 max-w-2xl">
            <div className="flex items-center gap-3 rounded-lg border border-[#E5E5DC] bg-white px-5 py-4 shadow-sm">
              <Search size={20} className="shrink-0 text-[#234638]" />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={
                  isKhmer ? "ស្វែងរកអត្ថបទ..." : "Search travel stories..."
                }
                className="w-full bg-transparent text-sm text-[#24332B] outline-none placeholder:text-[#929B94]"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="text-[#929B94] hover:text-[#234638]"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          {/* =================================
              CATEGORY FILTERS
          ================================= */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setActiveCategory(category.value)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                  activeCategory === category.value
                    ? "border-[#234638] bg-[#234638] text-white"
                    : "border-[#D9DED8] bg-white text-[#606A63] hover:border-[#234638] hover:text-[#234638]"
                }`}
              >
                {isKhmer ? category.labelKm : category.label}
              </button>
            ))}
          </div>

          {/* =================================
              RESULTS COUNT
          ================================= */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#606A63]">
              {isKhmer
                ? `រកឃើញ ${filteredArticles.length} អត្ថបទ`
                : `Showing ${filteredArticles.length} ${
                    filteredArticles.length === 1 ? "article" : "articles"
                  }`}
            </p>

            {(searchTerm || activeCategory !== "ALL") && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm font-semibold text-[#234638] hover:text-[#183529]"
              >
                <X size={15} />

                {isKhmer ? "សម្អាតតម្រង" : "Clear Filters"}
              </button>
            )}
          </div>

          {/* =================================
              ARTICLE GRID
          ================================= */}
          {filteredArticles.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            /* =================================
                EMPTY STATE
            ================================= */
            <div className="rounded-xl border border-dashed border-[#D9DED8] bg-white px-6 py-16 text-center">
              <BookOpen size={42} className="mx-auto text-[#929B94]" />

              <h3 className="mt-5 text-2xl text-[#24332B]">
                {isKhmer ? "រកមិនឃើញអត្ថបទទេ" : "No Articles Found"}
              </h3>

              <p className="mt-3 text-sm text-[#606A63]">
                {isKhmer
                  ? "សូមសាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។"
                  : "Try another search term or choose a different category."}
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-6"
              >
                {isKhmer ? "មើលអត្ថបទទាំងអស់" : "View All Articles"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Blog;
