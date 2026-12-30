import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  BookOpen,
  MapPin,
} from "lucide-react";

import articles from "../data/articles";
import articleContent from "../data/articleContent";
import { useLanguage } from "../context/LanguageContext";
import CommentsReviews from "../components/reviews/CommentsReviews";

function ArticleDetails() {
  const { id } = useParams();
  const { language } = useLanguage();

  const isKhmer = language === "km";

  // Find the selected article
  const article = articles.find((item) => item.id === id);

  // Find the full article content
  const content = articleContent[id];

  // Article not found
  if (!article || !content) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#F8F7F2] px-5">
        <div className="max-w-lg text-center">
          <BookOpen size={55} className="mx-auto text-[#234638]" />

          <h1 className="mt-6 text-3xl text-[#24332B]">
            {isKhmer ? "រកមិនឃើញអត្ថបទទេ" : "Article Not Found"}
          </h1>

          <p className="mt-4 text-sm leading-7">
            {isKhmer
              ? "សូមអភ័យទោស អត្ថបទនេះមិនមានទេ។"
              : "Sorry, the article you are looking for does not exist."}
          </p>

          <Link to="/blog" className="btn-primary mt-7">
            <ArrowLeft size={17} />
            {isKhmer ? "ត្រឡប់ទៅប្លុក" : "Back to Blog"}
          </Link>
        </div>
        {/* COMMENTS & REVIEWS */}
        <CommentsReviews targetType="article" targetId={article.id} />
      </section>
    );
  }

  // Find related articles
  const relatedArticles = articles
    .filter(
      (item) => item.id !== article.id && item.category === article.category,
    )
    .slice(0, 3);

  // If there are not enough articles in the same category,
  // fill the remaining spaces with other articles.
  const additionalArticles = articles
    .filter(
      (item) =>
        item.id !== article.id &&
        !relatedArticles.some((related) => related.id === item.id),
    )
    .slice(0, 3 - relatedArticles.length);

  const displayedRelated = [...relatedArticles, ...additionalArticles];

  return (
    <div className="bg-[#F8F7F2]">
      {/* ARTICLE HERO */}
      <section className="relative flex min-h-[520px] items-end overflow-hidden bg-[#183529]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${article.image}")`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#10251C] via-[#10251C]/60 to-black/10" />

        <div className="container relative z-10 pb-16 pt-32">
          <Link
            to="/blog"
            className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-[#D7B982]"
          >
            <ArrowLeft size={18} />
            {isKhmer ? "ត្រឡប់ទៅអត្ថបទ" : "Back to Travel Blog"}
          </Link>

          <div className="max-w-4xl">
            <span className="inline-block rounded-full bg-[#D7B982] px-4 py-2 text-xs font-bold text-[#183529]">
              {isKhmer ? article.categoryKm : article.category}
            </span>

            <h1 className="mt-6 text-3xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
              {isKhmer ? article.titleKm : article.title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <CalendarDays size={17} />
                {isKhmer ? article.dateKm : article.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock size={17} />
                {isKhmer ? article.readTimeKm : article.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <section className="section-padding">
        <div className="container grid items-start gap-12 lg:grid-cols-[1fr_300px]">
          {/* MAIN CONTENT */}
          <article className="min-w-0">
            {/* INTRODUCTION */}
            <div className="border-b border-[#E5E5DC] pb-8">
              <p className="text-lg leading-9 text-[#606A63]">
                {isKhmer ? article.excerptKm : article.excerpt}
              </p>
            </div>

            {/* ARTICLE SECTIONS */}
            <div className="space-y-12 py-10">
              {content.sections.map((section, index) => (
                <section key={index}>
                  <h2 className="mb-5 text-2xl font-semibold leading-snug text-[#24332B] md:text-3xl">
                    {isKhmer ? section.headingKm : section.heading}
                  </h2>

                  <div className="space-y-5">
                    {(isKhmer ? section.paragraphsKm : section.paragraphs).map(
                      (paragraph, paragraphIndex) => (
                        <p
                          key={paragraphIndex}
                          className="text-base leading-9 text-[#606A63]"
                        >
                          {paragraph}
                        </p>
                      ),
                    )}
                  </div>
                </section>
              ))}
            </div>

            {/* ARTICLE FOOTER */}
            <div className="border-t border-[#E5E5DC] py-8">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[2px] text-[#234638]">
                    Cambodia Journey
                  </span>

                  <p className="mt-2 text-sm text-[#606A63]">
                    {isKhmer
                      ? "ស្វែងយល់ពីភាពស្រស់ស្អាតនៃប្រទេសកម្ពុជា។"
                      : "Discover the beauty of Cambodia."}
                  </p>
                </div>

                <Link to="/blog" className="btn-outline">
                  <ArrowLeft size={17} />
                  {isKhmer ? "អត្ថបទផ្សេងទៀត" : "More Stories"}
                </Link>
              </div>
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            {/* ABOUT BOX */}
            <div className="rounded-xl bg-[#234638] p-7 text-white">
              <MapPin size={25} className="text-[#D7B982]" />

              <h3 className="mt-5 text-xl text-white">
                {isKhmer ? "ស្វែងយល់ពីកម្ពុជា" : "Explore Cambodia"}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/70">
                {isKhmer
                  ? "ស្វែងយល់ពីគោលដៅទេសចរណ៍ វប្បធម៌ និងបទពិសោធន៍ដ៏អស្ចារ្យនៅកម្ពុជា។"
                  : "Discover beautiful destinations, culture, and unforgettable experiences across Cambodia."}
              </p>

              <Link
                to="/destinations"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#D7B982] hover:gap-3"
              >
                {isKhmer ? "ស្វែងរកគោលដៅ" : "Explore Destinations"}
                <ArrowRight size={17} />
              </Link>
            </div>

            {/* ARTICLE INFORMATION */}
            <div className="rounded-xl border border-[#E5E5DC] bg-white p-7">
              <h3 className="text-lg text-[#24332B]">
                {isKhmer ? "ព័ត៌មានអត្ថបទ" : "Article Information"}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <span className="text-xs text-[#929B94]">
                    {isKhmer ? "ប្រភេទ" : "CATEGORY"}
                  </span>

                  <p className="mt-1 text-sm font-semibold text-[#234638]">
                    {isKhmer ? article.categoryKm : article.category}
                  </p>
                </div>

                <div>
                  <span className="text-xs text-[#929B94]">
                    {isKhmer ? "កាលបរិច្ឆេទ" : "PUBLISHED"}
                  </span>

                  <p className="mt-1 text-sm font-semibold text-[#24332B]">
                    {isKhmer ? article.dateKm : article.date}
                  </p>
                </div>

                <div>
                  <span className="text-xs text-[#929B94]">
                    {isKhmer ? "រយៈពេលអាន" : "READING TIME"}
                  </span>

                  <p className="mt-1 text-sm font-semibold text-[#24332B]">
                    {isKhmer ? article.readTimeKm : article.readTime}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {displayedRelated.length > 0 && (
        <section className="border-t border-[#E5E5DC] bg-white section-padding">
          <div className="container">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="section-label">
                  {isKhmer ? "អត្ថបទផ្សេងទៀត" : "KEEP EXPLORING"}
                </span>

                <h2 className="mt-3 text-3xl text-[#24332B] md:text-4xl">
                  {isKhmer ? "អត្ថបទដែលអ្នកអាចចូលចិត្ត" : "Related Stories"}
                </h2>
              </div>

              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#234638] hover:gap-3"
              >
                {isKhmer ? "មើលអត្ថបទទាំងអស់" : "View All Articles"}
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {displayedRelated.map((related) => (
                <Link
                  key={related.id}
                  to={`/blog/${related.id}`}
                  className="group overflow-hidden rounded-xl border border-[#EAEAE2] bg-[#F8F7F2] transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="overflow-hidden">
                    <img
                      src={related.image}
                      alt={isKhmer ? related.titleKm : related.title}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#234638]">
                      {isKhmer ? related.categoryKm : related.category}
                    </span>

                    <h3 className="mt-3 text-xl text-[#24332B] transition group-hover:text-[#234638]">
                      {isKhmer ? related.titleKm : related.title}
                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-7">
                      {isKhmer ? related.excerptKm : related.excerpt}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#234638]">
                      {isKhmer ? "អានបន្ថែម" : "Read More"}
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default ArticleDetails;
