import { Link } from "react-router";
import { ArrowRight, Landmark, Heart, Compass } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const features = [
    {
      icon: Landmark,
      title: isKhmer ? "ប្រវត្តិសាស្ត្រដ៏សម្បូរបែប" : "Rich Heritage",
      description: isKhmer
        ? "ស្វែងយល់ពីប្រាសាទបុរាណ និងអរិយធម៌ខ្មែរ។"
        : "Explore ancient temples and Khmer civilization.",
    },
    {
      icon: Heart,
      title: isKhmer ? "វប្បធម៌ដ៏រស់រវើក" : "Living Culture",
      description: isKhmer
        ? "ស្គាល់ពីប្រពៃណី និងបដិសណ្ឋារកិច្ចខ្មែរ។"
        : "Experience local traditions and Khmer hospitality.",
    },
    {
      icon: Compass,
      title: isKhmer ? "បទពិសោធន៍ថ្មីៗ" : "Unique Experiences",
      description: isKhmer
        ? "ស្វែងរកធម្មជាតិ អាហារ និងកន្លែងស្រស់ស្អាត។"
        : "Discover nature, local food, and beautiful places.",
    },
  ];

  return (
    <section
      id="about"
      className="section-padding overflow-hidden bg-[#F8F7F2]"
    >
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image Side */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <img
                src="/public/images/Ta_Prohm.jpg"
                alt="Cambodian ancient temple"
                className="h-[450px] w-full object-cover transition duration-700 hover:scale-105 md:h-[550px]"
              />
            </div>

            {/* Decorative Box */}
            <div className="absolute -bottom-7 -right-5 hidden rounded-lg bg-[#234638] p-7 text-white shadow-xl md:block">
              <p className="font-[Playfair_Display] text-4xl font-semibold text-[#D7B982]">
                01
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[2px]">
                Kingdom of Wonder
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div className="py-5">
            <span className="section-label">
              {isKhmer ? "អំពីយើង" : "ABOUT CAMBODIA JOURNEY"}
            </span>

            <h2 className="mt-5 font-[Playfair_Display] text-4xl font-semibold leading-tight text-[#24332B] md:text-5xl">
              {isKhmer
                ? "ស្វែងយល់ពីសម្រស់នៃប្រទេសកម្ពុជា"
                : "Discover the Beauty of Cambodia"}
            </h2>

            <p className="mt-6 text-base leading-8 text-[#606A63]">
              {isKhmer
                ? "Cambodia Journey គឺជាវេទិកាទេសចរណ៍ដែលបង្កើតឡើងដើម្បីជួយអ្នកស្វែងយល់ពីគោលដៅទេសចរណ៍ វប្បធម៌ ប្រវត្តិសាស្ត្រ និងបទពិសោធន៍ដ៏អស្ចារ្យនៅក្នុងប្រទេសកម្ពុជា។"
                : "Cambodia Journey is a travel discovery platform created to help visitors explore Cambodia's beautiful destinations, rich culture, fascinating history, and unforgettable local experiences."}
            </p>

            <p className="mt-4 text-sm leading-7 text-[#7A847C]">
              {isKhmer
                ? "ចាប់ពីប្រាសាទបុរាណរហូតដល់កោះដ៏ស្រស់ស្អាត យើងចង់ចែករំលែកភាពអស្ចារ្យនៃប្រទេសកម្ពុជាជាមួយពិភពលោក។"
                : "From ancient temples to peaceful islands, our goal is to share the wonders of Cambodia with travelers around the world."}
            </p>

            {/* Features */}
            <div className="mt-9 space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E9EDE7] text-[#234638]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#24332B]">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#707A72]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Button */}
            <Link to="/destinations" className="btn-primary mt-10">
              {isKhmer ? "ស្វែងយល់បន្ថែម" : "Explore Cambodia"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
