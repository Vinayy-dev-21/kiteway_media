import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from 'react'

const nav = [['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Work', 'work'], ['Process', 'process'], ['Contact', 'contact']]
const services = [
  ['Digital Marketing', 'Campaigns built around the right audience, the right channels, and results you can measure.', 'From channel planning to paid campaigns and ongoing optimization, we build a clear path from first impression to action.'],
  ['Social Media Management', 'Build a recognizable voice and give your audience a reason to keep coming back.', 'We shape content calendars, create platform-native posts, and use audience feedback to improve what goes out next.'],
  ['Search Engine Optimization', 'Get found by the people who are already looking for what you do.', 'We look at technical health, search intent, and content opportunities to create an actionable organic growth plan.'],
  ['Branding & Graphic Design', 'Distinct identities that make you unmistakable, wherever you show up.', 'We turn positioning into a visual language, with identity systems, art direction, and guidelines that hold up in the real world.'],
  ['Website Design & Development', 'Fast, thoughtful digital experiences that make every click count.', 'We connect UX, visual design, and development to build accessible sites that work across devices.'],
  ['Content & Video Production', 'Stories with a point of view, made to move across screens and formats.', 'From concept and scripting to production and editing, we create still and moving content designed for its intended channel.'],
]
const projects = [
  { title: 'Redline Energy', category: 'Brand identity / Packaging', image: 'redline', copy: 'A high-voltage identity for a concept energy drink, built around a single slash of motion.' },
  { title: 'Form & Field', category: 'Web design / Development', image: 'form-field', copy: 'An editorial portfolio concept for an architecture practice. Quiet typography lets the spaces speak.' },
  { title: 'Velocity Club', category: 'Social / Creative advertising', image: 'velocity', copy: 'A launch campaign concept that captures the explosive energy of performance footwear.' },
  { title: 'Afterlight', category: 'Art direction / Video', image: 'afterlight', copy: 'A cinematic campaign concept that uses light, fabric, and movement to build a world around a single figure.' },
]
const benefits = [
  ['Strategic Thinking', 'We start with the problem, not the deliverable. Every creative decision has a reason behind it.'],
  ['Creative Excellence', 'We make distinctive work that stays coherent from the first impression to the smallest detail.'],
  ['Data-Driven Decisions', 'We use clear signals to learn what’s working, what isn’t, and where to focus next.'],
  ['Innovative Solutions', 'We pick emerging tools and formats when they make the experience better, not just newer.'],
  ['Client-Focused Approach', 'You’ll know what we’re making, why we’re making it, and where your input matters most.'],
]
const stages = [
  ['Plan', 'Get to know your brand, audience, and goals. Turn what we learn into a clear strategy.'],
  ['Create', 'Develop the concepts, identities, campaigns, and digital experiences that bring it to life.'],
  ['Execute', 'Launch the work, check that everything performs as intended, and make adjustments.'],
  ['Grow', 'Measure results, refine the strategy, and build on what works.'],
]
const quotes = [
  ['“[A client quote about the creative collaboration will appear here.]”', '[Client name]', '[Company name]'],
  ['“[A client quote about the website project will appear here.]”', '[Client name]', '[Company name]'],
  ['“[A client quote about campaign performance will appear here.]”', '[Client name]', '[Company name]'],
]
const wrap = 'mx-auto w-full max-w-[1600px] px-6 md:px-12 xl:px-16'
const section = 'scroll-mt-24 py-20 md:py-28 xl:py-36'
const heading = 'text-[clamp(2.7rem,6.6vw,7.2rem)] leading-[.9] font-bold tracking-[-.075em] uppercase'
const eyebrow = 'font-mono text-[14px] font-medium tracking-[.15em] uppercase'
const button = 'inline-flex min-h-13 items-center justify-center gap-5 rounded-full px-6 font-mono text-[14px] font-semibold tracking-[-.025em] transition duration-300'
const orangeButton = `${button} bg-brand text-ink hover:bg-paper hover:-translate-y-0.5`
const round = 'grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 transition hover:border-brand hover:bg-brand hover:text-ink'
const desktopMotion = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const motionButton = 'group/cta relative isolate overflow-hidden bg-[linear-gradient(110deg,transparent_35%,#ffffff65_50%,transparent_65%)] bg-[length:250%_100%] bg-right motion-safe:hover:animate-[sweep_.85s_ease-out] motion-safe:active:scale-[.97]'
const motionArrow = 'transition-transform duration-300 motion-safe:group-hover/cta:translate-x-0.5 motion-safe:group-hover/cta:-translate-y-0.5'
const lift = 'motion-safe:group-[.in-view]/reveal:animate-[detail-rise_.65s_cubic-bezier(.2,.75,.24,1)_var(--delay,0ms)_both]'
const field = `group/field relative grid min-w-0 gap-2 text-sm text-paper ${lift}`
const control = 'min-h-12 w-full min-w-0 border border-white/20 bg-ink px-3 text-base transition-[border-color,box-shadow] duration-300 placeholder:text-muted focus:border-brand focus:shadow-[0_0_0_1px_#ff6a0040]'
const fieldLabel = 'justify-self-start origin-left transition-[color,transform] duration-300 group-focus-within/field:text-brand motion-safe:group-focus-within/field:-translate-y-0.5'
const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

function Words({ text, start = 0, accent = false }: { text: string; start?: number; accent?: boolean }) {
  return <span className={accent ? 'text-brand' : undefined}>{text.split(' ').map((word, i) => (
    <span key={i}>{i > 0 && ' '}<span className="inline-block [clip-path:inset(-.14em_-.12em_-.1em)]"><span style={{ animationDelay: `${(start + i) * 63}ms` }} className="inline-block motion-safe:group-[.in-view]/reveal:animate-[word-rise_.86s_cubic-bezier(.2,.75,.24,1)_both]">{accent ? <span className="motion-safe:animate-[glint_8s_linear_infinite] motion-safe:bg-[linear-gradient(105deg,#ff6a00_25%,#ff9b53_48%,#ff6a00_68%)] motion-safe:bg-[length:235%_100%] motion-safe:bg-clip-text motion-safe:text-transparent">{word}</span> : word}</span></span></span>
  ))}</span>
}

const embers = [[26, 44, 2], [34, 23, 1], [73, 24, 2], [82, 36, 1], [67, 60, 2], [78, 67, 2], [59, 76, 1], [37, 69, 2], [87, 52, 1], [50, 22, 1]]

function FlightAtmosphere() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
    <svg viewBox="0 0 1000 800" className="absolute inset-0 size-full opacity-55 motion-safe:animate-[orbit_20s_ease-in-out_infinite] [transform-origin:57%_48%]">
      <defs><linearGradient id="hero-chrome" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#33312f" stopOpacity="0" /><stop offset=".38" stopColor="#c2b9ae" stopOpacity=".25" /><stop offset=".58" stopColor="#f5f3ef" stopOpacity=".65" /><stop offset=".76" stopColor="#b06d42" stopOpacity=".28" /><stop offset="1" stopColor="#33312f" stopOpacity="0" /></linearGradient></defs>
      <g fill="none" stroke="url(#hero-chrome)" strokeWidth="1.7">
        <path d="M661 209c137 37 222 107 201 190-10 43-52 83-116 116" />
        <path d="M630 566c-181 46-376 10-421-60-20-31-12-70 31-115" />
      </g>
    </svg>
    <div className="absolute inset-0 transition-transform duration-700 [transform:translate3d(calc(var(--orbit-x,0px)*.34),calc(var(--orbit-y,0px)*.45),0)]">
      {embers.map(([x, y, size], i) => <i key={i} className="absolute rounded-full bg-brand opacity-0 shadow-[0_0_9px_2px_#ff6a0060] motion-safe:animate-[ember_8s_ease-in-out_infinite]" style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${-i * 1.1}s` }} />)}
    </div>
  </div>
}

function Icon({ kind = 'diagonal', className = '' }: { kind?: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    diagonal: <path d="M5 19 19 5M7 5h12v12" />,
    down: <path d="M12 4v15m-6-6 6 6 6-6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    right: <path d="M4 12h15m-6-6 6 6-6 6" />,
    left: <path d="M20 12H5m6 6-6-6 6-6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M4 8h16M4 16h16" />,
    '0': <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></>,
    '1': <><path d="M4 4h12v10H9l-5 4V4Z"/><path d="M10 17h5l5 4V9h-2"/></>,
    '2': <><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 11l2-2 2 1 2-3"/></>,
    '3': <><path d="m12 2 10 10-10 10L2 12 12 2Z"/><path d="M12 2v20M2 12h20"/></>,
    '4': <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8h20m-12 3-3 3 3 3m4-6 3 3-3 3"/></>,
    '5': <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 8 6 4-6 4V8Z"/></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`size-5 ${className}`}>{paths[kind]}</svg>
}

function Plane({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 48 48" className={className}><path fill="currentColor" d="M2 23 46 4 34 43 23 30l17-21-24 17z"/><path fill="currentColor" opacity=".65" d="m17 28 5 3-3 9z"/></svg>
}

function Logo() {
  return <a href="#home" aria-label="Kiteway Media home" className="inline-flex min-h-11 items-center gap-2.5">
    <Plane className="size-9 text-brand" />
    <span className="grid font-display leading-none"><span className="text-[23px] font-bold tracking-[-.075em]">KITEWAY</span><span className="mt-1 font-mono text-xs leading-none tracking-[.5em]">MEDIA</span></span>
  </a>
}

function Label({ children }: { children: ReactNode }) {
  return <p className={`${eyebrow} mb-5 flex items-center gap-3 text-brand`}><span className="size-2 shrink-0 bg-brand" />{children}</p>
}

function Art({ name, className = '', eager = false }: { name: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div aria-hidden="true" className={`grid place-items-center bg-[#18100a] ${className}`}><Plane className="size-[48%] text-brand" /></div>
    : <img src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt="" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className={className} />
}

function magnetic(event: MouseEvent<HTMLElement>) {
  if (!window.matchMedia(desktopMotion).matches) return
  const target = event.currentTarget
  const rect = target.getBoundingClientRect()
  target.style.translate = `${(event.clientX - rect.left - rect.width / 2) * .09}px ${(event.clientY - rect.top - rect.height / 2) * .16}px`
}

function resetMagnet(event: MouseEvent<HTMLElement>) { event.currentTarget.style.translate = '' }

function Action({ href, children, primary = true }: { href: string; children: ReactNode; primary?: boolean }) {
  return <a href={href} onMouseMove={magnetic} onMouseLeave={(e) => { e.currentTarget.style.translate = '' }} className={primary ? orangeButton : `${button} border border-paper/35 hover:border-brand hover:text-brand`}>{children}<Icon /></a>
}

type Detail = { title: string; category: string; copy: string; image?: string; service?: string }

export default function App() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [benefit, setBenefit] = useState<number | null>(0)
  const [quote, setQuote] = useState(0)
  const [detail, setDetail] = useState<Detail | null>(null)
  const [service, setService] = useState('')
  const [enquiry, setEnquiry] = useState('')
  const [marqueePaused, setMarqueePaused] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLElement>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const trail = useRef<HTMLDivElement>(null)
  const contactArt = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const focusEnquiry = useRef(false)

  useEffect(() => {
    const motion = window.matchMedia(desktopMotion)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scrollFrame = 0
    const onScroll = () => {
      scrollFrame = 0
      const y = window.scrollY
      setScrolled(y > 28)
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${total > 0 ? y / total : 0})`
      const current = [...nav].reverse().find(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * .37)
      setActive(current?.[1] ?? 'home')
      if (hero.current && !reduced.matches) hero.current.style.setProperty('--scroll-depth', `${Math.min(y * .12, 72)}px`)
      const contact = contactArt.current?.parentElement?.getBoundingClientRect()
      if (contact && contactArt.current && !reduced.matches && contact.bottom > 0 && contact.top < window.innerHeight) {
        contactArt.current.style.setProperty('--contact-depth', `${Math.max(-26, Math.min(26, (window.innerHeight / 2 - contact.top - contact.height / 2) * .075))}px`)
      }
    }
    const scheduleScroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(onScroll) }
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in-view')
        reveal.unobserve(entry.target)
      })
    }, { threshold: .1 })
    document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el))
    let cursorFrame = 0
    let visible = false
    let x = 0, y = 0, tx = 0, ty = 0, px = 0, py = 0
    const paintCursor = () => {
      cursorFrame = 0
      x += (tx - x) * .48
      y += (ty - y) * .48
      px += (tx - px) * .19
      py += (ty - py) * .19
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px,${y}px,0)`
      if (trail.current) trail.current.style.transform = `translate3d(${px}px,${py}px,0)`
      if (visible && Math.abs(tx - px) + Math.abs(ty - py) > .25) cursorFrame = requestAnimationFrame(paintCursor)
    }
    const hideCursor = () => {
      visible = false
      if (cursor.current) cursor.current.style.opacity = '0'
      if (trail.current) trail.current.style.opacity = '0'
      cancelAnimationFrame(cursorFrame)
      cursorFrame = 0
    }
    const onPointer = (event: PointerEvent) => {
      if (!cursor.current || event.pointerType !== 'mouse' || !motion.matches || !(event.target instanceof Element)) { hideCursor(); return }
      tx = event.clientX
      ty = event.clientY
      if (!visible) { x = px = tx; y = py = ty; visible = true; paintCursor() }
      const interactive = !!event.target.closest('button, a, input, textarea, select, label')
      cursor.current.dataset.interactive = String(interactive)
      cursor.current.style.opacity = '1'
      if (trail.current) trail.current.style.opacity = interactive ? '.17' : '.42'
      if (!cursorFrame) cursorFrame = requestAnimationFrame(paintCursor)
    }
    onScroll()
    window.addEventListener('scroll', scheduleScroll, { passive: true })
    window.addEventListener('resize', scheduleScroll)
    motion.addEventListener('change', hideCursor)
    window.addEventListener('blur', hideCursor)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', hideCursor)
    return () => {
      reveal.disconnect()
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(cursorFrame)
      window.removeEventListener('scroll', scheduleScroll)
      window.removeEventListener('resize', scheduleScroll)
      motion.removeEventListener('change', hideCursor)
      window.removeEventListener('blur', hideCursor)
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', hideCursor)
    }
  }, [])

  useEffect(() => {
    if (detail && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [detail])

  function showDetail(item: Detail, trigger: HTMLElement) {
    opener.current = trigger
    setDetail(item)
  }

  function moveHero(event: MouseEvent<HTMLElement>) {
    if (!window.matchMedia(desktopMotion).matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    hero.current?.style.setProperty('--orbit-x', `${((event.clientX - rect.left) / rect.width - .5) * 34}px`)
    hero.current?.style.setProperty('--orbit-y', `${((event.clientY - rect.top) / rect.height - .5) * 26}px`)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    setEnquiry(`Thanks, ${values.get('name')}. Your ${values.get('service')} enquiry was previewed here. No message was sent or stored.`)
  }

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-[90] -translate-y-[180%] bg-paper px-5 py-3 text-ink focus:translate-y-0">Skip to content</a>
      <div ref={progress} aria-hidden="true" className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-brand motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out" />
      <div ref={trail} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[69] hidden opacity-0 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"><div className="size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand" /></div>
      <div ref={cursor} aria-hidden="true" className="group/cursor pointer-events-none fixed top-0 left-0 z-[70] hidden opacity-0 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"><div className="size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-1 ring-ink transition-transform duration-300 group-data-[interactive=true]/cursor:scale-[2.15] group-data-[interactive=true]/cursor:bg-brand/45" /></div>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${scrolled || menu ? 'border-white/10 bg-ink/95 backdrop-blur-md' : 'border-transparent bg-transparent backdrop-blur-none'}`} onKeyDown={(e) => { if (e.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus() } }}>
        <div className={`${wrap} grid min-h-[78px] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]`}>
          <div className="justify-self-start"><Logo /></div>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`group relative flex min-h-11 items-center font-mono text-[14px] uppercase transition hover:text-paper ${active === id ? 'text-paper' : 'text-muted'}`}>{label}<span className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-brand transition-transform group-hover:scale-x-100 ${active === id ? 'scale-x-100' : 'scale-x-0'}`} /></a>)}
          </nav>
          <a href="#contact" onMouseMove={magnetic} onMouseLeave={resetMagnet} className={`${orangeButton} ${motionButton} hidden min-h-11 gap-3 px-5 lg:inline-flex lg:justify-self-end`}>LET’S TALK <Icon className={`size-4 ${motionArrow}`} /></a>
          <button ref={menuButton} className={`${round} lg:hidden`} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon kind={menu ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobile-nav" aria-label="Mobile navigation" inert={!menu} aria-hidden={!menu} className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(.2,.75,.24,1)] lg:hidden ${menu ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="min-h-0 overflow-hidden"><div className={`${wrap} pb-6`}>
            {nav.map(([label, id], i) => <a key={id} href={`#${id}`} onClick={() => { setMenu(false); menuButton.current?.focus({ preventScroll: true }) }} aria-current={active === id ? 'location' : undefined} style={{ animationDelay: `${i * 38}ms` }} className={`flex min-h-12 items-center justify-between border-t border-white/15 text-lg uppercase transition-colors hover:text-brand ${active === id ? 'text-brand' : ''} ${menu ? 'motion-safe:animate-[detail-rise_.44s_ease-out_both]' : ''}`}>{label}<Icon /></a>)}
          </div></div>
        </nav>
      </header>

      <main id="main">
        <section id="home" ref={hero} onMouseMove={moveHero} onMouseLeave={() => { hero.current?.style.removeProperty('--orbit-x'); hero.current?.style.removeProperty('--orbit-y') }} className="relative isolate overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_46%,#1c0e06_0%,#080808_62%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute right-[-13%] top-[28%] -z-10 aspect-[5/4] w-[105%] opacity-75 md:right-[-6%] md:top-[12%] md:w-[77%] md:opacity-100 lg:right-[-2%] lg:top-[6%] lg:w-[71%] 2xl:right-[1%] motion-safe:translate-y-(--scroll-depth)">
            <div className="absolute inset-0 transition-transform duration-700 ease-out [perspective:1150px] motion-safe:[transform:translate3d(var(--orbit-x,0px),var(--orbit-y,0px),0)]">
              <Art name="flight" eager className="size-full object-contain mix-blend-screen motion-safe:animate-[sculpture_15s_ease-in-out_infinite] [mask-image:radial-gradient(ellipse_at_57%_47%,black_36%,transparent_75%)]" />
            </div>
            <FlightAtmosphere />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-[106px] right-6 left-6 -z-10 border-x border-white/[.09] md:right-12 md:left-12 xl:right-16 xl:left-16">
            <span className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 font-mono text-muted">+</span>
            <span className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 font-mono text-muted">+</span>
            <span className="absolute right-0 bottom-0 translate-x-1/2 translate-y-1/2 font-mono text-muted">+</span>
          </div>
          <div className={`${wrap} flex min-h-[min(860px,100svh)] flex-col justify-between pb-6 pt-[123px] md:pb-8 md:pt-[145px] lg:min-h-[max(755px,91svh)]`}>
            <p className={`${eyebrow} absolute top-[122px] right-19 hidden text-muted xl:block`}>Plan. Create. Grow.</p>
            <div className="pl-3 md:pl-7 xl:pl-9">
              <div className={`${eyebrow} mb-6 flex items-center gap-3 md:mb-7`}><span className="size-2 bg-brand shadow-[0_0_16px_#ff6a00]"/><span>Independent creative agency</span></div>
              <h1 className="group/reveal in-view font-display text-[clamp(2.55rem,9.1vw,5.7rem)] leading-[.91] font-bold tracking-[-.079em] sm:text-[clamp(3.5rem,8.8vw,7.9rem)] lg:text-[clamp(5rem,7.45vw,8.4rem)]">
                {['WE TURN', 'CREATIVE IDEAS', 'INTO DIGITAL', 'IMPACT.'].map((line, index) => <span key={line} className="block overflow-hidden pb-[.055em]"><Words text={line} start={index * 2} accent={index === 3} /></span>)}
              </h1>
              <div className="mt-6 max-w-[400px] md:mt-7">
                <p className="max-w-[360px] text-base leading-relaxed text-paper md:text-lg">We build powerful digital experiences, meaningful brands and marketing strategies that move businesses forward.</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-start md:mt-8">
                <Action href="#contact">LET’S BUILD SOMETHING</Action><Action href="#work" primary={false}>EXPLORE OUR WORK</Action>
              </div>
            </div>
            <div className="mt-9 flex items-center justify-between gap-4 border-t border-white/14 px-3 pt-3 md:px-7 xl:px-9">
              <a href="#about" className="group inline-flex min-h-11 items-center gap-3 font-mono text-[14px] uppercase tracking-wide text-muted hover:text-paper"><span className="grid size-10 place-items-center rounded-full border border-white/25 text-brand"><Icon kind="down" className="size-4 motion-safe:animate-[nudge_2s_ease-in-out_infinite]" /></span> Scroll to explore</a>
              <div className="hidden items-center gap-3 font-mono text-[14px] tracking-[.16em] text-muted sm:flex"><span className="text-brand">01</span><span className="h-px w-12 bg-white/25" /> FLIGHT MODE</div>
            </div>
          </div>
        </section>

        <div className="relative isolate flex items-center overflow-hidden border-y border-ink/15 bg-brand py-4 text-ink" aria-label="Strategy, Creativity, Innovation, Digital Growth, Brand Experience">
          <div aria-hidden="true" className="flex w-max shrink-0 motion-safe:animate-[marquee_33s_linear_infinite]" style={{ animationPlayState: marqueePaused ? 'paused' : 'running' }}>
            {[0, 1].map((n) => <div key={n} className="flex shrink-0 items-center">
              {['Strategy', 'Creativity', 'Innovation', 'Digital Growth', 'Brand Experience'].map((word, i) => <div key={word} className="flex shrink-0 items-center"><span className={`px-6 text-[clamp(1.7rem,3vw,3.5rem)] leading-tight font-bold tracking-[-.055em] uppercase md:px-8 ${i % 2 ? 'text-transparent [-webkit-text-stroke:1px_#080808]' : ''}`}>{word}</span><span className="text-2xl">✳</span></div>)}
            </div>)}
          </div>
          <button onClick={() => setMarqueePaused(!marqueePaused)} aria-label={marqueePaused ? 'Play marquee' : 'Pause marquee'} aria-pressed={marqueePaused} className="absolute right-3 grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-full bg-ink font-mono text-paper motion-reduce:hidden">{marqueePaused ? '▶' : 'Ⅱ'}</button>
        </div>

        <section id="about" className={`${wrap} ${section}`}>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div data-reveal className="group/reveal">
              <Label>01 / Who we are</Label>
              <h2 className="text-[clamp(2.4rem,5.35vw,5.8rem)] leading-[.94] font-bold tracking-[-.075em] uppercase"><Words text="We don’t just create digital experiences." /><br /><Words text="We create impact." start={6} accent /></h2>
              <p className="mt-7 max-w-[460px] text-lg leading-relaxed text-muted">Kiteway Media is a creative digital marketing agency focused on helping brands stand out, connect with audiences and grow in the digital world.</p>
              <div className="mt-8"><Action href="#process" primary={false}>EXPLORE OUR APPROACH</Action></div>
            </div>
            <div data-reveal className="relative isolate aspect-[1.15] overflow-hidden border border-white/15 bg-[#130c08]">
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:44px_44px]" />
              <div aria-hidden="true" className="absolute right-5 bottom-5 z-10 font-mono text-[14px] text-paper">FIG 01. / MOMENTUM</div>
              <span aria-hidden="true" className="absolute left-4 top-4 z-10 font-mono text-brand">+</span>
              <Art name="flight" className="absolute inset-0 size-full scale-110 object-cover mix-blend-screen motion-safe:animate-[flight_14s_ease-in-out_infinite] [mask-image:radial-gradient(ellipse,black_40%,transparent_75%)]" />
              <span aria-hidden="true" className="absolute bottom-1 left-5 font-display text-7xl leading-none font-bold tracking-[-.12em] text-transparent [-webkit-text-stroke:1px_#ff6a00] md:text-9xl">01</span>
            </div>
          </div>
        </section>

        <section id="services" className={`${section} border-y border-white/10 bg-panel`}>
          <div className={wrap}>
            <div data-reveal className="group/reveal mb-12 flex flex-wrap items-end justify-between gap-7 md:mb-16">
              <div><Label>02 / What we do</Label><h2 className={heading}><Words text="Creative solutions." /><br /><Words text="Real growth." start={2} accent /></h2></div>
              <p className="max-w-[290px] text-base leading-relaxed text-muted">Six disciplines, one direction: work that moves your brand forward.</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
              {services.map(([title, copy, extended], i) => (
                <button key={title} data-reveal onMouseMove={(e) => {
                  if (!window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
                  const r = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty('--tilt-x', `${(0.5 - (e.clientY - r.top) / r.height) * 5}deg`)
                  e.currentTarget.style.setProperty('--tilt-y', `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`)
                }} onMouseLeave={(e) => { e.currentTarget.style.removeProperty('--tilt-x'); e.currentTarget.style.removeProperty('--tilt-y') }} onClick={(e) => showDetail({ title, category: 'Service', copy: extended, service: title }, e.currentTarget)} className={`group relative flex min-h-64 cursor-pointer flex-col items-start justify-between overflow-hidden border border-white/15 bg-ink p-6 text-left transition duration-300 hover:border-brand hover:shadow-[0_0_32px_#ff6a0020] md:p-8 motion-safe:[transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] ${i === 0 || i === 5 ? 'lg:col-span-5' : i === 1 || i === 4 ? 'lg:col-span-4' : 'lg:col-span-3'}`}>
                  <span className="flex w-full items-start justify-between text-brand"><Icon kind={`${i}`} className="size-10 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-6" /><span className={eyebrow}>0{i + 1}</span></span>
                  <span className="mt-8 block w-full pr-10"><span className="block text-2xl leading-tight font-bold tracking-[-.045em] uppercase">{title}</span><span className="mt-2 block max-w-[360px] text-[15px] leading-relaxed text-muted">{copy}</span></span>
                  <span className="absolute right-5 bottom-5 grid size-10 place-items-center rounded-full border border-white/20 transition group-hover:border-brand group-hover:bg-brand group-hover:text-ink"><Icon className="size-4" /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className={`${wrap} ${section}`}>
          <div data-reveal className="group/reveal mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-14"><div><Label>03 / Selected projects</Label><h2 className={heading}><Words text="Our work" /> <Words text="speaks." start={2} accent /></h2></div><p className={`${eyebrow} text-muted`}>Concept portfolio / 01—04</p></div>
          <div className="grid gap-x-5 gap-y-10 md:grid-cols-12 md:gap-y-14">
            {projects.map((project, i) => <article key={project.title} data-reveal className={i === 0 || i === 3 ? 'md:col-span-7' : 'md:col-span-5'}>
              <button onClick={(e) => showDetail({ ...project, category: `Sample project / ${project.category}` }, e.currentTarget)} aria-label={`View sample project: ${project.title}`} className="group block w-full cursor-pointer text-left">
                <span className="relative block aspect-[1.35] overflow-hidden bg-panel md:aspect-auto md:h-[clamp(260px,30vw,500px)]">
                  <Art name={project.image} className="size-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 bg-ink px-3 py-2 font-mono text-xs tracking-wider uppercase">Sample project</span>
                  <span className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-paper text-ink transition group-hover:bg-brand"><Icon /></span>
                </span>
                <span className="mt-4 flex flex-wrap items-baseline justify-between gap-2"><span className="text-3xl font-bold tracking-[-.06em]">{project.title}</span><span className="font-mono text-sm text-brand uppercase">{project.category}</span></span>
              </button>
              <p className="mt-2 max-w-lg text-base leading-relaxed text-muted">{project.copy}</p>
            </article>)}
          </div>
        </section>

        <section className={`${section} border-y border-white/10 bg-panel`}>
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
            <div data-reveal className="group/reveal relative">
              <Label>04 / The Kiteway difference</Label>
              <h2 className={heading}><Words text="Why brands" /><br /><Words text="move" start={2} /> <Words text="with us." start={3} accent /></h2>
              <Plane className="mt-7 hidden size-24 -rotate-12 text-brand lg:block motion-safe:animate-[flight_8s_ease-in-out_infinite]" />
            </div>
            <div data-reveal>
              {benefits.map(([title, copy], i) => <div key={title} className="border-b border-white/20 first:border-t">
                <button aria-expanded={benefit === i} aria-controls={`benefit-${i}`} onClick={() => setBenefit(benefit === i ? null : i)} className={`grid min-h-[70px] w-full cursor-pointer grid-cols-[2.3rem_1fr_auto] items-center gap-2 text-left hover:text-brand ${benefit === i ? 'text-brand' : ''}`}>
                  <span className="font-mono text-sm">0{i + 1}</span><span className="text-[clamp(1.25rem,2.3vw,2.15rem)] font-bold tracking-[-.045em]">{title}</span><Icon kind={benefit === i ? 'close' : 'plus'} />
                </button>
                <div id={`benefit-${i}`} hidden={benefit !== i} className="pb-5 pl-[2.8rem] text-base leading-relaxed text-muted">{copy}</div>
              </div>)}
            </div>
          </div>
        </section>

        <section id="process" className={`${wrap} ${section}`}>
          <div data-reveal className="group/reveal"><Label>05 / How we work</Label><h2 className={heading}><Words text="From first idea" /><br /><Words text="to" start={3} /> <Words text="real impact." start={4} accent /></h2></div>
          <div data-reveal className="group/process relative mt-12 grid gap-8 border-l border-brand/60 pl-6 sm:grid-cols-2 sm:border-0 sm:pl-0 lg:mt-17 lg:grid-cols-4 lg:gap-8">
            <div aria-hidden="true" className="absolute inset-x-0 top-[23px] hidden h-px bg-white/20 lg:block"><div className="h-full origin-left bg-brand motion-safe:scale-x-0 motion-safe:transition-transform motion-safe:duration-[1500ms] motion-safe:group-[.in-view]/process:scale-x-100" /></div>
            {stages.map(([title, copy], i) => <article key={title} className="relative">
              <span className="grid size-12 place-items-center rounded-full border border-brand bg-ink font-mono text-[14px] text-brand">0{i + 1}</span>
              <h3 className="mt-5 text-4xl leading-none font-bold tracking-[-.06em] uppercase">{title}</h3><p className="mt-3 max-w-[270px] text-base leading-relaxed text-muted">{copy}</p>
            </article>)}
          </div>
        </section>

        <section className={`${section} border-y border-white/10 bg-panel`} aria-label="Testimonials">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
            <div data-reveal className="group/reveal"><Label>06 / Testimonials</Label><h2 className="text-[clamp(2.35rem,4.8vw,5.1rem)] leading-[.91] font-bold tracking-[-.075em] uppercase"><Words text="Good words." /><br /><Words text="Great partnerships." start={2} accent /></h2></div>
            <div data-reveal className="border border-white/20 bg-ink p-6 md:p-9">
              <div className="flex items-center justify-between"><span aria-hidden="true" className="font-display text-7xl leading-[.8] text-brand">“</span><span className="font-mono text-xs tracking-widest text-muted uppercase">Testimonial placeholder</span></div>
              <div aria-live="polite">
                <div key={quote} className="motion-safe:animate-[headline_.45s_both]">
                  <blockquote className="mt-5 text-2xl leading-snug font-semibold tracking-[-.04em] md:text-3xl">{quotes[quote][0]}</blockquote>
                  <p className="mt-6 font-medium text-paper">{quotes[quote][1]}</p><p className="mt-1 text-sm text-muted">{quotes[quote][2]}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4"><span className="font-mono text-sm text-brand">0{quote + 1} / 0{quotes.length}</span><div className="flex gap-2"><button aria-label="Previous testimonial" className={round} onClick={() => setQuote((quote + quotes.length - 1) % quotes.length)}><Icon kind="left" /></button><button aria-label="Next testimonial" className={round} onClick={() => setQuote((quote + 1) % quotes.length)}><Icon kind="right" /></button></div></div>
            </div>
          </div>
        </section>

        <section id="contact" className={`${section} relative isolate overflow-hidden`}>
          <div ref={contactArt} className="pointer-events-none absolute -left-[12%] bottom-0 -z-10 w-[105%] lg:w-[65%] motion-safe:translate-y-(--contact-depth)">
            <Art name="flight" className="w-full opacity-65 mix-blend-screen [mask-image:radial-gradient(ellipse,black_28%,transparent_70%)]" />
          </div>
          <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_.85fr] lg:gap-16`}>
            <div data-reveal className="group/reveal">
              <Label>07 / Contact</Label>
              <h2 className="text-[clamp(2.65rem,6.1vw,6.7rem)] leading-[.9] font-bold tracking-[-.075em] uppercase"><Words text="Have a big idea?" /><br /><Words text="Let’s make it happen." start={4} accent /></h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-paper">Tell us what you’re building. Let’s create something extraordinary together.</p>
              <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-3 border-t border-white/25 pt-5 text-sm text-paper">
                {[['Email', '[Email address]'], ['Phone', '[Phone number]'], ['Location', '[City, country]'], ['Instagram', '[Profile link]'], ['LinkedIn', '[Profile link]']].map(([label, value], i) => <div key={label} style={delay(170 + i * 85)} className={`group/contact ${lift}`}><dt className="font-mono text-brand uppercase transition-colors duration-300 group-hover/contact:text-[#ff9850]">{label}</dt><dd className="mt-1">{i < 3 ? value : <span className="relative inline-block after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 group-hover/contact:after:scale-x-100">{value}</span>}</dd></div>)}
              </dl>
            </div>
            <form data-reveal onSubmit={submit} className="group/reveal grid gap-4 border border-white/20 bg-panel/95 p-5 transition-[transform,border-color,box-shadow] duration-500 hover:border-brand/40 hover:shadow-[0_16px_60px_#0008] sm:grid-cols-2 md:p-8 motion-safe:hover:-translate-y-0.5">
              {[
                ['Full Name', 'name', 'text', 'name', 'Your name', true],
                ['Email Address', 'email', 'email', 'email', 'you@example.com', true],
                ['Phone Number', 'phone', 'tel', 'tel', 'Your number', false],
                ['Company Name', 'company', 'text', 'organization', 'Your company', false],
              ].map(([label, name, type, auto, placeholder, required], i) => <label key={String(name)} style={delay(100 + i * 70)} className={field}><span className={fieldLabel}>{label}{required ? ' *' : ''}</span><input name={String(name)} type={String(type)} autoComplete={String(auto)} placeholder={String(placeholder)} required={Boolean(required)} className={control} /></label>)}
              <label style={delay(380)} className={`${field} sm:col-span-2`}><span className={fieldLabel}>Service Required *</span><span className="relative block"><select required name="service" value={service} onChange={(e) => setService(e.target.value)} className={`${control} peer appearance-none pr-10`}><option value="" disabled>Select a service</option>{services.map(([title]) => <option key={title}>{title}</option>)}<option>Multiple services / Not sure yet</option></select><Icon kind="chevron" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 transition-[rotate,color] duration-300 peer-focus:text-brand peer-open:rotate-180" /></span></label>
              <label style={delay(450)} className={`${field} sm:col-span-2`}><span className={fieldLabel}>Project Description *</span><textarea name="description" required rows={4} placeholder="A little about what you have in mind…" className={`${control} resize-y p-3`} /></label>
              <p className="text-sm leading-relaxed text-muted sm:col-span-2">Demo form. Your details stay on this page and are not sent.</p>
              <button type="submit" onMouseMove={magnetic} onMouseLeave={resetMagnet} className={`${orangeButton} ${motionButton} cursor-pointer justify-self-start hover:shadow-[0_0_30px_#ff6a0055] sm:col-span-2`}>SEND YOUR MESSAGE <Icon className={motionArrow} /></button>
              <p role="status" className={`text-sm text-paper sm:col-span-2 ${enquiry ? 'border-l-2 border-brand pl-3' : 'empty:hidden'}`}>{enquiry}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="overflow-hidden border-t border-white/15 bg-panel">
        <div className={`${wrap} pt-12`}>
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div><Logo /><p className={`${eyebrow} mt-4 text-brand`}>Plan. Create. Grow.</p></div>
            <nav aria-label="Footer navigation"><p className={`${eyebrow} mb-2 text-paper`}>Navigate</p><div className="grid grid-cols-2">{nav.map(([label, id]) => <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-muted hover:text-brand">{label}</a>)}</div></nav>
            <div><p className={`${eyebrow} mb-3 text-paper`}>Contact</p><ul className="grid gap-2 text-sm leading-relaxed text-muted"><li>Email: [Email address]</li><li>Phone: [Phone number]</li><li>Location: [City, country]</li></ul></div>
            <div><p className={`${eyebrow} mb-3 text-paper`}>Social</p><ul className="grid gap-2 text-sm leading-relaxed text-muted"><li>Instagram: [Profile link]</li><li>LinkedIn: [Profile link]</li></ul></div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-4 font-mono text-sm text-muted"><span>© {new Date().getFullYear()} Kiteway Media.</span><a href="#home" className="flex min-h-11 items-center gap-2 hover:text-brand">BACK TO TOP <Icon /></a></div>
          <p aria-hidden="true" className="pb-2 text-center text-[clamp(2.35rem,12.2vw,12rem)] leading-[.77] font-bold tracking-[-.095em] whitespace-nowrap text-[#262626]">KITEWAY MEDIA</p>
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="detail-title" onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close() }} onClose={() => {
        setDetail(null)
        if (focusEnquiry.current) {
          focusEnquiry.current = false
          window.location.hash = 'contact'
          document.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true })
        } else opener.current?.focus()
      }} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(660px,calc(100%_-_2rem))] overflow-auto border border-white/25 bg-panel p-0 text-paper backdrop:bg-ink/85">
        {detail && <div className="relative">
          <button autoFocus onClick={() => dialog.current?.close()} aria-label="Close details" className={`${round} absolute top-4 right-4 z-10 bg-ink`}><Icon kind="close" /></button>
          {detail.image && <Art name={detail.image} className="aspect-[1.8] w-full object-cover" />}
          <div className={`p-6 md:p-9 ${detail.image ? '' : 'pt-18 md:pt-16'}`}><Label>{detail.category}</Label><h2 id="detail-title" className="pr-7 text-4xl leading-none font-bold tracking-[-.065em] uppercase md:text-5xl">{detail.title}</h2><p className="mt-5 text-lg leading-relaxed text-muted">{detail.copy}</p>
            {detail.service && <button className={`${orangeButton} mt-7 cursor-pointer`} onClick={() => {
              setService(detail.service ?? '')
              focusEnquiry.current = true
              dialog.current?.close()
            }}>ENQUIRE ABOUT THIS SERVICE <Icon /></button>}
          </div>
        </div>}
      </dialog>
    </>
  )
}
