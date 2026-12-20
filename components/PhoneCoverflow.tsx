"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import GalleryCoverflow from './gallery/GalleryCoverflow';
import { LightboxImage } from './gallery/GalleryImages';
import NextImage from './SiteImage';
import { Reveal, SplitText } from '@/components/motion/Reveal';

export interface PhoneItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  thumbnail_url?: string | null;
}

const OPTIMIZABLE = /^https:\/\/([a-z0-9-]+\.supabase\.co\/storage\/|images\.unsplash\.com\/|lh3\.googleusercontent\.com\/|img\.youtube\.com\/)/;

/** iPhone-style status bar drawn above a real mobile screenshot. */
function StatusBar({ bg, light }: { bg: string; light: boolean }) {
  const c = light ? '#fff' : '#0B1020';
  return (
    <div className="relative z-10 flex h-[22px] shrink-0 items-center justify-between px-[16px] text-[9px] font-bold leading-none" style={{ background: bg, color: c }}>
      <span>9:41</span>
      <span className="flex items-center gap-[3px]" aria-hidden="true">
        <svg width="13" height="8" viewBox="0 0 17 11" fill={c}><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
        <svg width="18" height="9" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke={c} opacity="0.5"/><rect x="2" y="2" width="16" height="8" rx="1.8" fill={c}/><rect x="23" y="4" width="1.6" height="4" rx="0.8" fill={c} opacity="0.5"/></svg>
      </span>
    </div>
  );
}

/**
 * Phone-shaped card: dark bezel, speaker notch, screenshot cropped to the top.
 * Pass `statusBar` (the page's top colour) when `src` is a real mobile
 * screenshot: the picture then sits under an iPhone status bar, shown at its
 * own width, like a site opened on a phone.
 */
export function PhoneFrame({
  src,
  alt,
  sizes = '280px',
  className = '',
  statusBar,
  statusLight = false,
}: {
  src: string | null;
  alt: string;
  sizes?: string;
  className?: string;
  statusBar?: string;
  statusLight?: boolean;
}) {
  const local = !!src && src.startsWith('/');
  return (
    <div className={`relative aspect-[9/19] w-full rounded-[2.4rem] bg-[#0B1020] p-[7px] shadow-[0_30px_60px_-25px_rgba(30,45,120,0.55)] ring-1 ring-black/10 ${className}`}>
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/25 via-primary-soft to-accent/25">
        {statusBar && <StatusBar bg={statusBar} light={statusLight} />}
        <div className="relative flex-1">
          {src ? (
            <NextImage
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              quality={local ? 85 : 70}
              unoptimized={!local && !OPTIMIZABLE.test(src)}
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm font-bold text-primary">{alt}</div>
          )}
        </div>
      </div>
      <span className="pointer-events-none absolute left-1/2 top-[11px] z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#0B1020]" />
    </div>
  );
}

/**
 * Homepage project showcase: a 3D coverflow where every card keeps its
 * picture's own shape (nothing is cropped). Tapping a picture opens it
 * full size. Same engine as the project gallery (CSS transforms only).
 */
export default function PhoneCoverflow({
  items,
  title = 'Projects',
  eyebrow = 'Portfolio',
  allHref = '/services',
}: {
  items: PhoneItem[];
  title?: string;
  eyebrow?: string;
  allHref?: string;
}) {
  const list = (items || []).filter((it) => it.thumbnail_url || it.image_url).slice(0, 14);
  const [open, setOpen] = useState<number | null>(null);
  const n = list.length;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + n) % n));
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % n));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, n]);

  if (n === 0) return null;
  const srcOf = (it: PhoneItem) => (it.image_url || it.thumbnail_url) as string;

  return (
    <section className="py-16 sm:py-24 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-40 [mask-image:linear-gradient(180deg,#000,transparent_70%)] pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative">
        <div className="text-center mb-8 sm:mb-12">
          <Reveal y={16}>
            <span className="flex items-center justify-center gap-3 text-primary text-[11px] font-extrabold uppercase tracking-[0.4em] mb-5">
              <span className="h-px w-8 bg-primary/60" />
              {eyebrow}
              <span className="h-px w-8 bg-primary/60" />
            </span>
          </Reveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-5 text-ink">
            <SplitText text="Our" wordClassName="text-gradient" /> <SplitText text={title} delay={0.08} />
          </h2>
        </div>

        <GalleryCoverflow
          images={list.map((it) => ({ src: srcOf(it), alt: it.title }))}
          onOpen={(i) => setOpen(i)}
          wide
        />

        <div className="flex justify-center mt-8">
          <Link href={allHref} className="group px-7 py-3.5 bg-primary text-white font-extrabold uppercase tracking-widest text-xs rounded-2xl hover:bg-primary-dark transition active:scale-95 shadow-glow flex items-center gap-2">
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {open !== null && list[open] && (
        <div className="fixed inset-0 z-[99999] bg-black/90 flex items-center justify-center p-3 sm:p-8" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/15 text-white flex items-center justify-center">
            <X className="w-6 h-6" />
          </button>
          <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }} className="absolute left-2 sm:left-6 h-11 w-11 rounded-full bg-white/15 text-white flex items-center justify-center">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <LightboxImage key={srcOf(list[open])} src={srcOf(list[open])} alt={list[open].title} frameClassName="relative mx-auto h-[82vh] w-full" />
            <p className="text-white/90 text-center text-sm font-bold mt-3">{list[open].title} <span className="text-white/50">· {open + 1} / {n}</span></p>
          </div>
          <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }} className="absolute right-2 sm:right-6 h-11 w-11 rounded-full bg-white/15 text-white flex items-center justify-center">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
