import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Search, User, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useAppStore } from '../../store/useAppStore';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const setSearchOpen = useAppStore((s) => s.setSearchOpen);

  const navLinks = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/about', label: t('nav.about') },
    { to: '/doctors', label: t('nav.doctors') },
    { to: '/departments', label: t('nav.departments') },
    { to: '/services', label: t('nav.services') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <Logo />

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F] rounded ${
                  isActive ? 'text-white' : 'text-[#A1A1A1] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#E52535]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Search, Portal icon & Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t('nav.searchTrigger')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-[#A1A1A1] transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F]"
          >
            <Search className="h-4 w-4" />
          </button>

          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <Link
            to="/portal"
            aria-label={t('nav.portal')}
            title={t('nav.portal')}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#121212] text-[#A1A1A1] transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F]"
          >
            <User className="h-4 w-4" />
          </Link>

          <Link
            to="/appointments"
            className="hidden md:inline-flex items-center justify-center rounded-xl gradient-accent-bg px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(229,37,53,0.28)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D]"
          >
            {t('nav.bookAppointment')}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#121212] text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080808] px-4 py-5 space-y-4">
          <div className="flex items-center justify-between">
            <LanguageSwitcher />
            <Link
              to="/portal"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1A1] hover:text-white"
            >
              <User className="h-4 w-4" />
              <span>{t('nav.portal')}</span>
            </Link>
          </div>

          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#191919] text-white'
                      : 'text-[#A1A1A1] hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#191919] text-white'
                    : 'text-[#A1A1A1] hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {t('nav.admin')}
            </NavLink>
          </nav>

          <Link
            to="/appointments"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center rounded-xl gradient-accent-bg px-4 py-3 text-sm font-semibold text-white"
          >
            {t('nav.bookAppointment')}
          </Link>
        </div>
      )}
    </header>
  );
};
