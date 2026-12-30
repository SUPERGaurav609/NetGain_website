import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import AboutSection from '../components/sections/AboutSection'
import BusinessPlanSection from '../components/sections/BusinessPlanSection'
import CoursesSection from '../components/sections/CoursesSection'
import CtaBannerSection from '../components/sections/CtaBannerSection'
import HeroSection from '../components/sections/HeroSection'
import HighlightsBar from '../components/sections/HighlightsBar'
import HowItWorksSection from '../components/sections/HowItWorksSection'
import PackagesSection from '../components/sections/PackagesSection'
import RankRewardsSection from '../components/sections/RankRewardsSection'
import WhyNetGainSection from '../components/sections/WhyNetGainSection'

export default function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <>
      <HeroSection />
      <HighlightsBar />
      <AboutSection />
      <PackagesSection />
      <CoursesSection />
      <HowItWorksSection />
      <BusinessPlanSection />
      <RankRewardsSection />
      <WhyNetGainSection />
      <CtaBannerSection />
    </>
  )
}
