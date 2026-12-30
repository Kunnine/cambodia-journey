import { Link } from "react-router";
import { ArrowRight, BookOpen } from "lucide-react";

import articles from "../../data/articles";
import ArticleCard from "../blog/ArticleCard";
import { useLanguage } from "../../context/LanguageContext";

function FeaturedArticles() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <section className="section-padding bg-white">
      <div className="container">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[#A68A57]">
              <BookOpen size={18} />
              <span className="text-xs font-bold tracking-[3px]">
                {isKhmer ? "រឿងរ៉ាវពីកម្ពុជា" : "STORIES & INSPIRATION"}
              </span>
            </div>

            <h2 className="font-[Playfair_Display] text-3xl font-semibold text-[#24332B] md:text-5xl">
              {isKhmer ? "ស្វែងយល់ពីរឿងរ៉ាវរបស់យើង" : "Stories from Cambodia"}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#707A72] md:text-base">
              {isKhmer
                ? "រឿងរ៉ាវ គន្លឹះទេសចរណ៍ និងបទពិសោធន៍ពិសេសៗ ដើម្បីបំផុសគំនិតក្នុងការធ្វើដំណើររបស់អ្នក។"
                : "Travel inspiration, cultural discoveries, and local stories to inspire your next Cambodian adventure."}
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-3 font-semibold text-[#234638] transition hover:gap-5"
          >
            {isKhmer ? "មើលអត្ថបទទាំងអស់" : "View All Articles"}
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Article Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedArticles;
