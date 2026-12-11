export const palette = {
  ink: '#05020c',
  cyan: '#22d3ee',
  cyanSoft: '#67e8f9',
  violet: '#8b5cf6',
  violetSoft: '#a78bfa',
  fuchsia: '#e879f9',
} as const;

export type PaletteColor = (typeof palette)[keyof typeof palette];

export const withAlpha = (hexColor: string, alpha: number): string => {
  const hexDigits = hexColor.replace('#', '');
  const red = parseInt(hexDigits.slice(0, 2), 16);
  const green = parseInt(hexDigits.slice(2, 4), 16);
  const blue = parseInt(hexDigits.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};
