import { Action, Reveal, Words } from '@/components/motion/MotionPrimitives'
import { Art } from '@/components/ui/Art'
import { Label } from '@/components/ui/Icons'
import { section, wrap } from '@/components/ui/styles'

export default function AboutSection() {
  return (
    <section id="about" className={`${wrap} ${section}`}>
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <Label>01 / Who we are</Label>
          <h2 className="text-[clamp(2.4rem,5.35vw,5.8rem)] leading-[.94] font-bold tracking-[-.075em] uppercase">
            <Words text="We don’t just create digital experiences." />
            <br />
            <Words text="We create impact." start={6} accent />
          </h2>
          <p className="mt-7 max-w-[460px] text-lg leading-relaxed text-muted">
            Kiteway Media is a creative digital marketing agency focused on helping brands stand out,
            connect with audiences and grow in the digital world.
          </p>
          <div className="mt-8">
            <Action href="#process" primary={false}>
              EXPLORE OUR APPROACH
            </Action>
          </div>
        </Reveal>

        <Reveal className="relative isolate aspect-[1.15] overflow-hidden border border-white/15 bg-[#130c08]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:44px_44px]"
          />
          <div aria-hidden="true" className="absolute right-5 bottom-5 z-10 font-mono text-[14px] text-paper">
            FIG 01. / MOMENTUM
          </div>
          <span aria-hidden="true" className="absolute left-4 top-4 z-10 font-mono text-brand">
            +
          </span>
          <Art
            name="flight"
            className="absolute inset-0 size-full scale-110 object-cover mix-blend-screen motion-safe:animate-[flight_14s_ease-in-out_infinite] [mask-image:radial-gradient(ellipse,black_40%,transparent_75%)]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-5 font-display text-7xl leading-none font-bold tracking-[-.12em] text-transparent [-webkit-text-stroke:1px_#ff6a00] md:text-9xl"
          >
            01
          </span>
        </Reveal>
      </div>
    </section>
  )
}
