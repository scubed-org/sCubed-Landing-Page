'use client';

import { ChevronDown } from 'lucide-react';
import React, { useLayoutEffect, useRef, useState } from 'react';

import { useMentorBioGroup } from '../MentorBioGroup';

import {
  BIO_TRANSITION_MS,
  bioParagraph,
  bioText,
  bioTextClipped,
  bioTextPreview,
  bioToggle,
  bioToggleIcon,
} from './styles.css';

interface MentorBioProps {
  id: string;
  paragraphs: string[];
}

type Phase = 'closed' | 'opening' | 'open' | 'closing';

// Ends an animation even when no transitionend arrives (reduced motion,
// or a bio no taller than its preview).
const SETTLE_MS = BIO_TRANSITION_MS + 100;

// Space left between the sticky site header and a card scrolled up to it.
const CARD_GAP_PX = 16;

const isBelow = (element: Element, reference: Element): boolean =>
  Boolean(
    reference.compareDocumentPosition(element) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  );

const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// How long the header stays pinned after a jump; iPad needs about 3 frames.
const HEADER_HOLD_MS = 300;

// Jumps the page by `shift` without the sticky site header flickering.
// After a script jumps the page, iPad Safari takes a few frames to place
// sticky elements again and draws the page without the header meanwhile.
// So for those frames the header is pinned with position: fixed, with a
// placeholder of its size keeping the layout the same.
const jumpBy = (shift: number): void => {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header || header.style.position === 'fixed') {
    window.scrollBy({ top: shift, behavior: 'instant' });
    return;
  }

  const { top, left, width, height } = header.getBoundingClientRect();
  const placeholder = document.createElement('div');
  placeholder.style.height = `${height}px`;
  header.after(placeholder);
  Object.assign(header.style, {
    position: 'fixed',
    top: `${top}px`,
    left: `${left}px`,
    width: `${width}px`,
  });

  window.scrollBy({ top: shift, behavior: 'instant' });

  window.setTimeout(() => {
    Object.assign(header.style, { position: '', top: '', left: '', width: '' });
    placeholder.remove();
  }, HEADER_HOLD_MS);
};

// The full bio stays in the HTML; closed only hides it visually.
// Only one bio in the group is open at a time.
//
// The page is never scrolled while a bio animates. Scrolling to follow
// moving content shakes on iPad Safari, which applies scrolls a frame late.
// Instead, nothing the reader is looking at moves:
// - Opening a bio closes an open one above it at once, in the same frame as
//   a matching scroll, so this bio stays still and then opens downwards.
// - "Show less" brings the card's top into view while the bio closes up
//   towards it, so the reader isn't left below the card.
const MentorBio: React.FC<MentorBioProps> = ({ id, paragraphs }) => {
  const { openId, setOpenId } = useMentorBioGroup();
  const expanded = openId === id;
  const [phase, setPhase] = useState<Phase>('closed');
  const textRef = useRef<HTMLDivElement>(null);
  const wasExpanded = useRef(expanded);
  // Where this bio started on screen when opening it closes one above it.
  const topBeforeOpening = useRef<number | null>(null);

  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || wasExpanded.current === expanded) return;
    wasExpanded.current = expanded;

    // Another bio below opened: close at once, so it doesn't move.
    const opened = openId ? document.getElementById(openId) : null;
    if (!expanded && opened && isBelow(opened, text)) {
      // No transition even if it was still opening; put it back once the
      // closed height has been drawn.
      text.style.transition = 'none';
      text.style.maxHeight = '';
      setPhase('closed');
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          text.style.transition = '';
        }),
      );
      return;
    }

    // Otherwise animate from the height the bio has right now, which also
    // covers a click in the middle of an animation.
    text.style.maxHeight = `${text.getBoundingClientRect().height}px`;
    setPhase(expanded ? 'opening' : 'closing');
  }, [expanded, openId]);

  // Animate the height: up to the full bio, or back down to the preview.
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || (phase !== 'opening' && phase !== 'closing')) return;

    // A bio above has just closed: scroll by what it gave up, in this same
    // frame, so this one is still where the reader tapped it.
    if (phase === 'opening' && topBeforeOpening.current !== null) {
      const shift = text.getBoundingClientRect().top - topBeforeOpening.current;
      topBeforeOpening.current = null;
      if (Math.abs(shift) >= 1) jumpBy(shift);
    }

    // Reading the height also makes the browser take in the starting
    // height before it changes.
    const fullHeight = text.scrollHeight;
    text.style.maxHeight = phase === 'opening' ? `${fullHeight}px` : '';

    const settle = () => {
      text.style.maxHeight = '';
      setPhase(phase === 'opening' ? 'open' : 'closed');
    };
    const onEnd = (event: TransitionEvent) => {
      if (event.target === text && event.propertyName === 'max-height') {
        settle();
      }
    };
    text.addEventListener('transitionend', onEnd);
    const timer = window.setTimeout(settle, SETTLE_MS);
    return () => {
      text.removeEventListener('transitionend', onEnd);
      window.clearTimeout(timer);
    };
  }, [phase]);

  const handleToggle = () => {
    const text = textRef.current;
    if (!text) return;

    if (expanded) {
      // "Show less": if the card's top is hidden above, scroll it into view.
      // The card's top doesn't move as the bio closes, so this target holds.
      const card = text.closest('article') ?? text;
      const header = document.querySelector('[data-site-header]');
      const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < headerBottom) {
        window.scrollTo({
          top: window.scrollY + cardTop - headerBottom - CARD_GAP_PX,
          behavior: prefersReducedMotion() ? 'instant' : 'smooth',
        });
      }
    } else {
      const open = openId ? document.getElementById(openId) : null;
      if (open && isBelow(text, open)) {
        topBeforeOpening.current = text.getBoundingClientRect().top;
      }
    }

    setOpenId(expanded ? null : id);
  };

  const className = [
    bioText,
    (phase === 'closed' || phase === 'closing') && bioTextClipped,
    phase === 'closed' && bioTextPreview,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div id={id} ref={textRef} className={className}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className={bioParagraph}>
            {paragraph}
          </p>
        ))}
      </div>
      <button
        type="button"
        className={bioToggle}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={handleToggle}
      >
        {expanded ? 'Show less' : 'Read full bio'}
        <ChevronDown
          className={bioToggleIcon[expanded ? 'expanded' : 'collapsed']}
          size={18}
          aria-hidden
        />
      </button>
    </>
  );
};

export default MentorBio;
