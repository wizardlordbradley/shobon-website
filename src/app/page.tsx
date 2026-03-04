import Hero from "@/components/Hero";
import About from "@/components/About";
import KaomojiGallery from "@/components/KaomojiGallery";
import Shrine from "@/components/Shrine";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-20">
      <Hero />
      <About />
      <KaomojiGallery />
      <Shrine />
      <Footer />
    </main>
  );
}
