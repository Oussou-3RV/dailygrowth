// https://docs.expo.dev/develop/unit-testing/

// Un fuseau fixe : même résultat sur tous les ordinateurs, et avec changements d'heure.
process.env.TZ = 'Europe/Paris';

module.exports = {
  preset: 'jest-expo',
};
