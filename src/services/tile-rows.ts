/**
 * Répartit des éléments en rangées équilibrées, les plus remplies d'abord.
 * Avec trois tuiles au plus : 4 donne 2 + 2 (et non 3 + 1), 5 donne 3 + 2.
 */
export function splitIntoRows<T>(items: T[], maxPerRow: number): T[][] {
  const rowCount = Math.ceil(items.length / maxPerRow);
  const rows: T[][] = [];
  let start = 0;
  for (let row = 0; row < rowCount; row += 1) {
    const end = start + Math.ceil((items.length - start) / (rowCount - row));
    rows.push(items.slice(start, end));
    start = end;
  }
  return rows;
}
