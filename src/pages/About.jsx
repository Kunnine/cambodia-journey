import { Link } from "react-router";
import {
  Compass,
  Heart,
  Globe2,
  Mountain,
  ArrowRight,
  MapPin,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function About() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const values = [
    {
      icon: <Heart size={27} />,
      title: "Our Passion",
      titleKm: "ចំណង់ចំណូលចិត្តរបស់យើង",
      description:
        "We love sharing the beauty, traditions, and unforgettable experiences of Cambodia.",
      descriptionKm:
        "យើងចូលចិត្តចែករំលែកសម្រស់ ប្រពៃណី និងបទពិសោធន៍ដ៏អស្ចារ្យរបស់ប្រទេសកម្ពុជា។",
    },
    {
      icon: <Globe2 size={27} />,
      title: "Our Mission",
      titleKm: "បេសកកម្មរបស់យើង",
      description:
        "We aim to help travelers discover Cambodia through useful guides and inspiring stories.",
      descriptionKm:
        "យើងមានគោលបំណងជួយអ្នកទេសចរស្វែងយល់ពីកម្ពុជាតាមរយៈមគ្គុទ្ទេសក៍ និងរឿងរ៉ាវដ៏គួរឱ្យចាប់អារម្មណ៍។",
    },
    {
      icon: <Mountain size={27} />,
      title: "Our Vision",
      titleKm: "ចក្ខុវិស័យរបស់យើង",
      description:
        "We want to make discovering Cambodia easier, more meaningful, and more memorable.",
      descriptionKm:
        "យើងចង់ធ្វើឱ្យការស្វែងយល់ពីកម្ពុជាកាន់តែងាយស្រួល មានអត្ថន័យ និងមិនអាចបំភ្លេចបាន។",
    },
  ];

  return (
    <div className="bg-[#F8F7F2]">
      {/* HERO */}
      <section className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[#183529] px-5 py-24 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/public/images/ta.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#183529]/60 to-[#183529]" />

        <div className="container relative z-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[4px] text-[#D7B982]">
            {isKhmer ? "អំពីដំណើរកម្ពុជា" : "ABOUT CAMBODIA JOURNEY"}
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
            {isKhmer
              ? "ស្វែងយល់ពីកម្ពុជា ជាមួយយើង"
              : "Discover Cambodia With Us"}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
            {isKhmer
              ? "ចែករំលែកសម្រស់ ប្រវត្តិសាស្ត្រ វប្បធម៌ និងបទពិសោធន៍ដ៏អស្ចារ្យនៃប្រទេសកម្ពុជា។"
              : "Sharing the beauty, history, culture, and unforgettable experiences of Cambodia."}
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section-padding">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/public/images/Ta_Prohm.jpg"
              alt="Beautiful Cambodian landscape"
              className="h-[350px] w-full object-cover md:h-[480px]"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/images/image-placeholder.svg";
              }}
            />
          </div>

          <div>
            <span className="section-label">
              {isKhmer ? "រឿងរ៉ាវរបស់យើង" : "OUR STORY"}
            </span>

            <h2 className="mt-4 text-3xl leading-tight text-[#24332B] md:text-4xl">
              {isKhmer
                ? "ការធ្វើដំណើរចាប់ផ្តើមពីការស្វែងយល់"
                : "Every Journey Begins With Discovery"}
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#606A63]">
              {isKhmer
                ? "Cambodia Journey គឺជាគេហទំព័រទេសចរណ៍ដែលបង្កើតឡើងដើម្បីចែករំលែកព័ត៌មានអំពីគោលដៅទេសចរណ៍ វប្បធម៌ ប្រវត្តិសាស្ត្រ និងបទពិសោធន៍ក្នុងប្រទេសកម្ពុជា។"
                : "Cambodia Journey is a travel website created to share information about destinations, culture, history, and experiences across Cambodia."}
            </p>

            <p className="mt-4 text-sm leading-8 text-[#606A63]">
              {isKhmer
                ? "យើងចង់ជួយអ្នកទេសចរស្វែងរកកន្លែងថ្មីៗ ស្វែងយល់ពីប្រពៃណីខ្មែរ និងរៀបចំដំណើរកម្សាន្តរបស់ពួកគេ។"
                : "We want to help travelers discover new places, understand Khmer traditions, and find inspiration for their next adventure."}
            </p>

            <Link to="/destinations" className="btn-primary mt-8">
              {isKhmer ? "ស្វែងរកគោលដៅ" : "Explore Destinations"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="section-label">
              {isKhmer ? "អ្វីដែលយើងជឿជាក់" : "WHAT WE BELIEVE"}
            </span>

            <h2 className="mt-4 text-3xl text-[#24332B] md:text-4xl">
              {isKhmer ? "គោលតម្លៃរបស់យើង" : "Our Values"}
            </h2>

            <p className="mt-4 text-sm leading-7">
              {isKhmer
                ? "អ្វីដែលជំរុញឱ្យយើងបន្តចែករំលែកភាពស្រស់ស្អាតនៃប្រទេសកម្ពុជា។"
                : "The ideas that inspire us to keep sharing the beauty of Cambodia."}
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-xl border border-[#EAEAE2] bg-[#F8F7F2] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#234638] text-[#D7B982]">
                  {value.icon}
                </div>

                <h3 className="mt-6 text-xl text-[#24332B]">
                  {isKhmer ? value.titleKm : value.title}
                </h3>

                <p className="mt-4 text-sm leading-8">
                  {isKhmer ? value.descriptionKm : value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE CAMBODIA */}
      <section className="section-padding">
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl bg-[#234638] px-7 py-16 text-center md:px-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <MapPin size={32} className="mx-auto text-[#D7B982]" />

              <h2 className="mt-6 text-3xl text-white md:text-4xl">
                {isKhmer
                  ? "ដំណើរកម្សាន្តរបស់អ្នកចាប់ផ្តើមនៅទីនេះ"
                  : "Your Cambodian Journey Starts Here"}
              </h2>

              <p className="mt-5 text-sm leading-8 text-white/70">
                {isKhmer
                  ? "ស្វែងយល់ពីប្រាសាទបុរាណ ទេសភាពធម្មជាតិ ឆ្នេរសមុទ្រ និងវប្បធម៌ដ៏សម្បូរបែបរបស់កម្ពុជា។"
                  : "Explore ancient temples, beautiful landscapes, tropical beaches, and the rich culture of Cambodia."}
              </p>

              <Link
                to="/destinations"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#D7B982] px-7 py-3.5 font-semibold text-[#183529] transition hover:bg-white"
              >
                {isKhmer ? "ចាប់ផ្តើមស្វែងយល់" : "Start Exploring"}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
