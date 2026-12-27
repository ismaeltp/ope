export function progress(done: number, total: number) {
  return total ? Math.round((done / total) * 100) : 0;
}
