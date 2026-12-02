'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Slide = {
  src: string;
  title: string;
  caption: string;
};

// Put your images in /public/images/library/ (or replace with any image URLs)
const SLIDES: Slide[] = [
  { src: '/images/library/1.jpg',  title: 'বইয়ের জগতে স্বাগতম',   caption: 'হাজারো বইয়ের সংগ্রহ আপনার অপেক্ষায়' },
  { src: '/images/library/2.jpg',  title: 'পড়ার আনন্দ',            caption: 'শান্ত পরিবেশে বই পড়ুন, নিজেকে সমৃদ্ধ করুন' },
  { src: '/images/library/3.jpg',  title: 'জ্ঞানের ভাণ্ডার',        caption: 'সাহিত্য, ইতিহাস, বিজ্ঞান — সব এক ছাদের নিচে' },
  { src: '/images/library/4.jpg',  title: 'একসাথে পড়ি',            caption: 'শিশু থেকে বয়স্ক — সবার জন্য পাঠাগার' },
  { src: '/images/library/5.jpg',  title: 'বই আমার বন্ধু',          caption: 'প্রতিটি পাতায় নতুন এক জগৎ' },
  { src: '/images/library/6.jpg',  title: 'নীরব পাঠকক্ষ',           caption: 'মনোযোগ দিয়ে পড়ার জন্য আদর্শ পরিবেশ' },
  { src: '/images/library/7.jpg',  title: 'সাহিত্যের আসর',          caption: 'কবিতা, গল্প ও উপন্যাসের অফুরন্ত ভাণ্ডার' },
  { src: '/images/library/8.jpg',  title: 'শিশুদের কোণ',            caption: 'ছোটদের জন্য রঙিন ছবির বই ও গল্প' },
  { src: '/images/library/22.jpg',  title: 'ইতিহাসের পাতায়',        caption: 'অতীতকে জানুন, ভবিষ্যৎ গড়ুন' },
  { src: '/images/library/10.jpg', title: 'বিজ্ঞানের বিস্ময়',      caption: 'কৌতূহল জাগানো বিজ্ঞান ও প্রযুক্তির বই' },
  { src: '/images/library/11.jpg', title: 'পুরনো বইয়ের ঘ্রাণ',     caption: 'দুর্লভ ও সংগ্রহযোগ্য বইয়ের সমাহার' },
  { src: '/images/library/12.jpg', title: 'শিক্ষার্থীদের জন্য',     caption: 'পরীক্ষার প্রস্তুতি ও গবেষণার সহায়ক বই' },
  { src: '/images/library/13.jpg', title: 'বইয়ের তাক',             caption: 'সুসজ্জিত তাকে সহজেই খুঁজে নিন পছন্দের বই' },
  { src: '/images/library/14.jpg', title: 'গল্পের আড্ডা',           caption: 'বন্ধুদের সাথে বই নিয়ে আলোচনা করুন' },
  { src: '/images/library/15.jpg', title: 'নতুন সংযোজন',            caption: 'প্রতি মাসে আসছে নতুন নতুন বই' },
  { src: '/images/library/16.jpg', title: 'ধর্ম ও দর্শন',           caption: 'জীবনের গভীর প্রশ্নের উত্তর খুঁজুন' },
  { src: '/images/library/17.jpg', title: 'ভ্রমণ ও প্রকৃতি',        caption: 'বইয়ের পাতায় ঘুরে আসুন দেশ-বিদেশ' },
  { src: '/images/library/18.jpg', title: 'পাঠাভ্যাস গড়ুন',        caption: 'প্রতিদিন অন্তত একটু সময় বইয়ের জন্য' },
  { src: '/images/library/19.jpg', title: 'সদস্য হোন',              caption: 'সহজ নিবন্ধনে বই ধার নেওয়ার সুবিধা' },
  { src: '/images/library/20.jpg', title: 'আলো-ছায়ার পাঠাগার',     caption: 'পড়ার জন্য আরামদায়ক ও আলোকিত পরিবেশ' },
  { src: '/images/library/21.jpg', title: 'পাঠশালা লাইব্রেরি',      caption: 'বই পড়ুন, জীবন গড়ুন' },
];

// Time each image stays on screen (milliseconds)
const AUTOPLAY_MS = 4000;

export default function LibraryCarousel({ slides = SLIDES }: { slides?: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const goTo = useCallback((i: number) => setIndex((i + count) % count), [count]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Automatic slide change.
  // Restarts the timer whenever the index changes, so manual clicks/swipes
  // get a full interval before the next automatic change.
  useEffect(() => {
    if (hovered || count <= 1) return;
    const id = setTimeout(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, hovered, count]);

  // Pause only for a real mouse hover (not touch taps)
  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') setHovered(true);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') setHovered(false);
  };

  // Swipe handlers
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchStartX.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  if (count === 0) return null;

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="লাইব্রেরির ছবি"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="group relative overflow-hidden rounded-2xl shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
    >
      {/* Slides track */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="relative h-56 w-full shrink-0 sm:h-72 lg:h-96"
            aria-hidden={i !== index}
          >
            {failed[i] ? (
              <div className="h-full w-full bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-800" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={slide.src}
                alt={slide.title}
                loading={i === 0 ? 'eager' : 'lazy'}
                draggable={false}
                onError={() => setFailed((f) => ({ ...f, [i]: true }))}
                className="h-full w-full object-cover"
              />
            )}

            {/* Dark gradient for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Caption */}
            <div className="absolute inset-x-0 bottom-0 p-5 pb-10 text-white sm:p-8 sm:pb-12">
              <h3 className="text-xl font-bold tracking-tight sm:text-3xl">{slide.title}</h3>
              <p className="mt-1 max-w-xl text-sm text-white/90 sm:text-base">{slide.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="আগের ছবি"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-teal-900 opacity-0 shadow-md backdrop-blur transition hover:bg-white focus-visible:opacity-100 group-hover:opacity-100 max-sm:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="পরের ছবি"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-teal-900 opacity-0 shadow-md backdrop-blur transition hover:bg-white focus-visible:opacity-100 group-hover:opacity-100 max-sm:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Dots */}
      {count > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`ছবি ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}