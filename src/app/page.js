
import Footer from './components/common/footer';
import Navbar from './components/common/navbar';
import BookDemo from './components/landing/BookDemo';
import Challenges from './components/landing/challenges';
import FAQ from './components/landing/FAQ';
import Features from './components/landing/Features';
import Hero from './components/landing/hero';
import Testimonials from './components/landing/Testimonials';
import TransformSection from './components/landing/TransformSection';


export default function Home() {
  return (
    <main>
      <Navbar/>
      <Hero />
      <Challenges/>
      <TransformSection/>
      <Features/>
      <Testimonials/>
      <BookDemo/>
      <FAQ/>
      <Footer/>
    </main>
  );
}