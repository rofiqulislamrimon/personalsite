'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionEffects() {
  // Re-scan the DOM after client-side navigation, when new targets appear.
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = document.querySelector('.scroll-progress');
    const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
    const tiltCards = Array.from(document.querySelectorAll('[data-tilt]'));
    let frame = 0;

    // Stagger reveal items that share the same parent.
    const siblingIndexes = new Map();

    revealItems.forEach((item) => {
      const parent = item.parentElement;
      const index = siblingIndexes.get(parent) || 0;
      siblingIndexes.set(parent, index + 1);

      if (!item.style.getPropertyValue('--reveal-delay')) {
        item.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 85}ms`);
      }
    });

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const amount = scrollable > 0 ? window.scrollY / scrollable : 0;

      if (progress) {
        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
      }
    };

    const onScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        updateProgress();
        frame = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgress();

    let observer = null;

    if (!reduceMotion && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          // Keep observing: sections animate again when the visitor scrolls
          // away and returns, rather than revealing only once.
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -56px 0px',
      });

      root.classList.add('motion-ready');
      revealItems.forEach((item) => observer.observe(item));
    } else {
      // Never leave content hidden when motion is disabled or unsupported.
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    const onPointerMove = (event) => {
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      card.style.setProperty('--pointer-x', `${x * 100}%`);
      card.style.setProperty('--pointer-y', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-5px)`;
    };

    const onPointerLeave = (event) => {
      event.currentTarget.style.transform = '';
    };

    if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
      tiltCards.forEach((card) => {
        card.addEventListener('pointermove', onPointerMove);
        card.addEventListener('pointerleave', onPointerLeave);
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      if (observer) {
        observer.disconnect();
      }

      tiltCards.forEach((card) => {
        card.removeEventListener('pointermove', onPointerMove);
        card.removeEventListener('pointerleave', onPointerLeave);
        card.style.transform = '';
      });

      revealItems.forEach((item) => {
        item.classList.remove('is-visible');
        item.style.removeProperty('--reveal-delay');
      });

      root.classList.remove('motion-ready');
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />
    </>
  );
}
