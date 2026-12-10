import { style } from '@vanilla-extract/css';

import {
  colors,
  radius,
  spacing,
  typography,
} from '../../../styles/tokens.css';

// Card layout mirrors "Meet Our Expert Team" on the Our Team page.
const TABLET_UP = 'screen and (min-width: 768px)';
const DESKTOP_UP = 'screen and (min-width: 1025px)';

export const mentorsList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing.lg,
  maxWidth: '72rem',
  margin: '0 auto',
});

export const mentorCard = style({
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  borderRadius: radius.lg,
  background: `linear-gradient(135deg, ${colors.white} 0%, #fafbff 100%)`,
  border: '1px solid rgba(122, 126, 237, 0.08)',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
  transition:
    'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
  '@media': {
    // Lift on hover only where there is a real pointer. On iPad a tap
    // would leave the card lifted and nudge it while a bio opens.
    '(hover: hover)': {
      selectors: {
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 20px 60px rgba(122, 126, 237, 0.2)',
          borderColor: colors.primary[200],
        },
      },
    },
    // Tablet: photo beside the name, bio across the full card.
    [TABLET_UP]: {
      display: 'grid',
      gridTemplateColumns: '120px minmax(0, 1fr)',
      gridTemplateAreas: '"photo info" "bio bio"',
      columnGap: spacing.md,
      rowGap: spacing.sm,
      padding: spacing.lg,
    },
    // Desktop: photo on the left, name and bio on the right.
    [DESKTOP_UP]: {
      gridTemplateColumns: '160px minmax(0, 1fr)',
      gridTemplateAreas: '"photo info" "photo bio"',
      gridTemplateRows: 'auto 1fr',
      columnGap: '2.5rem',
      rowGap: '0.75rem',
    },
  },
});

export const mentorHeader = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: spacing.sm,
  padding: `${spacing.md} ${spacing.sm} ${spacing.sm}`,
  textAlign: 'center',
  background:
    'linear-gradient(135deg, rgba(122, 126, 237, 0.03) 0%, transparent 100%)',
  '@media': {
    // Photo and name become items of the card grid.
    [TABLET_UP]: {
      display: 'contents',
    },
  },
});

export const mentorImageWrapper = style({
  width: '120px',
  height: '120px',
  borderRadius: radius.full,
  overflow: 'hidden',
  flexShrink: 0,
  border: `4px solid ${colors.primary[100]}`,
  boxShadow: '0 4px 20px rgba(122, 126, 237, 0.15)',
  '@media': {
    [TABLET_UP]: {
      gridArea: 'photo',
      alignSelf: 'center',
    },
    // Top-aligned so the photo stays put when a bio expands.
    [DESKTOP_UP]: {
      alignSelf: 'start',
      width: '160px',
      height: '160px',
    },
  },
});

export const mentorImage = style({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center top',
});

export const mentorInfo = style({
  '@media': {
    [TABLET_UP]: {
      gridArea: 'info',
      alignSelf: 'center',
      textAlign: 'left',
    },
    [DESKTOP_UP]: {
      alignSelf: 'end',
      paddingTop: spacing.xs,
    },
  },
});

export const mentorName = style({
  margin: `0 0 ${spacing.xs}`,
  fontSize: typography.fontSize.xl,
  fontWeight: typography.fontWeight.bold,
  fontFamily: typography.fontFamily.heading,
  lineHeight: typography.lineHeight.snug,
  color: colors.primary[600],
});

export const mentorCredentials = style({
  margin: 0,
  fontSize: typography.fontSize.sm,
  fontWeight: typography.fontWeight.medium,
  color: colors.primary[500],
});

export const mentorBio = style({
  padding: `0 ${spacing.sm} ${spacing.sm}`,
  '@media': {
    [TABLET_UP]: {
      gridArea: 'bio',
      padding: 0,
      maxWidth: '52rem',
    },
  },
});
