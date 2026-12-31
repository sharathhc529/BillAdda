export function openWhatsApp(text) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}

// Draws the summary table on a canvas and downloads it as a PNG.
export async function saveSummaryImage({ title, date, headers, rows, total, settleTitle, settle }) {
  const width = 720,
    pad = 32,
    rowHeight = 48;
  const height = pad * 2 + 64 + rowHeight * (rows.length + 2) + 56 + settle.length * 34;
  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  const c = canvas.getContext('2d');
  c.scale(2, 2);
  const font = (weight, size) => {
    c.font = `${weight} ${size}px "Inter Variable", system-ui, sans-serif`;
  };
  const put = (text, x, y, color = '#111827', align = 'left', max) => {
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(text, x, y, max);
  };
  c.fillStyle = '#FFFFFF';
  c.fillRect(0, 0, width, height);
  font(700, 26);
  put(title, pad, pad + 26, '#111827', 'left', width - pad * 2 - 160);
  font(400, 16);
  put(date, width - pad, pad + 24, '#4B5563', 'right');

  const columns = [pad, 390, 530, width - pad];
  let y = pad + 64;
  const line = (cells, colors = []) => {
    cells.forEach((cell, i) => put(cell, columns[i], y + 30, colors[i], i ? 'right' : 'left', i ? 130 : 220));
    y += rowHeight;
    c.fillStyle = '#E5E7EB';
    c.fillRect(pad, y, width - pad * 2, 1);
  };
  font(600, 15);
  line(
    headers,
    headers.map(() => '#4B5563'),
  );
  font(500, 18);
  rows.forEach((row) => line([row.name, row.spent, row.share, row.balance], [undefined, undefined, undefined, row.color]));
  font(700, 18);
  line(total);
  y += 40;
  put(settleTitle, pad, y);
  font(500, 18);
  settle.forEach((text) => {
    y += 34;
    put(text, pad, y, '#111827', 'left', width - pad * 2);
  });

  const blob = await new Promise((done, fail) => canvas.toBlob((b) => (b ? done(b) : fail(new Error('No image'))), 'image/png'));
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title.replace(/[^\p{L}\p{M}\p{N} _-]/gu, '').trim() || 'billadda'}.png`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
