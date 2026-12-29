import { getScreenSize, LAYOUTS } from '@/theme/layout';

test('chaque téléphone reçoit la famille prévue', () => {
  expect(getScreenSize(375, 667)).toBe('compact'); // iPhone SE
  expect(getScreenSize(360, 640)).toBe('compact'); // petit Android
  expect(getScreenSize(393, 852)).toBe('regular'); // iPhone 15 Pro
  expect(getScreenSize(402, 874)).toBe('regular'); // iPhone 17 Pro
  expect(getScreenSize(440, 956)).toBe('large'); // iPhone 17 Pro Max
});

test('les dimensions de référence sont celles de l’iPhone 17 Pro', () => {
  expect(LAYOUTS.regular.size(36)).toBe(36);
  expect(LAYOUTS.large.size(36)).toBeGreaterThan(36);
  expect(LAYOUTS.compact.size(36)).toBeLessThan(36);
});

test('le texte courant ne rétrécit pas sur un petit écran', () => {
  expect(LAYOUTS.compact.typography.body.fontSize).toBe(LAYOUTS.regular.typography.body.fontSize);
});
