import { Action, Reveal, Words } from '@/components/motion/MotionPrimitives'
import { Art } from '@/components/ui/Art'
import { Label } from '@/components/ui/Icons'
import { eyebrow, wrap } from '@/components/ui/styles'

const PILLARS = [
  ['01', 'Strategy-First', 'Clear positioning before execution.'],
  ['02', 'Design-Led', 'Distinctive systems that stand out.'],
  ['03', 'Growth-Focused', 'Built to convert and scale.'],
  ['04', 'Audience-Centric', 'Content crafted for real engagement.'],
  ['05', 'Data-Backed', 'Decisions guided by clear metrics.'],
  ['06', 'Full-Funnel', 'From first impression to loyal customer.'],
] as const

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-[100svh] scroll-mt-20 items-start overflow-hidden pt-24 pb-10 lg:h-[100svh] lg:pt-24 lg:pb-8"
    >
      {/* Subtle light background image + editorial grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-25"
      >
        <Art
          name="flight"
          className="size-full object-cover mix-blend-screen motion-safe:animate-[flight_14s_ease-in-out_infinite]"
        />
      </div>

      <div className={`${wrap} w-full`}>
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Label>01 / Who we are</Label>
            <span className={`${eyebrow} text-muted`}>FIG 01. / MOMENTUM</span>
          </div>

          <div className="mt-2 grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="text-[clamp(2.1rem,4.3vw,4.5rem)] leading-[.9] font-bold tracking-[-.075em] uppercase">
              <span className="block">
                <Words text="We don’t just" immediate />
              </span>
              <span className="block text-transparent [-webkit-text-stroke:1.5px_#f5f3ef]">
                create digital
              </span>
              <span className="block">
                <Words text="experiences." start={2} immediate />
              </span>
              <span className="mt-1 block">
                <Words text="We create impact." start={4} accent immediate />
              </span>
            </h2>

            <div className="lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-base leading-relaxed text-paper md:text-lg">
                Kiteway Media is a creative digital marketing agency focused on helping brands stand
                out, connect with audiences and grow in the digital world.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                We combine performance marketing, social storytelling, and conversion-focused web
                experiences to turn attention into measurable revenue and lasting brand equity.
              </p>
              <div className="mt-5">
                <Action href="#process" primary={false}>
                  EXPLORE OUR APPROACH
                </Action>
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
            {PILLARS.map(([num, title, desc]) => (
              <div key={num} className="border-l border-white/15 pl-4">
                <span className={`${eyebrow} block text-brand`}>{num}</span>
                <span className="mt-1 block text-base font-semibold tracking-tight text-paper">
                  {title}
                </span>
                <span className="mt-1 block text-sm leading-snug text-muted">{desc}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
