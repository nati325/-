'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Trash2, Upload, LogOut, RefreshCw } from 'lucide-react';

interface StatsSummary {
  totalPageViews: number;
  totalWhatsAppClicks: number;
  uniqueVisitors: number;
  topPages: { path: string; views: number }[];
  last7Days: { date: string; views: number; whatsapp: number }[];
  lastUpdated: string | null;
}

interface ArticleRow {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

const emptyForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'טיפים ומאמרים',
  date: new Date().toISOString().slice(0, 10),
  image: '',
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<StatsSummary | null>(null);
  const [articles, setArticles] = useState<ArticleRow[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'stats' | 'articles'>('stats');

  const load = useCallback(async () => {
    const [statsRes, articlesRes] = await Promise.all([
      fetch('/api/admin/stats'),
      fetch('/api/admin/articles'),
    ]);

    if (statsRes.status === 401 || articlesRes.status === 401) {
      router.replace('/admin');
      return;
    }

    if (statsRes.ok) setStats(await statsRes.json());
    if (articlesRes.ok) {
      const data = await articlesRes.json();
      setArticles(data.articles || []);
    }
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  const logout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    router.replace('/admin');
  };

  const onUpload = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'העלאה נכשלה');
        return;
      }
      setForm((f) => ({ ...f, image: data.url }));
    } catch {
      setError('שגיאה בהעלאת תמונה');
    } finally {
      setUploading(false);
    }
  };

  const onSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const res = await fetch('/api/admin/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'שמירה נכשלה');
        return;
      }
      setMessage(`המאמר נשמר: /blog/${data.article.slug}`);
      setForm(emptyForm);
      await load();
      setTab('articles');
    } catch {
      setError('שגיאת רשת');
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (slug: string) => {
    if (!confirm('למחוק את המאמר?')) return;
    const res = await fetch(`/api/admin/articles?slug=${encodeURIComponent(slug)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      const data = await res.json();
      setArticles(data.articles || []);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">לוח ניהול</h1>
          <p className="text-sm text-ink-muted">סטטיסטיקות ומאמרים ל־SEO</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={load} className="btn-secondary !py-2 !px-3 !text-sm">
            <RefreshCw className="w-4 h-4" />
            רענון
          </button>
          <button type="button" onClick={logout} className="btn-secondary !py-2 !px-3 !text-sm">
            <LogOut className="w-4 h-4" />
            יציאה
          </button>
        </div>
      </header>

      <div className="flex gap-2 border-b border-[var(--line)]">
        <button
          type="button"
          onClick={() => setTab('stats')}
          className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px ${
            tab === 'stats' ? 'border-brand-700 text-brand-700' : 'border-transparent text-ink-muted'
          }`}
        >
          סטטיסטיקות
        </button>
        <button
          type="button"
          onClick={() => setTab('articles')}
          className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px ${
            tab === 'articles' ? 'border-brand-700 text-brand-700' : 'border-transparent text-ink-muted'
          }`}
        >
          מאמרים
        </button>
      </div>

      {tab === 'stats' && stats && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[var(--line)] p-5">
              <div className="text-xs text-ink-muted mb-1">כניסות לדפים</div>
              <div className="text-3xl font-extrabold text-ink">{stats.totalPageViews}</div>
            </div>
            <div className="bg-white border border-[var(--line)] p-5">
              <div className="text-xs text-ink-muted mb-1">לחיצות וואטסאפ</div>
              <div className="text-3xl font-extrabold text-emerald-700">{stats.totalWhatsAppClicks}</div>
            </div>
            <div className="bg-white border border-[var(--line)] p-5">
              <div className="text-xs text-ink-muted mb-1">מבקרים ייחודיים (משוער)</div>
              <div className="text-3xl font-extrabold text-ink">{stats.uniqueVisitors}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[var(--line)] p-5">
              <h2 className="font-bold mb-3">7 הימים האחרונים</h2>
              <div className="space-y-2 text-sm">
                {stats.last7Days.map((d) => (
                  <div key={d.date} className="flex justify-between gap-4 border-b border-[var(--line)] pb-2">
                    <span className="text-ink-muted">{d.date}</span>
                    <span>
                      {d.views} כניסות · {d.whatsapp} וואטסאפ
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[var(--line)] p-5">
              <h2 className="font-bold mb-3">עמודים פופולריים</h2>
              <div className="space-y-2 text-sm">
                {stats.topPages.length === 0 && (
                  <p className="text-ink-muted">עדיין אין נתונים</p>
                )}
                {stats.topPages.map((p) => (
                  <div key={p.path} className="flex justify-between gap-4 border-b border-[var(--line)] pb-2">
                    <span className="truncate">{p.path}</span>
                    <span className="font-semibold shrink-0">{p.views}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={onSaveArticle} className="bg-white border border-[var(--line)] p-5 space-y-4">
            <h2 className="font-bold text-lg">הוספת מאמר חדש</h2>

            <div>
              <label className="block text-xs font-bold mb-1.5">כותרת *</label>
              <input
                className="input-field"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Slug (אופציונלי, ל־URL)</label>
              <input
                className="input-field"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="יווצר אוטומטית אם ריק"
                dir="ltr"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">תקציר (SEO) *</label>
              <textarea
                className="input-field resize-none"
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">תוכן המאמר *</label>
              <textarea
                className="input-field resize-y min-h-[160px]"
                rows={8}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="אפשר טקסט רגיל או HTML"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1.5">קטגוריה</label>
                <input
                  className="input-field"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5">תאריך</label>
                <input
                  type="date"
                  className="input-field"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">תמונת מאמר *</label>
              <div className="space-y-2">
                <label className="btn-secondary !py-2 cursor-pointer inline-flex">
                  <Upload className="w-4 h-4" />
                  {uploading ? 'מעלה...' : 'העלאת תמונה'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => onUpload(e.target.files?.[0] || null)}
                  />
                </label>
                <input
                  className="input-field"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="או הדבק קישור לתמונה"
                  dir="ltr"
                  required
                />
                {form.image && (
                  <div className="relative h-36 w-full overflow-hidden border border-[var(--line)]">
                    <Image src={form.image} alt="" fill className="object-cover" unoptimized />
                  </div>
                )}
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
            {message && <p className="text-sm text-emerald-700">{message}</p>}

            <button type="submit" className="btn-primary" disabled={saving || uploading}>
              {saving ? 'שומר...' : 'פרסם מאמר'}
            </button>
          </form>

          <div className="space-y-3">
            <h2 className="font-bold text-lg">מאמרים קיימים ({articles.length})</h2>
            {articles.map((art) => (
              <div
                key={art.slug}
                className="bg-white border border-[var(--line)] p-4 flex gap-3 items-start"
              >
                <div className="relative w-20 h-16 shrink-0 overflow-hidden bg-surface-muted">
                  {art.image && (
                    <Image src={art.image} alt="" fill className="object-cover" unoptimized />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <a
                    href={`/blog/${art.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-ink hover:text-brand-700 line-clamp-1"
                  >
                    {art.title}
                  </a>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {art.category} · {art.date} · /blog/{art.slug}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(art.slug)}
                  className="p-2 text-red-600 hover:bg-red-50"
                  aria-label="מחק"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
