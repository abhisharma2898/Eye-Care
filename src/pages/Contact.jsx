import { usePageMotion } from '../hooks/usePageMotion'
import { usePageMeta } from '../hooks/usePageMeta'
import { useBranches, useClinicInfo } from '../hooks/useClinicData'
import SectionHeading from '../components/ui/SectionHeading'
import Icon from '../components/ui/Icon'
import BranchCallLinks from '../components/ui/BranchCallLinks'
import BranchCard from '../components/BranchCard'
import { ParallaxFrame } from '../components/ui/Art'

export default function Contact() {
  usePageMeta('Contact & Emergency Care', 'Bhardwaj Eye Care branches in Jaipur and Chomu, Rajasthan: addresses, phone numbers and urgent eye care.')
  const ref = usePageMotion()
  const branches = useBranches()
  const { info } = useClinicInfo()

  return (
    <div ref={ref} className="wrap pt-14 md:pt-24">
      <SectionHeading as="h1" eyebrow="Contact" title="Two branches, one call away." emphasis={['call']} align="split"
        lede="Choose the branch nearest you. Please call before visiting while branch hours are being confirmed." />

      {/* Urgent eye care callout */}
      <aside data-reveal aria-labelledby="emergency-title"
        className="mb-16 grid gap-6 rounded-[24px] border border-clay/40 bg-clay/8 p-7 md:grid-cols-12 md:items-center md:p-10">
        <div className="flex gap-5 md:col-span-7">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-clay text-paper"><Icon name="alert" /></span>
          <div>
            <h2 id="emergency-title" className="font-display text-3xl font-light tracking-tight">Minor eye emergency?</h2>
            <p className="mt-2 text-ink-soft">
              Something in the eye, redness, irritation or lost lenses — call your nearest branch and we’ll advise you.
              For chemical exposure, severe injury or sudden loss of vision,{' '}
              <strong className="font-medium text-ink">call {info.emergencyNumber} or go to the nearest hospital emergency department.</strong>
            </p>
          </div>
        </div>
        <div className="md:col-span-5 md:flex md:justify-end">
          <BranchCallLinks variant="buttons" />
        </div>
      </aside>

      <div className="grid gap-5 lg:grid-cols-2">
        {branches.map((b) => <BranchCard key={b.id} branch={b} />)}
      </div>

      <ParallaxFrame art="frame" strength={6} className="mt-24 aspect-[16/7] rounded-[28px] border border-line" data-reveal />
    </div>
  )
}
