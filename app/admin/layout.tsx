import React from 'react';

export const metadata = {
  title: 'ניהול אתר',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-ink" dir="rtl">
      {children}
    </div>
  );
}
