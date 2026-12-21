export const themeFonts = {
  stix: {
    name: 'STIX Two Text',
    googleFontsUrl: 'https://fonts.google.com/specimen/STIX+Two+Text',
    fallback: 'serif',
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  lato: {
    name: 'Lato',
    googleFontsUrl: 'https://fonts.google.com/specimen/Lato',
    fallback: 'sans-serif',
    weights: {
      thin: 100,
      light: 300,
      regular: 400,
      bold: 700,
      black: 900,
    },
  },
} as const

export const themeColors = {
  black: '#000000',
  white: '#ffffff',

  ink: '#050a0f',
  paper: '#faf5f0',

  navy: '#051437',
  tan: '#faebc8',

  blue: '#0537c8',
  yellow: '#fac837',

  ocean: '#0f8cb9',
  orange: '#f07346',

  cyan: '#23cdf0',
  scarlet: '#dc320f',

  ice: '#d2e6f0',
  brown: '#2d190f',

  aqua: '#91faf5',
  maroon: '#6e050a',

  turquoise: '#32d7be',
  red: '#cd2841',

  teal: '#148278',
  rose: '#eb7d87',

  evergreen: '#052d2d',
  blush: '#fad2d2',

  green: '#059164',
  pink: '#fa6e9b',

  sage: '#91cda0',
  purple: '#6e325f',

  slate: '#50555a',
  gray: '#afaaa5',

  charcoal: `#1e2323`,
  cloud: `#e1dcdc`,
} as const

/** Choose the higher-contrast default text color for a six-digit palette color. */
export function contrastingText(hex: string): string {
  const channels = [1, 3, 5].map((offset) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  return (luminance + 0.05) / 0.05 >= 1.05 / (luminance + 0.05) ? themeColors.ink : themeColors.paper
}
