import { Link } from "react-router";
import { ArrowRight, Compass } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function Hero() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <section className="relative flex min-h-[650px] items-center overflow-hidden md:min-h-[750px]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/public/images/reasons-why-you-should-visit-Cambodia.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#10271e]/90 via-[#10271e]/60 to-black/20" />

      {/* Hero Content */}
      <div className="container relative z-10 py-24">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3 text-[#D7B982]">
            <Compass size={20} />
            <span className="text-xs font-semibold uppercase tracking-[4px]">
              {isKhmer ? "ស្វែងយល់ពីប្រទេសកម្ពុជា" : "WELCOME TO CAMBODIA"}
            </span>
          </div>

          <h1 className="font-[Playfair_Display] text-5xl font-semibold leading-tight text-white md:text-7xl">
            {isKhmer
              ? "ស្វែងយល់ពីព្រះរាជាណាចក្រអច្ឆរិយៈ"
              : "Discover the Kingdom of Wonder"}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
            {isKhmer
              ? "ស្វែងយល់ពីប្រាសាទបុរាណ វប្បធម៌ដ៏សម្បូរបែប ធម្មជាតិដ៏ស្រស់ស្អាត និងបទពិសោធន៍ដ៏អស្ចារ្យនៅប្រទេសកម្ពុជា។"
              : "Explore ancient temples, rich culture, beautiful landscapes, and unforgettable experiences across Cambodia."}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-3 rounded-md bg-[#D7B982] px-7 py-4 font-semibold text-[#234638] transition hover:-translate-y-1 hover:bg-white"
            >
              {isKhmer ? "ស្វែងយល់ពីគោលដៅ" : "Explore Destinations"}
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/blog"
              className="rounded-md border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#234638]"
            >
              {isKhmer ? "អានអត្ថបទ" : "Travel Stories"}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Label */}
      <div className="absolute bottom-8 right-8 hidden text-xs font-medium uppercase tracking-[3px] text-white/70 md:block">
        KINGDOM OF WONDER · CAMBODIA
      </div>
    </section>
  );
}

export default Hero;
