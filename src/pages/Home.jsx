import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import Hero from '../components/Hero'
import FeatureStrip from '../components/FeatureStrip'
import ServicesOverview from '../components/ServicesOverview'
import CtaBand from '../components/CtaBand'
import AboutSection from '../components/AboutSection'
import Reviews from '../components/Reviews'

export default function Home() {
  usePageMeta('Bhardwaj Eye Care', 'Eye exams, medical eye care and optical services in Jaipur and Chomu, Rajasthan.')
  const ref = usePageMotion()
  return (
    <div ref={ref}>
      <Hero />
      <FeatureStrip />
      <ServicesOverview />
      <CtaBand />
      <AboutSection />
      <Reviews />
    </div>
  )
}
