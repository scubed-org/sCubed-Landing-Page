import { style, styleVariants } from '@vanilla-extract/css';

import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../styles/tokens.css';

// Lines of bio shown before "Read full bio".
const PREVIEW_LINES = 5;
const PREVIEW_HEIGHT = `calc(${PREVIEW_LINES} * ${typography.lineHeight.relaxed}em)`;
// The preview fades out over its last ~2 lines.
const FADE = `calc(${PREVIEW_HEIGHT} * 0.45)`;

// Opening and closing a bio takes this long. MentorBio waits for it too.
export const BIO_TRANSITION_MS = 400;
const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';

// The fade is always there, but sized to sit just below the text, so it
// slides into view when a bio closes and out of view when it opens.
const fadeMask = `linear-gradient(to bottom, #000 calc(100% - ${FADE}), transparent)`;

export const bioText = style({
  overflow: 'hidden',
  fontSize: typography.fontSize.sm,
  lineHeight: typography.lineHeight.relaxed,
  color: colors.neutral[600],
  maskImage: fadeMask,
  WebkitMaskImage: fadeMask,
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'top',
  WebkitMaskPosition: 'top',
  maskSize: `100% calc(100% + ${FADE})`,
  WebkitMaskSize: `100% calc(100% + ${FADE})`,
  transition: [
    `max-height ${BIO_TRANSITION_MS}ms ${EASE}`,
    `mask-size ${BIO_TRANSITION_MS}ms ${EASE}`,
    `-webkit-mask-size ${BIO_TRANSITION_MS}ms ${EASE}`,
  ].join(', '),
  '@media': {
    'screen and (min-width: 768px)': {
      fontSize: typography.fontSize.base,
    },
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

// Closed, or closing: cut to the preview with the fade showing.
export const bioTextClipped = style({
  maxHeight: PREVIEW_HEIGHT,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
});

// Fully closed. Set only once a bio has finished closing, so the paragraph
// gaps don't snap shut while it animates.
export const bioTextPreview = style({});

// No paragraph gaps in the preview, so it never ends on a blank line.
export const bioParagraph = style({
  margin: `0 0 ${spacing.sm}`,
  selectors: {
    '&:last-child': {
      marginBottom: 0,
    },
    [`${bioTextPreview} &`]: {
      marginBottom: 0,
    },
  },
});

export const bioToggle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  marginTop: spacing.xs,
  padding: '4px 0',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.semibold,
  color: colors.primary[500],
  transition: 'color 0.2s ease',
  ':hover': {
    color: colors.primary[700],
  },
  ':focus-visible': {
    outline: `2px solid ${colors.primary[600]}`,
    outlineOffset: '2px',
    borderRadius: radius.sm,
  },
});

const bioToggleIconBase = style({
  transition: 'transform 0.2s ease',
});

export const bioToggleIcon = styleVariants({
  collapsed: [bioToggleIconBase],
  expanded: [bioToggleIconBase, { transform: 'rotate(180deg)' }],
});
