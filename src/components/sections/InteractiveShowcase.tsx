'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Reveal, Words, useMagnetic } from '@/components/motion/MotionPrimitives'
import { Art } from '@/components/ui/Art'
import { Icon, Label } from '@/components/ui/Icons'
import {
  control,
  eyebrow,
  field,
  fieldLabel,
  heading,
  motionArrow,
  motionButton,
  orangeButton,
  round,
  section,
  wrap,
} from '@/components/ui/styles'
import { CONTACT_DETAILS, PROJECTS, SERVICES } from '@/data/site'
import BenefitsSection from './BenefitsSection'
import ProcessSection from './ProcessSection'
import TestimonialsSection from './TestimonialsSection'

type Detail = {
  title: string
  category: string
  copy: string
  image?: string
  service?: string
}

export default function InteractiveShowcase() {
  const [detail, setDetail] = useState<Detail | null>(null)
  const [service, setService] = useState('')
  const [enquiry, setEnquiry] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const focusEnquiry = useRef(false)
  const contactArt = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { onMouseMove, onMouseLeave } = useMagnetic()

  useEffect(() => {
    if (detail && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
    }
  }, [detail])

  useEffect(() => {
    const onScroll = () => {
      const contact = contactArt.current?.parentElement?.getBoundingClientRect()
      if (contact && contactArt.current && !reduced && contact.bottom > 0 && contact.top < window.innerHeight) {
        contactArt.current.style.setProperty(
          '--contact-depth',
          `${Math.max(-26, Math.min(26, (window.innerHeight / 2 - contact.top - contact.height / 2) * 0.075))}px`,
        )
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  function showDetail(item: Detail, trigger: HTMLElement) {
    opener.current = trigger
    setDetail(item)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    setEnquiry(
      `Thanks, ${values.get('name')}. Your ${values.get('service')} enquiry was previewed here. No message was sent or stored.`,
    )
  }

  return (
    <>
      <section id="services" className={`${section} border-y border-white/10 bg-panel`}>
        <div className={wrap}>
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-7 md:mb-16">
            <div>
              <Label>02 / What we do</Label>
              <h2 className={heading}>
                <Words text="Creative solutions." />
                <br />
                <Words text="Real growth." start={2} accent />
              </h2>
            </div>
            <p className="max-w-[290px] text-base leading-relaxed text-muted">
              Six disciplines, one direction: work that moves your brand forward.
            </p>
          </Reveal>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
            {SERVICES.map((item, i) => (
              <button
                key={item.title}
                onMouseMove={(e) => {
                  if (!window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
                  const r = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty('--tilt-x', `${(0.5 - (e.clientY - r.top) / r.height) * 5}deg`)
                  e.currentTarget.style.setProperty('--tilt-y', `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`)
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.removeProperty('--tilt-x')
                  e.currentTarget.style.removeProperty('--tilt-y')
                }}
                onClick={(e) =>
                  showDetail(
                    { title: item.title, category: 'Service', copy: item.extended, service: item.title },
                    e.currentTarget,
                  )
                }
                className={`group relative flex min-h-64 cursor-pointer flex-col items-start justify-between overflow-hidden border border-white/15 bg-ink p-6 text-left transition duration-300 hover:border-brand hover:shadow-[0_0_32px_#ff6a0020] md:p-8 motion-safe:[transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] ${
                  i === 0 || i === 5 ? 'lg:col-span-5' : i === 1 || i === 4 ? 'lg:col-span-4' : 'lg:col-span-3'
                }`}
              >
                <span className="flex w-full items-start justify-between text-brand">
                  <Icon kind={item.id} className="size-10 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-6" />
                  <span className={eyebrow}>0{i + 1}</span>
                </span>
                <span className="mt-8 block w-full pr-10">
                  <span className="block text-2xl leading-tight font-bold tracking-[-.045em] uppercase">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-[360px] text-[15px] leading-relaxed text-muted">
                    {item.copy}
                  </span>
                </span>
                <span className="absolute right-5 bottom-5 grid size-10 place-items-center rounded-full border border-white/20 transition group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                  <Icon className="size-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className={`${wrap} ${section}`}>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-14">
          <div>
            <Label>03 / Selected projects</Label>
            <h2 className={heading}>
              <Words text="Our work" /> <Words text="speaks." start={2} accent />
            </h2>
          </div>
          <p className={`${eyebrow} text-muted`}>Concept portfolio / 01—04</p>
        </Reveal>

        <div className="grid gap-x-5 gap-y-10 md:grid-cols-12 md:gap-y-14">
          {PROJECTS.map((project, i) => (
            <article key={project.title} className={i === 0 || i === 3 ? 'md:col-span-7' : 'md:col-span-5'}>
              <button
                onClick={(e) =>
                  showDetail(
                    { ...project, category: `Sample project / ${project.category}` },
                    e.currentTarget,
                  )
                }
                aria-label={`View sample project: ${project.title}`}
                className="group block w-full cursor-pointer text-left"
              >
                <span className="relative block aspect-[1.35] overflow-hidden bg-panel md:aspect-auto md:h-[clamp(260px,30vw,500px)]">
                  <Art name={project.image} className="size-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 bg-ink px-3 py-2 font-mono text-xs tracking-wider uppercase">
                    Sample project
                  </span>
                  <span className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-paper text-ink transition group-hover:bg-brand">
                    <Icon />
                  </span>
                </span>
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-3xl font-bold tracking-[-.06em]">{project.title}</span>
                  <span className="font-mono text-sm text-brand uppercase">{project.category}</span>
                </span>
              </button>
              <p className="mt-2 max-w-lg text-base leading-relaxed text-muted">{project.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <BenefitsSection />
      <ProcessSection />
      <TestimonialsSection />

      <section id="contact" className={`${section} relative isolate overflow-hidden`}>
        <div
          ref={contactArt}
          className="pointer-events-none absolute -left-[12%] bottom-0 -z-10 w-[105%] lg:w-[65%] motion-safe:translate-y-(--contact-depth)"
        >
          <Art
            name="flight"
            className="w-full opacity-65 mix-blend-screen [mask-image:radial-gradient(ellipse,black_28%,transparent_70%)]"
          />
        </div>

        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_.85fr] lg:gap-16`}>
          <Reveal>
            <Label>07 / Contact</Label>
            <h2 className="text-[clamp(2.65rem,6.1vw,6.7rem)] leading-[.9] font-bold tracking-[-.075em] uppercase">
              <Words text="Have a big idea?" />
              <br />
              <Words text="Let’s make it happen." start={4} accent />
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper">
              Tell us what you’re building. Let’s create something extraordinary together.
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-3 border-t border-white/25 pt-5 text-sm text-paper">
              {CONTACT_DETAILS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={reduced ? false : { opacity: 0.18, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.65, delay: reduced ? 0 : 0.17 + i * 0.085 }}
                  className="group/contact"
                >
                  <dt className="font-mono text-brand uppercase transition-colors duration-300 group-hover/contact:text-[#ff9850]">
                    {item.label}
                  </dt>
                  <dd className="mt-1">
                    {!item.isPlaceholderLink ? (
                      item.value
                    ) : (
                      <span className="relative inline-block after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 group-hover/contact:after:scale-x-100">
                        {item.value}
                      </span>
                    )}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </Reveal>

          <form
            onSubmit={submit}
            className="grid gap-4 border border-white/20 bg-panel/95 p-5 transition-[transform,border-color,box-shadow] duration-500 hover:border-brand/40 hover:shadow-[0_16px_60px_#0008] sm:grid-cols-2 md:p-8 motion-safe:hover:-translate-y-0.5"
          >
            {[
              ['Full Name', 'name', 'text', 'name', 'Your name', true],
              ['Email Address', 'email', 'email', 'email', 'you@example.com', true],
              ['Phone Number', 'phone', 'tel', 'tel', 'Your number', false],
              ['Company Name', 'company', 'text', 'organization', 'Your company', false],
            ].map(([label, name, type, auto, placeholder, required], i) => (
              <motion.label
                key={String(name)}
                initial={reduced ? false : { opacity: 0.18, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, delay: reduced ? 0 : 0.1 + i * 0.07 }}
                className={field}
              >
                <span className={fieldLabel}>
                  {label}
                  {required ? ' *' : ''}
                </span>
                <input
                  name={String(name)}
                  type={String(type)}
                  autoComplete={String(auto)}
                  placeholder={String(placeholder)}
                  required={Boolean(required)}
                  className={control}
                />
              </motion.label>
            ))}

            <motion.label
              initial={reduced ? false : { opacity: 0.18, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: reduced ? 0 : 0.38 }}
              className={`${field} sm:col-span-2`}
            >
              <span className={fieldLabel}>Service Required *</span>
              <span className="relative block">
                <select
                  required
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={`${control} peer appearance-none pr-10`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICES.map((item) => (
                    <option key={item.title}>{item.title}</option>
                  ))}
                  <option>Multiple services / Not sure yet</option>
                </select>
                <Icon
                  kind="chevron"
                  className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 transition-[rotate,color] duration-300 peer-focus:text-brand peer-open:rotate-180"
                />
              </span>
            </motion.label>

            <motion.label
              initial={reduced ? false : { opacity: 0.18, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: reduced ? 0 : 0.45 }}
              className={`${field} sm:col-span-2`}
            >
              <span className={fieldLabel}>Project Description *</span>
              <textarea
                name="description"
                required
                rows={4}
                placeholder="A little about what you have in mind…"
                className={`${control} resize-y p-3`}
              />
            </motion.label>

            <p className="text-sm leading-relaxed text-muted sm:col-span-2">
              Demo form. Your details stay on this page and are not sent.
            </p>
            <button
              type="submit"
              onMouseMove={onMouseMove}
              onMouseLeave={onMouseLeave}
              className={`${orangeButton} ${motionButton} cursor-pointer justify-self-start hover:shadow-[0_0_30px_#ff6a0055] sm:col-span-2`}
            >
              SEND YOUR MESSAGE <Icon className={motionArrow} />
            </button>
            <p
              role="status"
              className={`text-sm text-paper sm:col-span-2 ${
                enquiry ? 'border-l-2 border-brand pl-3' : 'empty:hidden'
              }`}
            >
              {enquiry}
            </p>
          </form>
        </div>
      </section>

      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        onClose={() => {
          setDetail(null)
          if (focusEnquiry.current) {
            focusEnquiry.current = false
            window.location.hash = 'contact'
            document.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true })
          } else {
            opener.current?.focus()
          }
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(660px,calc(100%_-_2rem))] overflow-auto border border-white/25 bg-panel p-0 text-paper backdrop:bg-ink/85"
      >
        {detail && (
          <div className="relative">
            <button
              autoFocus
              onClick={() => dialog.current?.close()}
              aria-label="Close details"
              className={`${round} absolute top-4 right-4 z-10 bg-ink`}
            >
              <Icon kind="close" />
            </button>
            {detail.image && <Art name={detail.image} className="aspect-[1.8] w-full object-cover" />}
            <div className={`p-6 md:p-9 ${detail.image ? '' : 'pt-18 md:pt-16'}`}>
              <Label>{detail.category}</Label>
              <h2
                id="detail-title"
                className="pr-7 text-4xl leading-none font-bold tracking-[-.065em] uppercase md:text-5xl"
              >
                {detail.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{detail.copy}</p>
              {detail.service && (
                <button
                  className={`${orangeButton} mt-7 cursor-pointer`}
                  onClick={() => {
                    setService(detail.service ?? '')
                    focusEnquiry.current = true
                    dialog.current?.close()
                  }}
                >
                  ENQUIRE ABOUT THIS SERVICE <Icon />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
