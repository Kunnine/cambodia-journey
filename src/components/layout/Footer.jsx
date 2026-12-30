import { Link } from "react-router";
import { Compass } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function Footer() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const text = {
    brand: "Cambodia Journey",
    description: isKhmer
      ? "ស្វែងយល់ពីសម្រស់ វប្បធម៌ ប្រវត្តិសាស្ត្រ និងបទពិសោធន៍ដ៏អស្ចារ្យដែលមិនអាចបំភ្លេចបាននៅក្នុងប្រទេសកម្ពុជា។"
      : "Discover the beauty, culture, history, and unforgettable experiences of Cambodia.",

    quickLinks: isKhmer ? "តំណភ្ជាប់រហ័ស" : "Quick Links",
    home: isKhmer ? "ទំព័រដើម" : "Home",
    destinations: isKhmer ? "គោលដៅទេសចរណ៍" : "Destinations",
    blog: isKhmer ? "អត្ថបទទេសចរណ៍" : "Travel Blog",

    explore: isKhmer ? "ស្វែងយល់ពីប្រទេសកម្ពុជា" : "Explore Cambodia",
    exploreDescription: isKhmer
      ? "ទទួលយកបទពិសោធន៍ពីប្រាសាទ ឆ្នេរសមុទ្រ ទីក្រុង ម្ហូបក្នុងតំបន់ និងទេសភាពដ៏ស្រស់ស្អាតរបស់យើង។"
      : "Experience our temples, beaches, cities, local food, and beautiful landscapes.",

    copyright: isKhmer ? "រក្សាសិទ្ធិគ្រប់យ៉ាង។" : "All rights reserved.",
  };

  return (
    <footer className="bg-[#183529] text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <Compass size={30} className="text-[#D7B982]" />

            <h2 className="text-2xl font-bold">{text.brand}</h2>
          </div>

          <p
            className={`mt-5 max-w-sm text-sm leading-7 text-white/70 ${
              isKhmer ? "font-khmer" : ""
            }`}
          >
            {text.description}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3
            className={`mb-5 text-lg font-semibold text-[#D7B982] ${
              isKhmer ? "font-khmer" : ""
            }`}
          >
            {text.quickLinks}
          </h3>

          <div
            className={`flex flex-col gap-3 text-sm text-white/75 ${
              isKhmer ? "font-khmer" : ""
            }`}
          >
            <Link to="/">{text.home}</Link>
            <Link to="/destinations">{text.destinations}</Link>
            <Link to="/blog">{text.blog}</Link>
          </div>
        </div>

        {/* Explore Cambodia */}
        <div>
          <h3
            className={`mb-5 text-lg font-semibold text-[#D7B982] ${
              isKhmer ? "font-khmer" : ""
            }`}
          >
            {text.explore}
          </h3>

          <p
            className={`text-sm leading-7 text-white/70 ${
              isKhmer ? "font-khmer" : ""
            }`}
          >
            {text.exploreDescription}
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div
        className={`border-t border-white/15 py-5 text-center text-sm text-white/60 ${
          isKhmer ? "font-khmer" : ""
        }`}
      >
        © {new Date().getFullYear()} {text.brand}. {text.copyright}
      </div>
    </footer>
  );
}

export default Footer;
