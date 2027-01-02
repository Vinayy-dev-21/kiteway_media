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
import ProcessSection from './ProcessSection'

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
    const name = String(values.get('name') ?? '')
    const email = String(values.get('email') ?? '')
    const phone = String(values.get('phone') ?? '')
    const company = String(values.get('company') ?? '')
    const selectedService = String(values.get('service') ?? '')
    const description = String(values.get('description') ?? '')

    const subject = encodeURIComponent(`Kiteway Media Enquiry — ${selectedService}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCompany: ${company || 'N/A'}\nService: ${selectedService}\n\nProject Description:\n${description}`,
    )

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=workskitewaymedia@gmail.com&su=${subject}&body=${body}`
    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    setEnquiry(
      `Opening Gmail to send this ${selectedService} enquiry to workskitewaymedia@gmail.com.`,
    )
  }

  return (
    <>
      <section
        id="services"
        className="flex min-h-[100svh] scroll-mt-20 items-start border-y border-white/10 bg-panel pt-18 pb-4 lg:h-[100svh] lg:pt-18 lg:pb-4"
      >
        <div className={wrap}>
          <Reveal className="mb-4 flex flex-wrap items-end justify-between gap-4 md:mb-5">
            <div>
              <Label>02 / What we do</Label>
              <h2 className="text-[clamp(2rem,4vw,4.2rem)] leading-[.9] font-bold tracking-[-.075em] uppercase">
                <Words text="Creative solutions." immediate />
                <br />
                <Words text="Real growth." start={2} accent immediate />
              </h2>
            </div>
            <p className="max-w-[290px] text-base leading-relaxed text-muted">
              Six disciplines, one direction: work that moves your brand forward.
            </p>
          </Reveal>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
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
                className="group relative flex h-full cursor-pointer flex-col items-start justify-between overflow-hidden border border-white/15 bg-ink p-4 text-left transition duration-300 hover:border-brand hover:shadow-[0_0_32px_#ff6a0020] motion-safe:[transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]"
              >
                <span className="flex w-full items-start justify-between text-brand">
                  <Icon kind={item.id} className="size-8 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-6" />
                  <span className={eyebrow}>0{i + 1}</span>
                </span>
                <span className="mt-3 block w-full pr-10">
                  <span className="block text-xl leading-tight font-bold tracking-[-.045em] uppercase">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-muted">
                    {item.copy}
                  </span>
                </span>
                <span className="absolute right-4 bottom-4 grid size-9 place-items-center rounded-full border border-white/20 transition group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                  <Icon className="size-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* <section id="work" className={`${wrap} ${section}`}>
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
      </section> */}

      <ProcessSection />

      <section
        id="contact"
        className="relative isolate flex min-h-[100svh] scroll-mt-20 items-start overflow-hidden pt-18 pb-4 lg:h-[100svh] lg:pt-18 lg:pb-4"
      >
        <div
          ref={contactArt}
          className="pointer-events-none absolute -left-[12%] bottom-0 -z-10 w-[105%] opacity-50 lg:w-[65%] motion-safe:translate-y-(--contact-depth)"
        >
          <Art
            name="flight"
            className="w-full mix-blend-screen [mask-image:radial-gradient(ellipse,black_28%,transparent_70%)]"
          />
        </div>

        <div className={`${wrap} grid w-full gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-8`}>
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-4">
              <Label>06 / Contact</Label>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-mono text-[11px] tracking-widest text-brand uppercase">
                <span className="size-1.5 rounded-full bg-brand motion-safe:animate-pulse" />
                Accepting new projects
              </span>
            </div>
            <h2 className="text-[clamp(2.2rem,4.6vw,4.8rem)] leading-[.9] font-bold tracking-[-.075em] uppercase">
              <Words text="Have a big idea?" immediate />
              <br />
              <Words text="Let’s make it happen." start={4} accent immediate />
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper md:text-lg">
              Tell us what you’re building. Let’s create something extraordinary together.
            </p>
            <dl className="mt-5 grid w-full max-w-xl gap-2 text-sm text-paper">
              {CONTACT_DETAILS.filter(
                (item) => item.label !== 'Instagram' && item.label !== 'LinkedIn',
              ).map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={reduced ? false : { opacity: 0.18, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.65, delay: reduced ? 0 : 0.17 + i * 0.085 }}
                  className="group/contact flex items-center justify-between gap-4 border border-white/25 bg-ink/80 px-4 py-2.5 backdrop-blur-sm transition-all duration-300 hover:border-brand hover:bg-brand/15 hover:shadow-[0_0_24px_#ff6a0020]"
                >
                  <dt className="font-mono text-xs tracking-[.16em] text-brand uppercase transition-colors duration-300 group-hover/contact:text-[#ff9850]">
                    {item.label}
                  </dt>
                  <dd className="flex items-center gap-2 font-medium text-paper/90 transition-colors duration-300 group-hover/contact:text-paper">
                    <span>{item.value}</span>
                  </dd>
                </motion.div>
              ))}
            </dl>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.instagram.com/kitewaymedia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full bg-paper text-ink transition hover:bg-brand hover:text-ink"
              >
                <Icon kind="instagram" className="size-4" />
              </a>
              <a
                href={
                  CONTACT_DETAILS.find((c) => c.label === 'LinkedIn')?.value.startsWith('http')
                    ? CONTACT_DETAILS.find((c) => c.label === 'LinkedIn')?.value
                    : '#contact'
                }
                target={
                  CONTACT_DETAILS.find((c) => c.label === 'LinkedIn')?.value.startsWith('http')
                    ? '_blank'
                    : undefined
                }
                rel={
                  CONTACT_DETAILS.find((c) => c.label === 'LinkedIn')?.value.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full bg-paper text-ink transition hover:bg-brand hover:text-ink"
              >
                <Icon kind="linkedin" className="size-4" />
              </a>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="relative grid gap-3 border border-white/20 bg-panel/90 p-5 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-500 hover:border-brand/50 hover:shadow-[0_16px_60px_#ff6a0018] sm:grid-cols-2 md:p-6"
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
                className="group/field relative grid min-w-0 gap-1"
              >
                <span className="font-mono text-[11px] tracking-[.15em] text-muted uppercase transition-colors duration-300 group-focus-within/field:text-brand">
                  {label}
                  {required ? ' *' : ''}
                </span>
                <input
                  name={String(name)}
                  type={String(type)}
                  autoComplete={String(auto)}
                  placeholder={String(placeholder)}
                  required={Boolean(required)}
                  className="min-h-10 w-full min-w-0 border-0 border-b border-white/25 bg-transparent px-0 py-1.5 text-base text-paper transition-colors duration-300 placeholder:text-white/30 focus:border-brand focus:outline-none"
                />
              </motion.label>
            ))}

            <motion.label
              initial={reduced ? false : { opacity: 0.18, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: reduced ? 0 : 0.38 }}
              className="group/field relative grid min-w-0 gap-1 sm:col-span-2"
            >
              <span className="font-mono text-[11px] tracking-[.15em] text-muted uppercase transition-colors duration-300 group-focus-within/field:text-brand">
                Service Required *
              </span>
              <span className="relative block">
                <select
                  required
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="peer min-h-10 w-full min-w-0 appearance-none border-0 border-b border-white/25 bg-transparent px-0 py-1.5 pr-8 text-base text-paper transition-colors duration-300 focus:border-brand focus:outline-none [&>option]:bg-panel [&>option]:text-paper"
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
                  className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 transition-[rotate,color] duration-300 peer-focus:text-brand peer-open:rotate-180"
                />
              </span>
            </motion.label>

            <motion.label
              initial={reduced ? false : { opacity: 0.18, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: reduced ? 0 : 0.45 }}
              className="group/field relative grid min-w-0 gap-1 sm:col-span-2"
            >
              <span className="font-mono text-[11px] tracking-[.15em] text-muted uppercase transition-colors duration-300 group-focus-within/field:text-brand">
                Project Description *
              </span>
              <textarea
                name="description"
                required
                rows={2}
                placeholder="A little about what you have in mind…"
                className="w-full min-w-0 resize-none border-0 border-b border-white/25 bg-transparent px-0 py-1.5 text-base text-paper transition-colors duration-300 placeholder:text-white/30 focus:border-brand focus:outline-none"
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
