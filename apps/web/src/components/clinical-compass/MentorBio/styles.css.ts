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

// The preview fades out with a plain overlay in the card's own colour (the
// card's background runs from white to #fafbff). A CSS mask would do the
// same, but iPad Safari draws masked text on its own layer and redraws it a
// frame late when the page moves, so it flickers over the cards around it.
const CARD_COLOUR = '252, 252, 255';

export const bioText = style({
  position: 'relative',
  overflow: 'hidden',
  fontSize: typography.fontSize.sm,
  lineHeight: typography.lineHeight.relaxed,
  color: colors.neutral[600],
  transition: `max-height ${BIO_TRANSITION_MS}ms ${EASE}`,
  '::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: FADE,
    background: `linear-gradient(to bottom, rgba(${CARD_COLOUR}, 0), rgb(${CARD_COLOUR}))`,
    opacity: 0,
    pointerEvents: 'none',
    transition: `opacity ${BIO_TRANSITION_MS}ms ${EASE}`,
  },
  '@media': {
    'screen and (min-width: 768px)': {
      fontSize: typography.fontSize.base,
    },
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
      selectors: {
        '&::after': {
          transition: 'none',
        },
      },
    },
  },
});

// Closed, or closing: cut to the preview with the fade showing.
export const bioTextClipped = style({
  maxHeight: PREVIEW_HEIGHT,
  selectors: {
    '&::after': {
      opacity: 1,
    },
  },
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
