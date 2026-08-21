'use client';

import React, { useState } from 'react';
import { Send, MessageCircle, CheckCircle, Sparkles } from 'lucide-react';
import { businessInfo, services } from '@/data/siteData';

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

    // Format WhatsApp URL with custom details
    const text = `שלום, שמי ${formData.name}.
טלפון: ${formData.phone}
שירות מבוקש: ${formData.service}
${formData.area ? `אזור / עיר: ${formData.area}` : ''}
${formData.notes ? `פרטים נוספים: ${formData.notes}` : ''}
פניתי דרך האתר לקבלת הצעת מחיר.`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${businessInfo.whatsappPhone}&text=${encodedText}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <div
      className={`bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl ${className}`}
      dir="rtl"
    >
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>מענה מהיר תוך זמן קצר</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
          קבלת הצעת מחיר וייעוץ מקצועי
        </h3>
        <p className="text-xs sm:text-sm text-slate-400">
          מלאו את הפרטים ונחזור אליכם עם הצעה מותאמת אישית או פנו ישירות בוואטסאפ.
        </p>
      </div>

      {submitted ? (
        <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-6 text-center space-y-4">
          <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-white">פנייתך נפתחה בוואטסאפ בהצלחה!</h4>
          <p className="text-xs sm:text-sm text-emerald-200">
            תודה שפנית ל{businessInfo.name}. אנו זמינים ונענה לפנייתך בהקדם האפשרי.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs text-emerald-400 underline font-semibold pt-2"
          >
            שליחת פנייה נוספת
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              שם מלא <span className="text-brand-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="ישראל ישראלי"
              className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                מספר טלפון <span className="text-brand-400">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="050-0000000"
                className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                עיר / אזור בארץ
              </label>
              <input
                type="text"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                placeholder="תל אביב, הרצליה, ירושלים..."
                className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              סוג השירות המבוקש
            </label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
            >
              {services.map((srv) => (
                <option key={srv.slug} value={srv.title} className="bg-slate-900 text-white">
                  {srv.title}
                </option>
              ))}
              <option value="אחר / ייעוץ מותאם אישית" className="bg-slate-900 text-white">
                אחר / ייעוץ מותאם אישית
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              פרטים נוספים (שטח במ״ר, קומות, תיאור הנכס)
            </label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="למשל: חניון תת קרקעי 2 קומות / דירת 4 חדרים אחרי שיפוץ..."
              className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-sm shadow-xl shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>שליחה מהירה לוואטסאפ</span>
            </button>
            <a
              href={`tel:${businessInfo.phone}`}
              className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white font-semibold text-sm transition-all"
            >
              <span>חיוג: {businessInfo.phone}</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
