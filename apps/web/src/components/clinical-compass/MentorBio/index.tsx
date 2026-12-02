'use client';

import { ChevronDown } from 'lucide-react';
import React, { useLayoutEffect, useRef, useState } from 'react';

import { bioParagraph, bioText, bioToggle, bioToggleIcon } from './styles.css';

interface MentorBioProps {
  id: string;
  paragraphs: string[];
}

// The full bio stays in the HTML; collapsed only hides it visually.
const MentorBio: React.FC<MentorBioProps> = ({ id, paragraphs }) => {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const toggleTopBeforeCollapse = useRef<number | null>(null);
  const state = expanded ? 'expanded' : 'collapsed';

  // Keep the button where it was so collapsing a long bio doesn't
  // leave the reader further down the page.
  useLayoutEffect(() => {
    const before = toggleTopBeforeCollapse.current;
    if (before === null || !toggleRef.current) return;
    toggleTopBeforeCollapse.current = null;
    const after = toggleRef.current.getBoundingClientRect().top;
    window.scrollBy({ top: after - before, behavior: 'instant' });
  }, [expanded]);

  const handleToggle = () => {
    if (expanded && toggleRef.current) {
      toggleTopBeforeCollapse.current =
        toggleRef.current.getBoundingClientRect().top;
    }
    setExpanded((prev) => !prev);
  };

  return (
    <>
      <div id={id} className={bioText[state]}>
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
        <ChevronDown className={bioToggleIcon[state]} size={18} aria-hidden />
      </button>
    </>
  );
};

export default MentorBio;
