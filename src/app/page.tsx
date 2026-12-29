import HeroSection from '@/components/hero/HeroSection'
import SiteChrome from '@/components/layout/SiteChrome'
import AboutSection from '@/components/sections/AboutSection'
import FooterSection from '@/components/sections/FooterSection'
import InteractiveShowcase from '@/components/sections/InteractiveShowcase'

export default function HomePage() {
  return (
    <>
      <SiteChrome />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <InteractiveShowcase />
      </main>
      <FooterSection />
    </>
  )
}
