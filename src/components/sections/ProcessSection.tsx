import { Reveal, Words } from '@/components/motion/MotionPrimitives'
import { Label } from '@/components/ui/Icons'
import { heading, section, wrap } from '@/components/ui/styles'
import { STAGES } from '@/data/site'

export default function ProcessSection() {
  return (
    <section id="process" className={`${wrap} ${section}`}>
      <Reveal>
        <Label>05 / How we work</Label>
        <h2 className={heading}>
          <Words text="From first idea" />
          <br />
          <Words text="to" start={3} /> <Words text="real impact." start={4} accent />
        </h2>
      </Reveal>

      <Reveal className="group/process relative mt-12 grid gap-8 border-l border-brand/60 pl-6 sm:grid-cols-2 sm:border-0 sm:pl-0 lg:mt-17 lg:grid-cols-4 lg:gap-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[23px] hidden h-px bg-white/20 lg:block"
        >
          <div className="h-full origin-left bg-brand motion-safe:scale-x-0 motion-safe:transition-transform motion-safe:duration-[1500ms] motion-safe:group-[.in-view]/process:scale-x-100" />
        </div>
        {STAGES.map((stage, i) => (
          <article key={stage.title} className="relative">
            <span className="grid size-12 place-items-center rounded-full border border-brand bg-ink font-mono text-[14px] text-brand">
              0{i + 1}
            </span>
            <h3 className="mt-5 text-4xl leading-none font-bold tracking-[-.06em] uppercase">
              {stage.title}
            </h3>
            <p className="mt-3 max-w-[270px] text-base leading-relaxed text-muted">{stage.copy}</p>
          </article>
        ))}
      </Reveal>
    </section>
  )
}
