'use client';

import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { businessInfo, services } from '@/data/siteData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { trackWhatsApp } from '@/components/Analytics';

interface ContactFormProps {
  defaultService?: string;
  className?: string;
}

export default function ContactForm({ defaultService = '', className = '' }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: defaultService || services[0]?.title || '',
    area: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const text = `שלום, שמי ${formData.name}.
טלפון: ${formData.phone}
שירות מבוקש: ${formData.service}
${formData.area ? `אזור / עיר: ${formData.area}` : ''}
${formData.notes ? `פרטים נוספים: ${formData.notes}` : ''}
פניתי דרך האתר לקבלת הצעת מחיר.`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${businessInfo.whatsappPhone}&text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    trackWhatsApp();
    setSubmitted(true);
  };

  return (
    <div className={`bg-white border border-[var(--line)] p-5 sm:p-7 ${className}`} dir="rtl">
      {submitted ? (
        <div className="py-6 text-center space-y-3">
          <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
          <p className="font-bold text-ink">נפתח וואטסאפ — אפשר לשלוח את ההודעה.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-sm text-brand-700 underline font-semibold"
          >
            שליחה נוספת
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-ink mb-1.5">שם מלא *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="השם שלך"
              className="input-field"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">טלפון *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="050-0000000"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">עיר / אזור</label>
              <input
                type="text"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                placeholder="למשל הרצליה"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-ink mb-1.5">שירות</label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="input-field"
            >
              {services.map((srv) => (
                <option key={srv.slug} value={srv.title}>
                  {srv.title}
                </option>
              ))}
              <option value="אחר / ייעוץ">אחר / ייעוץ</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-ink mb-1.5">פרטים נוספים</label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="גודל השטח, קומות, מתי נוח..."
              className="input-field resize-none"
            />
          </div>

          <button type="submit" className="btn-whatsapp w-full sm:w-auto">
            <WhatsAppIcon className="w-4 h-4" />
            <span>שליחה לוואטסאפ</span>
          </button>
        </form>
      )}
    </div>
  );
}
