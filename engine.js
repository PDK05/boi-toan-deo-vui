// Phần toán: xào bài và đếm chính xác mọi trường hợp. Không hàm nào ở đây nhận câu hỏi làm tham số.
const kindOf = s => s > 0 ? 'yes' : s < 0 ? 'no' : 'mid';

// Số nguyên đều trong [0, n), loại bỏ phần lẻ để không lệch xác suất
function randInt(n) {
  const buf = new Uint32Array(1), lim = Math.floor(2 ** 32 / n) * n;
  do crypto.getRandomValues(buf); while (buf[0] >= lim);
  return buf[0] % n;
}

// Bốc k lá không hoàn lại (Fisher–Yates, dừng sau k bước): [{c: chỉ số lá, r: 0 xuôi / 1 ngược}]
function drawCards(k, rev) {
  const a = CARDS.map((_, i) => i), out = [];
  for (let i = 0; i < k; i++) {
    const j = i + randInt(a.length - i);
    [a[i], a[j]] = [a[j], a[i]];
    out.push({ c: a[i], r: rev ? randInt(2) : 0 });
  }
  return out;
}

const scoreOf = d => CARDS[d.c].score[d.r];
const sumOf = ds => ds.reduce((t, d) => t + scoreOf(d), 0);

// Đếm mọi cách bốc k lá có thứ tự, gom theo tổng điểm. Quy hoạch động với BigInt nên kết quả chính xác, không phải mô phỏng.
function distribution(k, rev) {
  const dp = Array.from({ length: k + 1 }, () => new Map());
  dp[0].set(0, 1n);
  for (const card of CARDS)
    for (let j = k; j > 0; j--)
      for (const [s, ways] of dp[j - 1])
        for (const v of rev ? card.score : [card.score[0]])
          dp[j].set(s + v, (dp[j].get(s + v) || 0n) + ways);
  let fact = 1n;
  for (let i = 2n; i <= BigInt(k); i++) fact *= i;
  const by = new Map([...dp[k]].map(([s, w]) => [s, w * fact]).sort((a, b) => a[0] - b[0]));
  const t = { yes: 0n, mid: 0n, no: 0n };
  for (const [s, w] of by) t[kindOf(s)] += w;
  return { by, ...t, total: t.yes + t.mid + t.no };
}
