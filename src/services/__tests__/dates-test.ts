import { msUntilTomorrow } from '@/services/dates';

const MINUTE = 60 * 1000;

describe('msUntilTomorrow', () => {
  it('compte jusqu’au prochain minuit', () => {
    expect(msUntilTomorrow(new Date(2026, 11, 28, 23, 59))).toBe(MINUTE);
  });

  it('donne un jour entier à minuit pile, jamais zéro', () => {
    expect(msUntilTomorrow(new Date(2026, 11, 28))).toBe(24 * 60 * MINUTE);
  });

  it('passe à l’année suivante', () => {
    expect(msUntilTomorrow(new Date(2026, 11, 31, 23, 0))).toBe(60 * MINUTE);
  });
});
