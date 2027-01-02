import { Icon, Logo } from '@/components/ui/Icons'
import { eyebrow, wrap } from '@/components/ui/styles'
import { CONTACT_DETAILS, NAV_ITEMS } from '@/data/site'

export default function FooterSection() {
  return (
    <footer className="overflow-hidden border-t border-white/15 bg-panel">
      <div className={`${wrap} pt-12`}>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className={`${eyebrow} mt-4 text-brand`}>Plan. Create. Grow.</p>
          </div>

          <nav aria-label="Footer navigation">
            <p className={`${eyebrow} mb-2 text-paper`}>Navigate</p>
            <div className="grid grid-cols-2">
              {NAV_ITEMS.map(({ label, id }) => (
                <a key={id} href={`#${id}`} className="flex min-h-11 items-center text-muted hover:text-brand">
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <div>
            <p className={`${eyebrow} mb-3 text-paper`}>Contact</p>
            <ul className="grid gap-2 text-sm leading-relaxed text-muted">
              {CONTACT_DETAILS.filter(
                (item) => item.label !== 'Instagram' && item.label !== 'LinkedIn',
              ).map((item) => (
                <li key={item.label}>
                  {item.label}: {item.value}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={`${eyebrow} mb-3 text-paper`}>Social</p>
            <div className="flex items-center gap-3">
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
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-4 font-mono text-sm text-muted">
          <span>© {new Date().getFullYear()} Kiteway Media.</span>
          <a href="#home" className="flex min-h-11 items-center gap-2 hover:text-brand">
            BACK TO TOP <Icon />
          </a>
        </div>

        <p
          aria-hidden="true"
          className="pb-2 text-center text-[clamp(2.35rem,12.2vw,12rem)] leading-[.77] font-bold tracking-[-.095em] whitespace-nowrap text-[#262626]"
        >
          KITEWAY MEDIA
        </p>
      </div>
    </footer>
  )
}
