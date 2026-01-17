import Header from "./components/Header";
import FoodGrid from "./components/FoodGrid";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import HeroCarousel from "./components/HeroCarousel";

export default function HomePage() {
  return (
    <>
      <Header />
      <HeroCarousel />
      <FoodGrid />
      <Reviews />
      <Footer />
    </>
  );
}
