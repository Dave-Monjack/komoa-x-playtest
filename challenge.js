export const order = ['roof', 'snowboard', 'mtb', 'enduro'];
export class Tour {
  constructor(saved) {
    this.scores =
      Array.isArray(saved) && saved.length <= order.length && saved.every(valid)
        ? saved.slice()
        : [];
  }
  get next() {
    return order[this.scores.length];
  }
  get total() {
    return this.scores.reduce((sum, p) => sum + p, 0);
  }
  finish(sport, points) {
    if (!this.next || sport !== this.next || !valid(points)) return false;
    this.scores.push(points);
    return true;
  }
}
function valid(points) {
  return Number.isSafeInteger(points) && points >= 0 && points <= 10000000;
}
