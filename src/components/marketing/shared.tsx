'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { NavMenu, NavMenuCard } from '@/components/ui/NavMenu'
import { ProgressBar } from '@/components/ui/ProgressBar'

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/product', label: 'Product' },
  { href: '/service', label: 'Service' },
  { href: '/clients', label: 'Clients' },
  { href: '/pricing', label: 'Pricing' },
]

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const navListRef = useRef<HTMLUListElement>(null)
  const lensRef = useRef<HTMLSpanElement>(null)
  const mobileRowRef = useRef<HTMLElement>(null)

  // The mobile row scrolls sideways; keep the current page's link in view.
  useEffect(() => {
    const row = mobileRowRef.current
    const active = row?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!row || !active) return
    const rightEdge = active.getBoundingClientRect().right - row.getBoundingClientRect().left + row.scrollLeft
    row.scrollLeft = Math.max(0, rightEdge - row.clientWidth + 40)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLLIElement>) => {
    const li = e.currentTarget
    const list = navListRef.current
    const lens = lensRef.current
    if (!list || !lens) return

    const liRect = li.getBoundingClientRect()
    const listRect = list.getBoundingClientRect()
    const left = liRect.left - listRect.left

    lens.style.display = 'flex'
    lens.style.width = `${liRect.width}px`
    lens.style.transform = `translateX(${left}px) scale(1.18, 1.32)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    const lens = lensRef.current
    if (lens) lens.style.display = 'none'
  }, [])

  return (
    <header
      className="landing-nav landing-nav-header fixed top-0 left-0 right-0 z-50"
      data-scrolled={scrolled}
    >
      <div
        className="nav-glass-frame landing-nav-frame mx-auto"
        data-scrolled={scrolled}
      >
        {/* Top row: logo + desktop nav / mobile CTA */}
        <div className="flex items-center justify-between">
          <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <img src="/logo.svg" alt="Birdiva" style={{ width: 80, height: 19 }} />
          </Link>

          <nav className="hidden md:flex items-center" aria-label="Main navigation">
            <ul
              ref={navListRef}
              onMouseLeave={handleMouseLeave}
              className="flex list-none"
              style={{ margin: 0, padding: 0, position: 'relative' }}
            >
              {NAV_ITEMS.map(({ href, label }) => (
                <li
                  key={href}
                  className="flex"
                  onMouseEnter={handleMouseEnter}
                >
                  {href === '/solutions' ? (
                    <NavMenu
                      label={label}
                      triggerClassName="nav-glass-tab landing-nav-link"
                      triggerStyle={{ color: pathname === href ? 'var(--color-brand)' : 'var(--color-text-primary)' }}
                      footer={<SolutionsMenuFooter />}
                    >
                      <SolutionsMenuCards />
                    </NavMenu>
                  ) : (
                    <Link
                      href={href}
                      className="nav-glass-tab landing-nav-link"
                      style={{ color: pathname === href ? 'var(--color-brand)' : 'var(--color-text-primary)' }}
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
              <span ref={lensRef} className="nav-glass-lens" />
            </ul>
            <Link href="/contact" className="ml-4 whitespace-nowrap" style={{ textDecoration: 'none', flexShrink: 0 }}>
              <Button variant="primary" size="md">Talk to us</Button>
            </Link>
          </nav>

          <Link href="/contact" className="md:hidden" style={{ textDecoration: 'none' }}>
            <Button variant="primary" size="sm">Talk to us</Button>
          </Link>
        </div>

        {/* Mobile nav links row */}
        <nav ref={mobileRowRef} className="md:hidden flex items-center gap-1 mt-2 overflow-x-auto landing-nav-mobile-row" aria-label="Main navigation">
          {NAV_ITEMS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="landing-nav-link landing-nav-link--mobile"
              aria-current={pathname === href ? 'page' : undefined}
              style={{ color: pathname === href ? 'var(--color-brand)' : 'var(--color-text-primary)' }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

/* Solutions dropdown — previews of what each section of /solutions covers. */
function SolutionsMenuCards() {
  return (
    <>
      <NavMenuCard
        href="/solutions#founders"
        eyebrow="For founders"
        title="GTM to first leads"
        description="No sales team? Generate your go-to-market and launch campaigns automatically."
        preview={
          <span className="nav-preview-steps">
            <PreviewRow label="GTM generated" meta="Done" />
            <PreviewRow label="LinkedIn campaign" meta="Live" dot="live" accent />
            <PreviewRow label="First replies" meta="Incoming" dot="muted" />
          </span>
        }
      />
      <NavMenuCard
        href="/solutions#agencies"
        eyebrow="For sales agencies"
        title="A GTM for every pitch"
        description="Walk into client meetings with the research done. Billed by generations."
        preview={
          <span className="nav-preview-steps">
            <PreviewRow label="Acme Logistics" meta="GTM ready" />
            <PreviewRow label="Northwind Health" meta="GTM ready" />
            <PreviewRow label="Globex Retail" meta="Generating" dot="live" accent />
            <span style={{ display: 'block', paddingTop: 4 }}>
              <ProgressBar value={60} label="Generations used this month" />
            </span>
          </span>
        }
      />
    </>
  )
}

function PreviewRow({ label, meta, dot, accent }: { label: string; meta: string; dot?: 'live' | 'muted'; accent?: boolean }) {
  return (
    <span className="nav-preview-row">
      <span className={['nav-preview-dot', dot ? `nav-preview-dot--${dot}` : ''].join(' ')} />
      {label}
      <span className={['nav-preview-row-meta', accent ? 'nav-preview-row-meta--accent' : ''].join(' ')}>{meta}</span>
    </span>
  )
}

function SolutionsMenuFooter() {
  return (
    <>
      <span>One engine — from first leads to every client pitch.</span>
      <Link href="/solutions" className="nav-menu-all-link">
        All solutions <span aria-hidden="true">&rarr;</span>
      </Link>
    </>
  )
}

export function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <Link href="/" className="mb-3 inline-block" style={{ textDecoration: 'none' }}>
            <img src="/logo.svg" alt="Birdiva" style={{ width: 86, height: 20, filter: 'brightness(0) invert(1)' }} />
          </Link>
          <p className="landing-footer-desc">The sales enablement partner for companies starting their outbound GTM journey.</p>
        </div>
        <FooterCol title="Explore" items={[{ label: 'Solutions', href: '/solutions' }, { label: 'Product', href: '/product' }, { label: 'Service', href: '/service' }, { label: 'Clients', href: '/clients' }, { label: 'Pricing', href: '/pricing' }]} />
        <FooterCol title="Connect" items={[{ label: 'Contact', href: '/contact' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/birdiva/' }]} />
        <FooterCol title="Legal" items={[{ label: 'Terms of Service', href: '/terms' }, { label: 'Privacy Policy', href: '/privacy' }]} />
      </div>
      <div className="max-w-[1280px] mx-auto flex justify-between items-center pt-5 landing-footer-bottom">
        <span>&copy; 2026 Birdiva. Built for outbound builders.</span>
        <span className="hidden sm:inline">Pitch deck &rarr; closed deal.</span>
      </div>
    </footer>
  )
}

export function SectionEyebrow({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="landing-eyebrow-text">{left}</span>
      <div className="landing-eyebrow-line" />
      <span className="landing-eyebrow-text">{right}</span>
    </div>
  )
}

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-6" style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: 'var(--color-text-placeholder)' }}>
      <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Birdiva</Link>
      <span style={{ opacity: 0.4 }} aria-hidden="true">/</span>
      <span style={{ color: 'var(--color-brand)' }} aria-current="page">{current}</span>
    </nav>
  )
}

export function FooterCTA({ title, highlight, buttonLabel, href }: { title: string; highlight: string; buttonLabel: string; href: string }) {
  return (
    <section className="landing-footer-cta">
      <h2 className="landing-footer-cta-title">
        {title}{' '}<span className="gradient-text">{highlight}</span>
      </h2>
      <Link href={href} style={{ textDecoration: 'none', position: 'relative', zIndex: 2 }}>
        <Button variant="primary">{buttonLabel} &rarr;</Button>
      </Link>
    </section>
  )
}

export function Pill({ children }: { children: string }) {
  return (
    <span className="glass-pill landing-pill">
      {children}
    </span>
  )
}

function FooterCol({ title, items }: { title: string; items: { label: string; href?: string }[] }) {
  return (
    <div>
      <h4 className="landing-footer-col-title">{title}</h4>
      <ul className="list-none flex flex-col gap-2">
        {items.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <Link href={href} className="landing-footer-link transition-colors hover:text-[var(--color-brand)]">{label}</Link>
            ) : (
              <span className="landing-footer-link">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
