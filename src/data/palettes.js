// The seven colours the whole site is built from. Each key is a CSS variable.
export const paletteColors = [
  { key: '--bg', label: 'Background' },
  { key: '--surface', label: 'Cards and dial face' },
  { key: '--deep', label: 'Menu, header and icon wells' },
  { key: '--accent', label: 'Main accent' },
  { key: '--accent-2', label: 'Second accent' },
  { key: '--text', label: 'Text' },
  { key: '--muted', label: 'Quiet text and icons' }
];

const palette = (name, ...colors) => ({
  name,
  colors: Object.fromEntries(paletteColors.map(({ key }, i) => [key, colors[i]]))
});

// The first one is the site's own palette: keep it in step with globals.scss.
export const palettes = [
  palette('Plum and mint', '#3b2c35', '#563456', '#2f222a', '#a5ffd6', '#ffdfaf', '#ffffff', '#c4b0c5'),
  palette('February', '#1a1a2e', '#0f3460', '#12121f', '#ff8f8f', '#ffe66d', '#f2f2f2', '#a8dadc'),
  palette('Teal and apricot', '#12363a', '#1f5357', '#0b2427', '#ffb980', '#f7e3a1', '#ffffff', '#b4d1cf'),
  palette('Violet and marigold', '#2b1d3a', '#4a2f63', '#1e1429', '#ffc857', '#ffb3c1', '#ffffff', '#c6b6d6'),
  palette('Forest and blush', '#1f3329', '#345444', '#15241c', '#ffbfca', '#ece1a8', '#ffffff', '#b9cfc2'),
  palette('Light plum', '#f8f2f6', '#eaddea', '#dccbdc', '#6b2f6b', '#8f3532', '#2b1d2a', '#5d4a5c')
];
