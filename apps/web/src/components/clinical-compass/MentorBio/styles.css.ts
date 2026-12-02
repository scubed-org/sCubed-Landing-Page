import { style, styleVariants } from '@vanilla-extract/css';

import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../styles/tokens.css';

// Lines of bio shown before "Read full bio".
const PREVIEW_LINES = 5;

const bioTextBase = style({
  fontSize: typography.fontSize.sm,
  lineHeight: typography.lineHeight.relaxed,
  color: colors.neutral[600],
  '@media': {
    'screen and (min-width: 768px)': {
      fontSize: typography.fontSize.base,
    },
  },
});

const bioTextCollapsed = style({
  maxHeight: `calc(${PREVIEW_LINES} * ${typography.lineHeight.relaxed}em)`,
  overflow: 'hidden',
  maskImage: 'linear-gradient(to bottom, #000 55%, transparent)',
  WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent)',
});

export const bioText = styleVariants({
  collapsed: [bioTextBase, bioTextCollapsed],
  expanded: [bioTextBase],
});

// No paragraph gaps in the preview, so it never ends on a blank line.
export const bioParagraph = style({
  margin: `0 0 ${spacing.sm}`,
  selectors: {
    '&:last-child': {
      marginBottom: 0,
    },
    [`${bioTextCollapsed} &`]: {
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
