import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { RelaxLogo } from './RelaxLogo';
import { ScrollProgress } from './ScrollProgress';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/industries', label: 'Industries' },
  { to: '/private-label', label: 'Private Label' },
  { to: '/contact', label: 'Contact Us' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Manage body scroll lock, Escape dismissal, and focus restoration
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    menuBtnRef.current?.focus();
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" aria-label="Relax home">
          <RelaxLogo variant="dark" animated />
        </Link>

        <nav className="site-nav-desktop" aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className="nav-link"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions-desktop">
          <Link to="/contact#inquiry-form" className="btn btn-primary btn-sm">
            Request a Quote
          </Link>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          className="menu-toggle-btn"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} strokeWidth={1.6} aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>
      <ScrollProgress />

      {mobileOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={closeMenu}
          />
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-nav-panel"
          >
            <div className="mobile-nav-header">
              <Link to="/" onClick={() => setMobileOpen(false)} aria-label="Relax home">
                <RelaxLogo variant="dark" />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                className="menu-toggle-btn"
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation">
              <ul className="mobile-nav-list">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className="mobile-nav-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-nav-cta">
              <Link
                to="/contact#inquiry-form"
                className="btn btn-primary"
                onClick={() => setMobileOpen(false)}
              >
                Request a Quote
              </Link>
              <Link
                to="/products"
                className="btn btn-secondary"
                onClick={() => setMobileOpen(false)}
              >
                Explore Products
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
