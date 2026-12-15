import { useEffect, useId, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import Logo from './Logo.jsx'
import { ButtonLink } from '@/components/ui/Button.jsx'
import { MAIN_NAV } from '@/config/navigation.js'
import { ROUTES } from '@/config/routes.js'

const linkClass = ({ isActive }) =>
  `underline-offset-4 transition-colors hover:underline ${isActive ? 'underline' : ''}`

function NavDropdown({ item }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const menuId = useId()
  const { pathname } = useLocation()
  const isActive = pathname.startsWith(item.to)

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 underline-offset-4 hover:underline ${isActive ? 'underline' : ''}`}
      >
        {item.label}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`size-3 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </button>
      {open && (
        <ul
          id={menuId}
          className="absolute top-full left-1/2 z-40 mt-3 w-64 -translate-x-1/2 rounded-card bg-paper p-2 shadow-lg ring-1 ring-black/5"
        >
          {[{ label: `All ${item.label.toLowerCase()}`, to: item.to, end: true }, ...item.children].map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                end={child.end}
                onClick={() => setOpen(false)}
                className={({ isActive: active }) =>
                  `block rounded-md px-3 py-2 hover:bg-black/5 ${active ? 'bg-black/5' : ''}`
                }
              >
                <span className="block">{child.label}</span>
                {child.description && <span className="block text-sm text-black/60">{child.description}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="container-page relative flex items-center justify-between py-4">
      <Logo />

      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center gap-5">
          {MAIN_NAV.map((item) =>
            item.children ? (
              <NavDropdown key={item.to} item={item} />
            ) : (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ),
          )}
        </ul>
      </nav>

      <div className="flex items-center gap-3">
        <ButtonLink 
  to={ROUTES.contact} 
  size="sm" 
  className="group hidden md:inline-grid place-items-center"
>
  {/* 1. Invisible spacer: Locks the button's exact width to fit [Text + Gap + Icon] */}
  <span aria-hidden="true" className="invisible col-start-1 row-start-1 inline-flex items-center gap-2">
    <span>Let’s talk</span>
    <span className="h-4 w-4">→</span>
  </span>

  {/* 2. Visible layer: Centered at rest, glides left on hover */}
  <span className="col-start-1 row-start-1 inline-flex items-center gap-2 translate-x-3 transition-transform duration-200 ease-out group-hover:translate-x-0">
    <span>Let’s talk</span>
    
    {/* Arrow slides in from the left and fades in on hover */}
    <span className="inline-flex h-4 w-4 -translate-x-2 items-center justify-center opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100">
      →
    </span>
  </span>
</ButtonLink>

        <button
          type="button"
          className="rounded-md px-2 py-1 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-full z-40 bg-white px-5 pb-6 shadow-md md:hidden"
        >
          <ul className="flex flex-col gap-1 text-lg">
            {MAIN_NAV.flatMap((item) => [item, ...(item.children ?? [])]).map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end ?? !!item.children}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `block py-2 ${isActive ? 'underline underline-offset-4' : ''}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-3">
              <ButtonLink to={ROUTES.contact} onClick={() => setMobileOpen(false)}>
                Let’s talk
              </ButtonLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
