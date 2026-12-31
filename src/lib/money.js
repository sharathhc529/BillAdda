// Per member: money spent, their share, and net (positive means they get money back).
export function balances(g) {
  const b = {};
  g.members.forEach((x) => {
    b[x.id] = { spent: 0, share: 0, net: 0 };
  });
  g.expenses.forEach((x) => {
    const each = x.amount / x.among.length;
    if (b[x.paidBy]) {
      b[x.paidBy].net += x.amount;
      if (x.kind === 'expense') b[x.paidBy].spent += x.amount;
    }
    x.among.forEach((id) => {
      if (b[id]) {
        b[id].net -= each;
        if (x.kind === 'expense') b[id].share += each;
      }
    });
  });
  return b;
}

// Fewest-ish payments that settle everyone: biggest debtor pays biggest creditor.
export function transfers(g, b) {
  const cr = [],
    dr = [];
  g.members.forEach((x) => {
    const v = Math.round(b[x.id].net * 100) / 100;
    if (v > 0.5) cr.push({ id: x.id, amt: v });
    else if (v < -0.5) dr.push({ id: x.id, amt: -v });
  });
  cr.sort((p, q) => q.amt - p.amt);
  dr.sort((p, q) => q.amt - p.amt);
  const out = [];
  let i = 0,
    j = 0;
  while (i < dr.length && j < cr.length) {
    const amt = Math.min(dr[i].amt, cr[j].amt);
    out.push({ from: dr[i].id, to: cr[j].id, amt: amt });
    dr[i].amt -= amt;
    cr[j].amt -= amt;
    if (dr[i].amt < 0.5) i++;
    if (cr[j].amt < 0.5) j++;
  }
  return out;
}

export function total(g) {
  return g.expenses.filter((x) => x.kind === 'expense').reduce((t, x) => t + x.amount, 0);
}

export function formatRupees(v) {
  const r = Math.round(v * 100) / 100;
  return '₹' + r.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}
