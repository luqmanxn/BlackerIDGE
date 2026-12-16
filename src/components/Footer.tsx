import { Link } from 'react-router'

import { FOOTER, MENU, SITE } from '../data'
import { Logo } from './Bits'
import { Card } from './Card'

export function Footer() {
  return (
    <footer className="px-2 pb-2">
      <Card tone="night" className="px-5 pt-10 pb-6 sm:px-8 sm:pt-14">
        <div className="grid gap-12 sm:grid-cols-2">
          <nav aria-label="Footer">
            <p className="caps mb-3 text-night-muted">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6">
              {MENU.map((m) => (
                <li key={m.to}>
                  <Link to={m.to} className="inline-flex min-h-10 items-center text-white transition-colors hov:text-violet-light">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="caps mb-3">Location</p>
              <span className="block text-white">{SITE.location}</span>
              <p className="mt-2 text-sm">{SITE.visit}</p>
            </div>
            <div>
              <p className="caps mb-3 text-night-muted">Contact</p>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center break-all text-white hov:text-violet-light">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
        <p aria-hidden className="display mt-16 -mb-[0.12em] text-center text-[clamp(3.3rem,-0.6rem+18.1vw,16rem)] leading-[0.8] tracking-[-0.07em] text-white select-none">
          Blackridge
        </p>
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-5 text-sm text-night-muted sm:flex-row sm:items-center">
          <span className="flex items-center gap-2">
            <Logo light className="[&_img]:size-6" />
            {FOOTER.legal}
          </span>
          <a href="#top" className="inline-flex min-h-10 items-center text-white hov:text-violet-light">
            Back to top
          </a>
        </div>
      </Card>
    </footer>
  )
}
