'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { businessInfo, services } from '@/data/siteData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import TrackedWhatsAppLink from '@/components/TrackedWhatsAppLink';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'דף הבית', href: '/' },
    { name: 'שירותים', href: '/services', hasDropdown: true },
    { name: 'אודות', href: '/about' },
    { name: 'מאמרים וטיפים', href: '/blog' },
    { name: 'צור קשר', href: '/contact' },
  ];

  const isHome = pathname === '/';
  const overHero = isHome && !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[var(--line)] py-3'
          : 'bg-gradient-to-b from-black/50 to-transparent py-4'
      }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className={`flex flex-col group transition-opacity ${
              overHero ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            aria-hidden={overHero}
            tabIndex={overHero ? -1 : undefined}
          >
            <span className="font-extrabold text-lg sm:text-xl tracking-tight leading-none text-ink group-hover:text-brand-700 transition-colors">
              {businessInfo.name}
            </span>
            <span className="text-[11px] font-medium tracking-wide mt-1 text-ink-muted">
              שירותי ניקיון בלחץ מים גבוה
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesDropdown(true)}
                    onMouseLeave={() => setServicesDropdown(false)}
                  >
                    <Link
                      href={link.href}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors ${
                        overHero
                          ? isActive
                            ? 'text-white bg-white/15'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                          : isActive
                            ? 'text-brand-700 bg-brand-50'
                            : 'text-ink-soft hover:text-ink hover:bg-surface-muted'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="w-4 h-4" />
                    </Link>

                    {servicesDropdown && (
                      <div className="absolute top-full right-0 w-64 pt-2 shadow-xl">
                        <div className="bg-white border border-[var(--line)] rounded-xl p-2 shadow-lg">
                          {services.map((srv) => (
                            <Link
                              key={srv.slug}
                              href={`/services/${srv.slug}`}
                              className="block px-3 py-2.5 rounded-lg text-sm text-ink-soft hover:text-ink hover:bg-surface-muted transition-colors"
                              onClick={() => setServicesDropdown(false)}
                            >
                              <div className="font-medium">{srv.title}</div>
                              <div className="text-xs text-ink-muted truncate">{srv.shortDesc}</div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    overHero
                      ? isActive
                        ? 'text-white bg-white/15'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                      : isActive
                        ? 'text-brand-700 bg-brand-50'
                        : 'text-ink-soft hover:text-ink hover:bg-surface-muted'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${businessInfo.phone}`}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                overHero
                  ? 'text-white bg-white/10 hover:bg-white/20 border border-white/20'
                  : 'text-ink-soft hover:text-ink bg-surface-muted hover:bg-surface border border-[var(--line)]'
              }`}
            >
              <Phone className={`w-4 h-4 ${overHero ? 'text-white' : 'text-brand-600'}`} />
              <span>{businessInfo.phone}</span>
            </a>

            <TrackedWhatsAppLink
              href={businessInfo.whatsappUrl}
              className="btn-whatsapp !px-4 !py-2 !text-sm"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>וואטסאפ</span>
            </TrackedWhatsAppLink>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg focus:outline-none lg:hidden ${
              overHero ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-surface-muted'
            }`}
            aria-label="פתח תפריט"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-b border-[var(--line)] px-4 pt-4 pb-6 mt-3 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === link.href
                    ? 'text-brand-700 bg-brand-50'
                    : 'text-ink-soft hover:text-ink hover:bg-surface-muted'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-[var(--line)]">
            <div className="text-xs font-bold text-ink-muted px-4 mb-2">השירותים שלנו</div>
            <div className="grid grid-cols-1 gap-1">
              {services.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm text-ink-soft hover:text-ink hover:bg-surface-muted"
                >
                  {srv.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--line)] flex flex-col gap-2">
            <a
              href={`tel:${businessInfo.phone}`}
              className="btn-secondary w-full"
            >
              <Phone className="w-4 h-4 text-brand-600" />
              <span>חיוג: {businessInfo.phone}</span>
            </a>
            <TrackedWhatsAppLink
              href={businessInfo.whatsappUrl}
              className="btn-whatsapp w-full"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>פנייה בוואטסאפ</span>
            </TrackedWhatsAppLink>
          </div>
        </div>
      )}
    </header>
  );
}
