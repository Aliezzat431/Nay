import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Mission from '@/components/Trio';
import Masterpiece from '@/components/Masterpiece';
import Philosophy from '@/components/Philosophy';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Mission />
      <Masterpiece />
      <Philosophy />
      <Contact />
    </>
  );
}
