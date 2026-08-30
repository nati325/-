'use client';

import React from 'react';
import { trackWhatsApp } from '@/components/Analytics';

interface TrackedWhatsAppLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export default function TrackedWhatsAppLink({
  href,
  children,
  onClick,
  ...rest
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackWhatsApp();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
