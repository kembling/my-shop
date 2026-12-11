import HeroSection from '../components/home/HeroSection'
import ValueMarquee from '../components/home/ValueMarquee'
import CategoryShowcase from '../components/home/CategoryShowcase'
import TrendingProducts from '../components/home/TrendingProducts'
import SpecialOffers from '../components/home/SpecialOffers'
import FreshPicks from '../components/home/FreshPicks'
import WhyShopWithUs from '../components/home/WhyShopWithUs'

// The homepage is just a composition of self-contained sections, which
// keeps each one easy to reorder, test or reuse elsewhere.
// The newsletter sign-up is the footer's opening band, directly below.
export default function Home() {
  return (
    <>
      <HeroSection />
      <ValueMarquee />
      <CategoryShowcase />
      <TrendingProducts />
      <SpecialOffers />
      <FreshPicks />
      <WhyShopWithUs />
    </>
  )
}
