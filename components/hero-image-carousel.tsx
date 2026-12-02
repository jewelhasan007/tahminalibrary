'use client';

import { useEffect, useState } from 'react';

const IMAGES = [
  '/images/hero/1.jpg',
  '/images/hero/2.jpg',
  '/images/hero/3.jpg',
  '/images/hero/4.jpg',
  '/images/hero/5.jpg',
  '/images/hero/6.jpg',
  '/images/hero/7.jpg',
  '/images/hero/8.jpg',
  '/images/hero/9.jpg',
  '/images/hero/10.jpg',
];

// Time each image stays on screen (milliseconds)
const AUTOPLAY_MS = 4000;

export default function HeroImageCarousel({ images = IMAGES }: { images?: string[] }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  // Automatic change. Restarts whenever the index changes (including dot clicks).
  useEffect(() => {
    if (count <= 1) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, count]);

  if (count === 0) return null;

  return (
    <div
      className="relative h-52 w-full sm:h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2
        [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_45%)]
        [mask-image:linear-gradient(to_bottom,transparent,black_45%)]
        lg:[-webkit-mask-image:linear-gradient(to_right,transparent,black_50%)]
        lg:[mask-image:linear-gradient(to_right,transparent,black_50%)]"
    >
      {/* Stacked images, cross-fading */}
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt="লাইব্রেরি"
          draggable={false}
          loading={i === 0 ? 'eager' : 'lazy'}
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Dots */}
      {count > 1 && (
        <div className="absolute bottom-3 right-4 flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`ছবি ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}