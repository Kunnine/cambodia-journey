import Hero from "../components/home/Hero";
import FeaturedDestinations from "../components/home/FeaturedDestinations";
import FeaturedArticles from "../components/home/FeaturedArticles";
import About from "../components/home/About";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedDestinations />
      <FeaturedArticles />
      <About />
    </>
  );
}

export default Home;
