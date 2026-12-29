import { splitIntoRows } from '@/services/tile-rows';

const rowLengths = (count: number, max: number) =>
  splitIntoRows(Array.from({ length: count }, (_, index) => index), max).map((row) => row.length);

test('les rangées sont équilibrées, sans tuile isolée', () => {
  expect(rowLengths(3, 3)).toEqual([3]);
  expect(rowLengths(4, 3)).toEqual([2, 2]);
  expect(rowLengths(5, 3)).toEqual([3, 2]);
  expect(rowLengths(7, 3)).toEqual([3, 2, 2]);
});

test('chaque élément apparaît une fois, dans son ordre', () => {
  const items = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  expect(splitIntoRows(items, 3).flat()).toEqual(items);
});

test('une liste vide ne donne aucune rangée', () => {
  expect(splitIntoRows([], 3)).toEqual([]);
});
