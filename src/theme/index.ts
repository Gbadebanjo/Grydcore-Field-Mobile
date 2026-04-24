export const Colors = {
  // Brand
  amber: '#F59E0B',
  amberLight: '#FCD34D',
  amberMuted: 'rgba(245,158,11,0.15)',

  // Dark theme
  dark: {
    bg: '#0F1923',
    surface: '#1A2633',
    surfaceElevated: '#243040',
    border: 'rgba(255,255,255,0.08)',
    text: '#F0F4F8',
    textSecondary: '#8FA3B8',
    textMuted: '#4A6070',
  },

  // Light theme
  light: {
    bg: '#F0EEE9',
    surface: '#FFFFFF',
    surfaceElevated: '#F7F5F2',
    border: 'rgba(0,0,0,0.08)',
    text: '#111827',
    textSecondary: '#4B5563',
    textMuted: '#9CA3AF',
  },

  // Priority
  priority: {
    critical: '#EF4444',
    criticalBg: 'rgba(239,68,68,0.12)',
    high: '#F97316',
    highBg: 'rgba(249,115,22,0.12)',
    medium: '#F59E0B',
    mediumBg: 'rgba(245,158,11,0.12)',
    low: '#6B7280',
    lowBg: 'rgba(107,114,128,0.12)',
  },

  // Status
  status: {
    open: '#3B82F6',
    openBg: 'rgba(59,130,246,0.12)',
    in_progress: '#F59E0B',
    in_progressBg: 'rgba(245,158,11,0.12)',
    pending_parts: '#8B5CF6',
    pending_partsBg: 'rgba(139,92,246,0.12)',
    resolved: '#10B981',
    resolvedBg: 'rgba(16,185,129,0.12)',
    closed: '#6B7280',
    closedBg: 'rgba(107,114,128,0.12)',
  },

  // Sync
  sync: {
    synced: '#10B981',
    pending: '#F59E0B',
    offline: '#EF4444',
    error: '#EF4444',
  },

  // Notification types
  notification: {
    assignment: '#3B82F6',
    sla_warning: '#EF4444',
    update: '#F59E0B',
    system: '#6B7280',
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const Typography = {
  // Weight names for Inter
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    xxl: 30,
  },
} as const;
