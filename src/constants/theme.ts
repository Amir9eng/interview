export const theme = {
  colors: {
    primary: '#1877F2',
    backgroundDark: '#0D1117',
    backgroundLight: '#FFFFFF',
    textDark: '#FFFFFF',
    textLight: '#1F2937',
    textGray: '#6B7280',
    success: '#22C55E',
    error: '#EF4444',
    warning: '#F59E0B',
    cancel: '#FEE2E2',
    cancelDark: '#EF4444',
    cardDark: '#161B22',
    cardLight: '#F3F4F6',
    borderDark: '#30363D',
    borderLight: '#E5E7EB',
    white: '#FFFFFF',
    black: '#000000',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    pill: 9999,
  },
  typography: {
    h1: {
      fontSize: 24,
      fontWeight: 'bold' as const,
    },
    h2: {
      fontSize: 20,
      fontWeight: 'bold' as const,
    },
    h3: {
      fontSize: 18,
      fontWeight: '600' as const,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal' as const,
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal' as const,
    },
    tiny: {
      fontSize: 12,
      fontWeight: 'normal' as const,
    },
  },
};

export type Theme = typeof theme;
