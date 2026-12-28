import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import GalleryShowcase from "@/components/GalleryShowcase";
import Order from "@/components/Order";
import LocationMap from "@/components/LocationMap";
import KegiatanKami from "@/components/KegiatanKami";

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <About />
      <KegiatanKami />
      <GalleryShowcase />
      <Order />
      <LocationMap />
    </>
  );
}