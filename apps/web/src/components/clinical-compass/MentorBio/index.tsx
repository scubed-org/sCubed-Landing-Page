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

// The full bio stays in the HTML; closed only hides it visually.
// Only one bio in the group is open at a time.
const MentorBio: React.FC<MentorBioProps> = ({ id, paragraphs }) => {
  const { openId, setOpenId } = useMentorBioGroup();
  const expanded = openId === id;
  const [phase, setPhase] = useState<Phase>('closed');
  const textRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasExpanded = useRef(expanded);
  const anchor = useRef<{ element: HTMLElement; top: number } | null>(null);

  // Start opening or closing from the height the bio has right now, which
  // also covers a click in the middle of an animation.
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || wasExpanded.current === expanded) return;
    wasExpanded.current = expanded;
    text.style.maxHeight = `${text.getBoundingClientRect().height}px`;
    setPhase(expanded ? 'opening' : 'closing');
  }, [expanded]);

  // Animate the height: up to the full bio, or back down to the preview.
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || (phase !== 'opening' && phase !== 'closing')) return;

    // Let the browser take in the starting height before it changes.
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

  // While the bios move, keep what the reader clicked where it was on
  // screen. On "Show less" that is the button, so closing a long bio doesn't
  // leave them further down the page. On "Read full bio" it is the start of
  // this bio, so a longer bio closing above it doesn't pull it out of view.
  useLayoutEffect(() => {
    const pinned = anchor.current;
    if (!pinned) return;
    anchor.current = null;

    let frame = 0;
    const stopAt = performance.now() + SETTLE_MS;
    const hold = () => {
      const drift = pinned.element.getBoundingClientRect().top - pinned.top;
      if (Math.abs(drift) >= 0.5) {
        window.scrollBy({ top: drift, behavior: 'instant' });
      }
      if (performance.now() < stopAt) frame = requestAnimationFrame(hold);
    };
    // Let go as soon as the reader scrolls on their own.
    const release = () => cancelAnimationFrame(frame);
    window.addEventListener('wheel', release, { passive: true, once: true });
    window.addEventListener('touchmove', release, {
      passive: true,
      once: true,
    });
    frame = requestAnimationFrame(hold);

    return () => {
      release();
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchmove', release);
    };
  }, [expanded]);

  const handleToggle = () => {
    const element = expanded ? toggleRef.current : textRef.current;
    if (element) {
      anchor.current = { element, top: element.getBoundingClientRect().top };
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
        ref={toggleRef}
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
