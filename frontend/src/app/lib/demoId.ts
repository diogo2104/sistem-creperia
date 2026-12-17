/** Local demo IDs only; the future API must allocate persistent IDs. */
export function createDemoIdSequence(rows: ReadonlyArray<{ id: number }>): () => number {
  let last = rows.reduce((max, row) => Math.max(max, row.id), 0);
  return () => {
    if (!Number.isSafeInteger(last) || last >= Number.MAX_SAFE_INTEGER) {
      throw new RangeError('Limite de identificadores da demonstração.');
    }
    last += 1;
    return last;
  };
}
