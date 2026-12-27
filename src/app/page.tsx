import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import GalleryShowcase from "@/components/GalleryShowcase";
import Order from "@/components/Order";
import LocationMap from "@/components/LocationMap";

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <About />
      <GalleryShowcase />
      <Order />
      <LocationMap />
    </>
  );
}