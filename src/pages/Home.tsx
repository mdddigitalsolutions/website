import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import OurWork from '../components/OurWork';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Stats />
      <Services />
      <OurWork />
      <Contact />
    </div>
  );
}
