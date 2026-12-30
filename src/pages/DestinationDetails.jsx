import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  CalendarDays,
  Compass,
  CheckCircle2,
} from "lucide-react";

import destinations from "../data/destinations";
import { useLanguage } from "../context/LanguageContext";
import CommentsReviews from "../components/reviews/CommentsReviews";

function DestinationDetails() {
  const { id } = useParams();
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const destination = destinations.find((item) => item.id === id);

  if (!destination) {
    return (
      <section className="container section-padding text-center">
        <Compass size={45} className="mx-auto text-[#234638]" />

        <h1 className="mt-5 text-3xl font-semibold text-[#234638]">
          {isKhmer ? "រកមិនឃើញគោលដៅទេ" : "Destination Not Found"}
        </h1>

        <p className="mt-3 text-[#707A72]">
          {isKhmer
            ? "សូមជ្រើសរើសគោលដៅទេសចរណ៍ផ្សេងទៀត។"
            : "The destination you are looking for does not exist."}
        </p>

        <Link to="/destinations" className="btn-primary mt-7">
          {isKhmer ? "ត្រឡប់ទៅគោលដៅ" : "Back to Destinations"}
        </Link>
      </section>
    );
  }

  return (
    <div className="bg-[#F8F7F2]">
      {/* Destination Hero */}
      <section className="relative flex min-h-[480px] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${destination.image}")`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

        <div className="container relative z-10 py-24">
          <Link
            to="/destinations"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-[#D7B982]"
          >
            <ArrowLeft size={18} />
            {isKhmer ? "ត្រឡប់ទៅគោលដៅ" : "Back to Destinations"}
          </Link>

          <p className="text-xs font-bold tracking-[4px] text-[#D7B982]">
            {isKhmer ? destination.categoryKm : destination.category}
          </p>

          <h1 className="mt-5 font-[Playfair_Display] text-5xl font-semibold text-white md:text-7xl">
            {isKhmer ? destination.nameKm : destination.name}
          </h1>

          <div className="mt-7 flex items-center gap-2 text-white/80">
            <MapPin size={18} />
            Cambodia
          </div>
        </div>
      </section>

      {/* Destination Introduction */}
      <section className="section-padding">
        <div className="container grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <span className="section-label">
              {isKhmer ? "ស្វែងយល់ពីទីកន្លែងនេះ" : "DISCOVER THIS PLACE"}
            </span>

            <h2 className="mt-4 font-[Playfair_Display] text-3xl font-semibold text-[#24332B] md:text-4xl">
              {isKhmer ? "អំពី" : "About"}{" "}
              {isKhmer ? destination.nameKm : destination.name}
            </h2>

            <p className="mt-6 text-base leading-9 text-[#606A63]">
              {isKhmer ? destination.introductionKm : destination.introduction}
            </p>

            {/* Popular Attractions */}
            <div className="mt-14">
              <span className="section-label">
                {isKhmer ? "កន្លែងគួរឱ្យចាប់អារម្មណ៍" : "PLACES TO EXPLORE"}
              </span>

              <h2 className="mt-4 font-[Playfair_Display] text-3xl font-semibold text-[#24332B]">
                {isKhmer ? "តំបន់ទេសចរណ៍ពេញនិយម" : "Popular Attractions"}
              </h2>

              <div className="mt-8 space-y-6">
                {destination.attractions.map((attraction, index) => (
                  <div
                    key={index}
                    className="flex gap-5 rounded-lg border border-[#E9E8DF] bg-white p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDE7] font-semibold text-[#234638]">
                      0{index + 1}
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#24332B]">
                        {isKhmer ? attraction.nameKm : attraction.name}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-[#707A72]">
                        {isKhmer
                          ? attraction.descriptionKm
                          : attraction.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Tips */}
            <div className="mt-14">
              <span className="section-label">
                {isKhmer ? "គន្លឹះទេសចរណ៍" : "TRAVEL GUIDE"}
              </span>

              <h2 className="mt-4 font-[Playfair_Display] text-3xl font-semibold text-[#24332B]">
                {isKhmer ? "គន្លឹះមុនពេលធ្វើដំណើរ" : "Travel Tips"}
              </h2>

              <div className="mt-7 space-y-4">
                {(isKhmer ? destination.tipsKm : destination.tips).map(
                  (tip, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-1 shrink-0 text-[#234638]"
                      />
                      <p className="text-sm leading-7 text-[#606A63]">{tip}</p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Travel Information Sidebar */}
          <aside>
            <div className="sticky top-28 rounded-lg border border-[#E9E8DF] bg-white p-7 shadow-sm">
              <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#234638]">
                {isKhmer ? "ព័ត៌មានទេសចរណ៍" : "Travel Information"}
              </h3>

              <div className="mt-7 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDE7] text-[#234638]">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#929B94]">
                    {isKhmer ? "ទីតាំង" : "Location"}
                  </p>
                  <p className="mt-2 font-medium text-[#24332B]">
                    {isKhmer ? destination.nameKm : destination.name}, Cambodia
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9EDE7] text-[#234638]">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#929B94]">
                    {isKhmer ? "ពេលវេលាល្អបំផុត" : "Best Time to Visit"}
                  </p>
                  <p className="mt-2 font-medium text-[#24332B]">
                    {isKhmer ? destination.bestTimeKm : destination.bestTime}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[#EEEEEA] pt-7">
                <Link to="/destinations" className="btn-primary w-full">
                  {isKhmer ? "ស្វែងរកគោលដៅផ្សេងទៀត" : "Explore More Places"}
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* COMMENTS & REVIEWS */}
      <CommentsReviews targetType="destination" targetId={destination.id} />
    </div>
  );
}

export default DestinationDetails;
