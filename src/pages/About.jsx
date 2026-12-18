import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import AboutSection from '../components/AboutSection'
import DoctorsHighlight from '../components/DoctorsHighlight'
import CtaBand from '../components/CtaBand'

export default function About() {
  usePageMeta('About Us', 'About Bhardwaj Eye Care and our optometry doctor — branches in Jaipur and Chomu, Rajasthan.')
  const ref = usePageMotion()
  return (
    <div ref={ref}>
      <div className="pt-6"><AboutSection headingAs="h1" showLink={false} /></div>
      <DoctorsHighlight />
      <CtaBand />
    </div>
  )
}
