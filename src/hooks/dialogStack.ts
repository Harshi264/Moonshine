const open: symbol[] = [];

export const dialogStack = {
  push(id: symbol): void {
    const at = open.indexOf(id);
    if (at !== -1) open.splice(at, 1);
    open.push(id);
  },
  remove(id: symbol): void {
    const at = open.indexOf(id);
    if (at !== -1) open.splice(at, 1);
  },
  isTop(id: symbol): boolean {
    return open.length > 0 && open[open.length - 1] === id;
  },
};
