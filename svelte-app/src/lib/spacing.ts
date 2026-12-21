/** Tailwind utilities for the spacing scale defined in app.css. */
export const spacingClasses = {
  0: { padding: 'p-0', gap: 'gap-0' },
  1: { padding: 'p-1', gap: 'gap-1' },
  2: { padding: 'p-2', gap: 'gap-2' },
  3: { padding: 'p-3', gap: 'gap-3' },
  4: { padding: 'p-4', gap: 'gap-4' },
  5: { padding: 'p-5', gap: 'gap-5' },
  6: { padding: 'p-6', gap: 'gap-6' },
  8: { padding: 'p-8', gap: 'gap-8' },
  10: { padding: 'p-10', gap: 'gap-10' },
  12: { padding: 'p-12', gap: 'gap-12' },
  16: { padding: 'p-16', gap: 'gap-16' },
  20: { padding: 'p-20', gap: 'gap-20' },
  40: { padding: 'p-40', gap: 'gap-40' },
} as const

export type Spacing = keyof typeof spacingClasses
