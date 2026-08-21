'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu, X, Sparkles, ChevronDown } from 'lucide-react';
import { businessInfo, services } from '@/data/siteData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-slate-800/80 py-3'
          : 'bg-gradient-to-b from-slate-950/90 to-transparent py-4'
      }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl text-white tracking-tight leading-none group-hover:text-brand-300 transition-colors">
                {businessInfo.name}
              </span>
              <span className="text-[11px] text-slate-300 font-medium tracking-wide mt-1">
                שירותי ניקיון בלחץ מים גבוה
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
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
                        isActive
                          ? 'text-brand-300 bg-brand-950/60 border border-brand-800/60'
                          : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="w-4 h-4" />
                    </Link>

                    {/* Dropdown Menu */}
                    {servicesDropdown && (
                      <div className="absolute top-full right-0 w-64 pt-2 shadow-2xl">
                        <div className="bg-slate-900/98 backdrop-blur-xl border border-slate-800 rounded-xl p-2 shadow-xl shadow-black/40">
                          {services.map((srv) => (
                            <Link
                              key={srv.slug}
                              href={`/services/${srv.slug}`}
                              className="block px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-brand-900/50 transition-colors"
                              onClick={() => setServicesDropdown(false)}
                            >
                              <div className="font-medium">{srv.title}</div>
                              <div className="text-xs text-slate-400 truncate">{srv.shortDesc}</div>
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
                    isActive
                      ? 'text-brand-300 bg-brand-950/60 border border-brand-800/60'
                      : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${businessInfo.phone}`}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-sm font-semibold transition-all shadow-sm"
            >
              <Phone className="w-4 h-4 text-brand-400" />
              <span>{businessInfo.phone}</span>
            </a>

            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm font-bold shadow-lg shadow-emerald-900/30 transition-all hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>וואטסאפ מהיר</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none lg:hidden"
            aria-label="פתח תפריט"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-900/98 backdrop-blur-xl border-b border-slate-800 px-4 pt-4 pb-6 mt-3 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === link.href
                    ? 'text-brand-300 bg-brand-950/60 border border-brand-800/60'
                    : 'text-slate-200 hover:text-white hover:bg-slate-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Services List */}
          <div className="pt-2 border-t border-slate-800">
            <div className="text-xs font-bold text-slate-400 px-4 mb-2">השירותים שלנו</div>
            <div className="grid grid-cols-1 gap-1">
              {services.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-800/70"
                >
                  • {srv.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile CTA Buttons */}
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <a
              href={`tel:${businessInfo.phone}`}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 text-white font-semibold text-sm border border-slate-700"
            >
              <Phone className="w-4 h-4 text-brand-400" />
              <span>חיוג מיידי: {businessInfo.phone}</span>
            </a>
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>פנייה ישירה בוואטסאפ</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
