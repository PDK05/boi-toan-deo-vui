const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NAME = { yes: 'Thuận', mid: 'Lưng chừng', no: 'Nghịch' };
const COLOR = { yes: '#4f86e8', mid: '#8b8f99', no: '#e05656' };
const KINDS = ['yes', 'mid', 'no'];
const FALLBACK = 'Mọi chuyện rồi có ổn không?';
const SAMPLES = ['Người đó có thích tôi không?', 'Tôi có nên nghỉ việc không?', 'Kỳ thi này tôi có đỗ không?', 'Năm sau tôi có giàu không?'];
const POS = {
  tq: ['Quá khứ', 'điều đã dẫn tới lúc này'], ht: ['Hiện tại', 'tình thế bạn đang đứng'], tl: ['Tương lai', 'hướng mọi việc đang đi'],
  tt: ['Tình huống', 'cốt lõi của câu hỏi'], tn: ['Trở ngại', 'điều cản đường'], lk: ['Lời khuyên', 'thái độ nên giữ'], kq: ['Kết quả', 'điểm đến nếu cứ đi tiếp'],
  gr: ['Gốc rễ', 'nguyên nhân sâu bên dưới'], an: ['Điều ẩn giấu', 'thứ bạn chưa nhìn thấy'], ng: ['Người xung quanh', 'ảnh hưởng từ người khác'],
  hs: ['Hy vọng và nỗi sợ', 'điều bạn vừa mong vừa ngại'], dm: ['Điểm mạnh', 'thứ bạn có trong tay'], td: ['Thông điệp', 'câu trả lời ngắn gọn nhất'],
};
const SPREADS = [, 'td', 'tt lk', 'tq ht tl', 'tt tn lk kq', 'tq ht tl gr lk', 'tq ht tl gr lk kq', 'tq ht an tn ng lk kq', 'tq ht an tn ng hs lk kq', 'tq ht an tn ng dm hs lk kq'].map(s => s && s.split(' '));

const state = { n: 3, rev: true, deck: [], picks: [], done: false, ran: false };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => matchMedia('(max-width: 900px)').matches;
const question = () => $('question').value.normalize('NFC').trim() || FALLBACK;
const label = d => CARDS[d.c].en + (d.r ? ' (ngược)' : '');
const img = (d, small) => `<img src="img/${small ? 's/' : ''}${CARDS[d.c].id}.webp" class="${d.r ? 'rev' : ''}" alt="${label(d)}">`;
const signed = s => s > 0 ? '+' + s : s < 0 ? '−' + -s : '0';
const big = n => n.toLocaleString('vi-VN');
const pct = (a, t) => (Number(a * 100000n / t) / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + '%';
const verdictHTML = s => `<span class="dot ${kindOf(s)}"></span>${NAME[kindOf(s)]}`;

/* ---------- BỐC BÀI ---------- */
let dealTimer;
function shuffle() {
  clearTimeout(dealTimer);
  state.deck = drawCards(78, state.rev); // thứ tự và chiều từng lá đã định xong trước khi người chơi chọn
  state.picks = []; state.done = false; state.choosing = state.custom = false;
  $('reading').hidden = true;
  $('d-verdict').textContent = '-';
  $('auto').disabled = false;
  renderFan(); renderHead();
}

// Hiệu ứng xào: gom về giữa, tách đôi rồi đan vào nhau hai lần, trải ra lại. Thứ tự thật đã được xào ở shuffle()
function riffle() {
  const fan = $('table').querySelector('.fan'); if (!fan || calm()) return;
  const cards = [...fan.children], W = fan.clientWidth, H = fan.clientHeight, w = cards[0].offsetWidth, h = cards[0].offsetHeight;
  fan.style.pointerEvents = 'none';
  $('d-stats').textContent = 'Đang xào bài…';
  const runs = cards.map((c, i) => {
    const x = (W - w) / 2 - c.offsetLeft, y = (H - h) / 2 - c.offsetTop, side = i % 2 ? 1 : -1, lift = (i / cards.length - .5) * 10;
    const pile = { transform: `translate(${x + lift * .3}px,${y - lift}px)` }, half = { transform: `translate(${x + side * w * .75}px,${y - lift}px) rotate(${side * 9}deg)` };
    const wave = i / cards.length * .05; // lá trên lá dưới rơi lệch nhịp
    return c.animate([{ transform: 'none', offset: 0 }, { ...pile, offset: .2 }, { ...half, offset: .32 }, { ...half, offset: .36 + wave }, { ...pile, offset: .47 + wave }, { ...half, offset: .6 }, { ...half, offset: .64 + wave }, { ...pile, offset: .75 + wave }, { ...pile, offset: .82 }, { transform: 'none', offset: 1 }],
      { duration: 2000, easing: 'ease-in-out' }).finished;
  });
  Promise.all(runs).then(() => { fan.style.pointerEvents = ''; if (fan.isConnected && !state.done) renderHead(); }, () => {});
}

function renderHead() {
  $('d-q').textContent = question(); $('d-q').title = question();
  $('d-count').textContent = `${state.picks.length} / ${state.n} lá`;
  if (state.choosing) return void ($('d-count').textContent = `${hand.length} lá`);
  const left = state.n - state.picks.length;
  $('d-stats').textContent = state.done ? 'Bấm vào một lá để tới lời giải của lá đó.' : left ? `Nghĩ về câu hỏi rồi chọn ${left} lá.` : 'Đang lật bài…';
  $('pos-list').textContent = SPREADS[state.n].map((p, i) => `${i + 1}. ${POS[p][0]}`).join('  ·  ');
}

function renderFan() {
  const cols = narrow() ? 13 : 26, rows = 78 / cols;
  const w = `min(${narrow() ? 17 : 11}cqw, ${(100 / rows * 0.5833 * 0.9).toFixed(2)}cqh)`;
  $('table').classList.remove('rows3', 'picker');
  $('table').innerHTML = `<div class="fan" style="--w:${w}">` + state.deck.map((_, i) => {
    const col = i % cols, row = Math.floor(i / cols), k = state.picks.indexOf(i);
    return `<button type="button" data-i="${i}" class="${k >= 0 ? 'picked' : ''}" aria-label="Lá úp số ${i + 1}" style="left:calc((100% - var(--w)) * ${col / (cols - 1)});top:calc(${(row + 0.13) * 100 / rows}%)"><img src="img/back.svg" alt="">${k >= 0 ? `<span class="no">${k + 1}</span>` : ''}</button>`;
  }).join('') + '</div>';
}

function pick(i) {
  if (state.done || state.picks.includes(i) || state.picks.length >= state.n) return;
  state.picks.push(i);
  const b = $('table').querySelector(`[data-i="${i}"]`);
  b.classList.add('picked');
  b.insertAdjacentHTML('beforeend', `<span class="no">${state.picks.length}</span>`);
  renderHead();
  if (state.picks.length === state.n) { $('auto').disabled = true; dealTimer = setTimeout(deal, calm() ? 0 : 650); }
}

const drawn = () => state.picks.map(i => state.deck[i]);

function renderSpread(open) {
  const n = state.n, per = narrow() ? Math.min(3, n) : n <= 5 ? n : Math.ceil(n / 2), rows = Math.ceil(n / per);
  $('table').classList.remove('picker');
  $('table').classList.toggle('rows3', rows === 3);
  $('table').innerHTML = `<div class="spread"><div class="spread-grid" style="--cols:${per};--rows:${rows}">` + drawn().map((d, i) =>
    `<button type="button" class="slot ${open ? 'up' : ''}" data-r="${i}" title="${label(d)}"><span class="pos">${i + 1}. ${POS[SPREADS[n][i]][0]}</span><span class="flip"><img class="back" src="img/back.svg" alt=""><img class="front ${d.r ? 'rev' : ''}" src="img/${CARDS[d.c].id}.webp" alt="${label(d)}"></span><span class="name">${CARDS[d.c].vi}${d.r ? ' (ngược)' : ''}</span></button>`).join('') + '</div></div>';
}

/* Tự chọn lá: dựng lại đúng bộ bài người khác vừa bốc */
let hand = [];
// Toạ độ trên bảng chọn: hàng A–F, cột 1–14. A, B là Ẩn chính; C–F là bốn bộ
const ROWS = { A: 'Ẩn chính (0\u2060–\u2060XIII)', B: 'Ẩn chính (XIV\u2060–\u2060XXI)', C: 'Ẩn phụ (Gậy)', D: 'Ẩn phụ (Cốc)', E: 'Ẩn phụ (Kiếm)', F: 'Ẩn phụ (Tiền)' };
const coord = i => i < 22 ? 'AB'[Math.floor(i / 14)] + (i % 14 + 1) : 'CDEF'[Math.floor((i - 22) / 14)] + ((i - 22) % 14 + 1);
function choose() {
  shuffle();
  state.choosing = true; state.said = ''; hand = [];
  $('table').classList.add('picker');
  const cells = '<span class="ax"></span>' + Array.from({ length: 14 }, (_, i) => `<span class="ax">${i + 1}</span>`).join('') + CARDS.map((c, i) => {
    const at = coord(i), first = at.slice(1) === '1';
    return `${first ? `<span class="ax side"><b>${at[0]}</b> ${ROWS[at[0]]}</span>` : ''}<button type="button" data-p="${i}" class="${first && c.id[0] !== 'm' ? 'first' : ''}" title="${at}: ${c.vi} (${c.en})" aria-label="${at}, ${c.vi}"><img src="img/s/${c.id}.webp" alt=""><span class="no"></span><span class="at">${at}</span></button>`;
  }).join('');
  $('table').innerHTML = `<div class="pick-bar"><span id="pick-msg"></span><button type="button" id="pick-clear">Bỏ hết</button><button type="button" class="primary" id="pick-go">Giải bộ này</button></div><div class="pick-area"><div class="pick-grid">${cells}</div></div>`;
  paintHand('Chọn các lá theo đúng thứ tự người ta bốc, tối đa 9 lá.');
  if (narrow()) $('table').scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
}
function paintHand(msg) {
  $('table').querySelectorAll('[data-p]').forEach(b => {
    const k = hand.findIndex(d => d.c === +b.dataset.p);
    b.classList.toggle('on', k >= 0); b.classList.toggle('rev', k >= 0 && !!hand[k].r);
    b.setAttribute('aria-pressed', k >= 0); b.querySelector('.no').textContent = k < 0 ? '' : k + 1;
  });
  $('pick-msg').textContent = msg;
  $('pick-go').disabled = $('pick-clear').disabled = !hand.length;
  $('d-count').textContent = `${hand.length} lá`;
  $('d-stats').textContent = 'Bấm một lần: lá xuôi. Bấm lần nữa: lá ngược. Bấm lần ba: bỏ chọn.';
}
function toggleHand(c) {
  const k = hand.findIndex(d => d.c === c), name = `${coord(c)}, ${CARDS[c].vi}`;
  if (k < 0) {
    if (hand.length === 9) return paintHand('Đã đủ 9 lá. Bỏ bớt một lá nếu muốn đổi.');
    hand.push({ c, r: 0 }); paintHand(`Lá ${hand.length}: ${name} (xuôi)`);
  } else if (!hand[k].r) { hand[k].r = 1; paintHand(`Lá ${k + 1}: ${name} (ngược)`); }
  else { hand.splice(k, 1); paintHand(`Đã bỏ ${name}`); }
}
function useHand() {
  state.n = hand.length;
  if (hand.some(d => d.r)) state.rev = true;
  state.deck = hand.slice(); state.picks = hand.map((_, i) => i);
  state.choosing = false; state.custom = true;
  $('auto').disabled = true; $('run').disabled = false;
  syncControls(); resetProof(); deal();
  if (narrow()) $('table').scrollIntoView({ block: 'start' });
}

function deal() {
  state.done = true; state.tale = 0; state.talk = null;
  renderSpread(false);
  $('table').querySelectorAll('.slot').forEach((s, i) => setTimeout(() => s.classList.add('up'), calm() ? 0 : 250 + i * 220));
  $('d-verdict').innerHTML = verdictHTML(sumOf(drawn()));
  renderHead(); renderReading();
  const r = $('reading'), p = $('draw-panel');
  if (!narrow()) p.scrollTo({ top: r.offsetTop - p.offsetTop - 14, behavior: calm() ? 'auto' : 'smooth' });
}

function overview(ds) {
  const terms = ds.map((d, i) => i ? (scoreOf(d) < 0 ? ' − ' : ' + ') + Math.abs(scoreOf(d)) : signed(scoreOf(d))).join('');
  return `${{ yes: 'Các lá nghiêng về phía thuận.', no: 'Các lá nghiêng về phía nghịch.', mid: 'Hai phía ngang nhau, chưa ngã ngũ.' }[kindOf(sumOf(ds))]} Cộng điểm: ${terms}${ds.length > 1 ? ' = ' + signed(sumOf(ds)) : ''}.`;
}

// Giải tổng cả trải bài thành một lời kể. Câu mở và câu kết do trang tự viết, dùng cho ai cũng được; phần giữa lấy lời giải của chính các lá đã bốc.
const LEAD = {
  tq: 'Nhìn về quá khứ nè', ht: 'Còn hiện tại', tl: 'Sắp tới nha', tt: 'Vào thẳng chuyện bạn hỏi', tn: 'Cái đang cản bạn', lk: 'Vũ trụ khuyên bạn', kq: 'Và kết quả cuối cùng',
  gr: 'Gốc rễ sâu xa', an: 'Có chuyện này bạn chưa biết', ng: 'Người xung quanh bạn', hs: 'Trong lòng bạn vừa mong vừa sợ', dm: 'Điểm mạnh của bạn', td: 'Vũ trụ nhắn bạn đúng một câu',
};
const HELLO = [
  'Bạn đọc được những dòng này thì không phải ngẫu nhiên đâu nha.',
  'Khoan, đừng vội bỏ qua, vũ trụ muốn bạn nhận thông điệp này.',
  'Hít một hơi thật sâu nào, năng lượng của bạn hôm nay mạnh lắm.',
  'Trời ơi, vừa lật bài ra là mình nổi da gà luôn.',
  'Bộ này lên tiếng rõ lắm nha, bạn ngồi xuống nghe mình nói.',
  'Mình không quen bạn, nhưng bài kể chuyện của bạn rõ lắm.',
];
const BARNUM = [
  'Mình cảm nhận bạn là người ngoài mặt thì ổn, nhưng trong lòng nghĩ nhiều lắm.',
  'Dạo này bạn hay suy nghĩ về đêm, có chuyện chưa kể với ai đúng không?',
  'Bạn cho đi nhiều mà ít khi được nhận lại tương xứng, mình thấy rõ luôn.',
  'Bạn mạnh mẽ vậy thôi chứ cũng có lúc chỉ muốn được ai đó hiểu mình.',
  'Gần đây có một người cứ quanh quẩn trong đầu bạn, bạn biết là ai mà.',
];
const SAY = {
  yes: ['CÓ', ['Năng lượng đang ủng hộ bạn, cứ tin vào trực giác của mình.', 'Cửa đang mở rồi, bạn chỉ cần bước tới.', 'Cái gì là của mình thì sẽ về với mình.', 'Tin vui đang trên đường tới, bạn mở lòng đón nha.']],
  no: ['KHÔNG', ['Ít nhất là lúc này. Cái gì không thuộc về mình thì để nó đi, cái tốt hơn đang tới.', 'Vũ trụ đang kéo bạn ra khỏi chuyện này để bảo vệ bạn.', 'Chưa đúng người, chưa đúng lúc, đừng ép.', 'Bạn biết câu trả lời từ trước rồi, chỉ là chưa muốn nhận thôi.']],
  mid: ['CHƯA RÕ', ['Vũ trụ chưa muốn trả lời, bạn đợi thêm tín hiệu nha.', 'Mọi thứ còn đang xoay, tùy bạn bước bước nào trước.', 'Hỏi lại khi lòng bạn yên hơn nha.', 'Có một chuyện phải xảy ra trước đã, rồi mới có câu trả lời.']],
};
const BYE = [
  'Ai thấy đúng thì nói “nhận” để giữ năng lượng nha.', 'Đón vía này về nha cả nhà.', 'Lưu lại nha, 3 ngày nữa quay lại xem có đúng không.', 'Đúng tới đâu thì bạn tự biết ha.',
  'Mình chỉ xem theo câu bạn hỏi thôi, thấy không hợp năng lượng thì bạn cứ bỏ qua nha.', 'Trong 7 ngày tới để ý các con số lặp lại nha.', 'Gửi cho người bạn đang nghĩ tới đi.',
];
// v: lần đổi cách kể. Độ dài các danh sách câu khác nhau nên rất lâu mới lặp lại nguyên một lời giải
function tale(ds, v = 0) {
  const pos = SPREADS[ds.length], idx = ds.map((_, i) => i), by = f => idx.reduce((a, b) => f(scoreOf(ds[b]), scoreOf(ds[a])) ? b : a);
  // nhiều lá thì chỉ kể lá đầu, lá xấu nhất, lá tốt nhất và lá cuối
  const mids = idx.slice(1, -1), pickMid = k => mids[(v + k) % mids.length];
  const keys = ds.length <= 4 ? idx : [...new Set([0, ...(v ? [pickMid(0), pickMid(mids.length >> 1)] : [by((x, y) => x < y), by((x, y) => x > y)]), ds.length - 1])].sort((a, b) => a - b);
  const seed = ds.reduce((t, d) => t + d.c * 2 + d.r, 0), of = (a, k) => a[(Math.floor(seed / k) + v) % a.length];
  const count = k => ds.filter(d => kindOf(scoreOf(d)) === k).length, [say, whys] = SAY[kindOf(sumOf(ds))];
  const intro = (p, name) => [`${LEAD[p]}, mình thấy lá ${name}.`, `Lá ${name} nằm ở chỗ ${POS[p][0].toLowerCase()}.`, `${LEAD[p]}, bài ra ${name}.`];
  const link = (a, b) => a * b > 0 ? ['Lá sau nói tiếp đúng ý đó luôn nè.', 'Thấy chưa, lá kế cũng y vậy.'] : a * b < 0 ? ['Nhưng khoan, lá sau kéo ngược lại nha.', 'Mà tới đây thì bài đổi giọng.'] : ['Rồi, qua lá tiếp.', 'Để mình coi tiếp nha.'];
  const story = keys.map((i, k) => `${k ? link(scoreOf(ds[keys[k - 1]]), scoreOf(ds[i]))[(v + k) % 2] + ' ' : ''}${intro(pos[i], `<b>${CARDS[ds[i].c].vi}${ds[i].r ? ' ngược' : ''}</b>`)[(v + k) % 3]} ${CARDS[ds[i].c].mean[ds[i].r].replace(/^Waite|([.] )Waite/g, '$1Bài').replace(/Waite/g, 'bài')}`).join(' ');
  return `<div class="tale"><b>Giải tổng</b>
    <p>${of(HELLO, 1)} Bạn đang hỏi “${esc(question())}” đúng không? ${of(BARNUM, 3)}</p>
    <p>${story}</p>
    <p>${ds.length > 1 ? `Cả trải bài có ${count('yes')} lá thuận, ${count('no')} lá nghịch${count('mid') ? `, ${count('mid')} lá lưng chừng` : ''}. ` : ''}Chốt lại, bài nói <b>${say}</b>. ${of(whys, 5)} ${of(BYE, 9)}</p></div>`;
}

/* Hỏi thêm: mỗi lần bấm hiện một lượt người bói hỏi, người hỏi đáp, người bói xoay theo */
function talkHTML(ds) {
  const t = state.talk; if (!t) return '';
  const line = (who, text) => `<div class="msg ${who}"><span class="muted small">${who === 'bot' ? 'Người bói' : 'Người hỏi'}</span><br>${text}</div>`;
  const out = t.list.slice(0, t.shown).map(x => {
    const d = ds[x.card], p = POS[SPREADS[ds.length][x.card]][0].toLowerCase();
    return line('bot', x.q) + line('user', x.ans) + line('bot', `${x.react} Vì vậy lá <b>${CARDS[d.c].vi}${d.r ? ' ngược' : ''}</b> mới ra ở chỗ ${p}.`);
  });
  if (t.shown === t.list.length) {
    const [say, whys] = SAY[kindOf(sumOf(ds))];
    out.push(line('bot', `Nghe bạn kể xong thì bài vẫn nói <b>${say}</b>. ${whys[state.tale % whys.length]} Muốn rõ hơn nữa thì phải xem riêng nha.`));
  }
  return `<div class="talk">${out.join('')}</div><p class="muted small">Máy đóng cả hai vai, câu trả lời là ngẫu nhiên. Người hỏi đáp kiểu nào thì người bói cũng nói là bài đã báo trước.</p>`;
}
function renderTalk(ds) {
  const t = state.talk, done = t && t.shown === t.list.length;
  $('talk').innerHTML = talkHTML(ds);
  $('ask-more').textContent = !t ? 'Người bói hỏi thêm' : done ? 'Hỏi lại từ đầu' : 'Hỏi thêm câu nữa';
  $('ask-more').onclick = () => {
    if (!state.talk || state.talk.shown === state.talk.list.length) state.talk = { list: newTalk(question(), ds.length), shown: 0 };
    state.talk.shown++; renderTalk(ds);
    $('ask-more').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
  };
}
const TALE_NOTE = '<p class="muted small">Lời kể này do trang tự ghép từ nghĩa các lá, không phải nguyên lời của Waite. Câu mở đầu, câu đoán tính cách và câu kết nói với ai cũng thấy đúng.</p>';

// Cùng một bộ bài, hai người giải: mỗi người nhấn các lá hợp ý mình và lái các lá trái ý. side = 1 kể theo hướng tốt, -1 theo hướng xấu
function spin(ds, side) {
  const nm = d => `<b>${CARDS[d.c].vi}${d.r ? ' ngược' : ''}</b>`, mean = d => CARDS[d.c].mean[d.r].replace(/^Waite|([.] )Waite/g, '$1Bài').replace(/Waite/g, 'bài');
  const s = d => scoreOf(d) * side, by = ds.slice().sort((a, b) => s(b) - s(a));
  const good = by.filter(d => s(d) > 0).slice(0, 2), mid = by.filter(d => s(d) === 0).slice(0, 1), bad = by.filter(d => s(d) < 0).slice(-1);
  const up = side > 0, out = [up ? 'Ôi bộ này sáng nha, mình mừng cho bạn.' : 'Bộ này mình thấy lo cho bạn nha.'];
  good.forEach((d, i) => out.push(`${i ? 'Thêm' : 'Nhìn'} lá ${nm(d)} ${i ? 'nữa' : 'là thấy liền'}. ${mean(d)}`));
  mid.forEach(d => out.push(`Lá ${nm(d)} thì hiểu hai chiều được, nhưng đi với bộ này mình đọc theo chiều ${up ? 'tốt' : 'xấu'}.`));
  bad.forEach(d => out.push(up ? `Còn lá ${nm(d)} nhìn ghê vậy thôi, nó chỉ nhắc bạn cẩn thận trên đường tới cái tốt.` : `Còn lá ${nm(d)} nhìn đẹp vậy chứ chỉ đẹp bề ngoài, dễ làm bạn chủ quan.`));
  out.push(up ? 'Chốt lại là <b>CÓ</b> nha, cứ tin vào mình.' : 'Chốt lại là <b>KHÔNG</b> nha, đừng cố quá.');
  return `<div class="pair"><div class="verdict"><span class="dot ${up ? 'yes' : 'no'}"></span>${up ? 'Người thứ nhất: Có' : 'Người thứ hai: Không'}</div><p>${out.join(' ')}</p></div>`;
}
const twoReaders = ds => `<div class="group-header">Cùng bộ này, hai người giải</div>${spin(ds, 1)}${spin(ds, -1)}<p class="muted small">Hai lời này do trang tự ghép từ đúng những lá bạn chọn. Khác nhau ở chỗ nhấn lá nào và lái lá nào, còn bài thì y hệt.</p>`;

function readingHTML(d, head) {
  const c = CARDS[d.c];
  return `${img(d, true)}<div>${head ? `<div class="muted">${head}</div>` : ''}<h3>${c.vi}${d.r ? ' (ngược)' : ''}</h3><div class="muted small">${label(d)} · ${NAME[kindOf(scoreOf(d))]} ${signed(scoreOf(d))}</div><p>${c.mean[d.r]}</p><p class="kw">Ý của Waite: ${c.kw[d.r]}.</p><details><summary>Nguyên văn tiếng Anh</summary><q lang="en">${esc(c.waite[d.r])}</q></details></div>`;
}

function renderReading() {
  const ds = drawn(), s = sumOf(ds);
  $('reading').hidden = false;
  $('reading').innerHTML = `<div class="group-header">Giải nghĩa</div><div class="quote">“${esc(question())}”</div>
    <div class="verdict">${verdictHTML(s)} <span class="muted small">tổng điểm ${signed(s)}</span></div>
    <p class="small">${overview(ds)}</p>
    ${state.custom ? `<label class="group-header" for="said">Người bói nói gì? <span class="hint">(ghi y hệt)</span></label><textarea id="said" rows="4" placeholder="Gõ lại nguyên văn lời người đang bói để so với các lời giải bên dưới"></textarea><p class="muted small">Chỉ hiện trên máy bạn, trang không gửi hay lưu lại.</p>` + twoReaders(ds) + '<div class="group-header">Cộng điểm theo sách</div>' : ''}<div id="tale">${tale(ds, state.tale)}</div><button type="button" id="retell">Giải kiểu khác</button>${TALE_NOTE}${state.custom ? '' : '<div id="talk"></div><button type="button" id="ask-more"></button>'}
    <button type="button" class="primary" id="to-proof">Xem câu hỏi này sụp đổ</button>
    ${ds.map((d, i) => { const p = POS[SPREADS[state.n][i]]; return `<article class="reading" id="r${i}">${readingHTML(d, `${i + 1}. ${p[0]}: ${p[1]}`)}</article>`; }).join('')}`;
  $('retell').onclick = () => { $('tale').innerHTML = tale(ds, ++state.tale); };
  if (state.custom) { $('said').value = state.said || ''; $('said').oninput = e => { state.said = e.target.value; }; } else renderTalk(ds);
  $('to-proof').onclick = () => { showTab('proof'); run(); };
}

$('table').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.i) return pick(+b.dataset.i);
  if (b.dataset.p) return toggleHand(+b.dataset.p);
  if (b.id === 'pick-clear') { hand = []; return paintHand('Đã bỏ hết, chọn lại từ đầu.'); }
  if (b.id === 'pick-go') return useHand();
  const r = $('r' + b.dataset.r); if (!r) return;
  document.querySelectorAll('.reading.lit').forEach(x => x.classList.remove('lit'));
  r.classList.add('lit');
  r.scrollIntoView({ block: narrow() ? 'start' : 'nearest', behavior: calm() ? 'auto' : 'smooth' });
};
$('shuffle').onclick = () => { shuffle(); if (narrow()) $('table').scrollIntoView({ block: 'start' }); riffle(); };
$('choose').onclick = choose;
$('auto').onclick = () => {
  if (state.done) return;
  if (state.choosing) shuffle();
  if (narrow()) $('table').scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
  const rest = state.deck.map((_, i) => i).filter(i => !state.picks.includes(i));
  while (state.picks.length < state.n) pick(rest.splice(randInt(rest.length), 1)[0]);
};

/* ---------- CHỨNG MINH: BỐC TẤT CẢ ---------- */
let runId = 0, dist, minis = [];
const wait = ms => new Promise(r => setTimeout(r, calm() ? 0 : ms));
const allFaces = () => (state.rev ? [0, 1] : [0]).flatMap(r => CARDS.map((_, c) => ({ c, r })));
const mine = () => state.done ? drawn() : null; // lần bốc ở tab đầu, để đánh dấu trong biển trường hợp

const isChart = () => state.n > 2 || !!state.chart; // 1, 2 lá có thể xem bằng lá bài/ô màu hoặc biểu đồ
function syncView() {
  $('view-toggle').hidden = state.n > 2;
  $('view-toggle').textContent = isChart() ? (state.n === 1 ? 'Xem lá bài' : 'Xem bảng ô màu') : 'Xem biểu đồ';
}
function hint() {
  const mark = mine() && mine().length === state.n;
  if (isChart()) return [, 'Một lá thì chưa ra hình chuông, vì đây chỉ là điểm của từng mặt bài. Chọn nhiều lá để cộng điểm lại sẽ thấy hình chuông.', 'Hai lá đã bắt đầu dồn vào giữa. Càng nhiều lá, hình chuông càng rõ.'][state.n] || 'Mỗi cột gom mọi cách bốc có cùng tổng điểm. Rê chuột hoặc chạm để xem số.' + (mark ? ' Cột đánh dấu xanh lá là lần bốc của bạn.' : '');
  return [, 'Bấm vào một lá để xem nó sẽ trả lời câu hỏi thế nào.', 'Mỗi ô là một cặp lá: hàng là lá đầu, cột là lá sau. Rê chuột hoặc chạm để xem.'][state.n] + (mark ? ' Ô viền xanh lá là lần bốc của bạn.' : '');
}
$('view-toggle').onclick = () => {
  state.chart = !state.chart;
  syncView(); buildPlot();
  if (!state.ran) return;
  if (isChart()) { const h = $('plot').querySelector('.hist'); h.offsetHeight; h.classList.add('show'); }
  else if (state.n === 1) { minis.forEach(showMini); layoutMinis(true); }
  else paintMatrix(runId);
  $('p-stats').textContent = hint();
};
function showMini(b) {
  const m = mine(), my = m && m.length === 1 ? m[0] : null;
  b.innerHTML = img(b.d, true); b.setAttribute('aria-label', label(b.d)); b.title = label(b.d);
  if (my && b.d.c === my.c && b.d.r === my.r) b.classList.add('mine');
}

function resetProof() {
  runId++; state.ran = false;
  $('view-toggle').disabled = false; syncView();
  dist = distribution(state.n, state.rev);
  $('p-total').textContent = big(dist.total); $('p-total').title = big(dist.total);
  $('p-yes').textContent = $('p-no').textContent = '?';
  $('proof-out').hidden = true;
  $('after').classList.remove('show');
  $('stage-q').innerHTML = question().split(/\s+/).map(w => `<span class="w">${[...w].map(c => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
  $('stage-q').style.opacity = 1;
  $('p-stats').textContent = state.n === 1 ? `Cả ${big(dist.total)} mặt bài có thể ra đang úp trên bàn.` : `${big(dist.total)} cách bốc ${state.n} lá có thứ tự, tất cả đang chờ.`;
  buildPlot();
}

function buildPlot() {
  const plot = $('plot'); plot.innerHTML = ''; minis = [];
  plot.classList.toggle('tall', state.n === 1 && !isChart());
  if (isChart()) buildHist(plot);
  else if (state.n === 1) buildMinis(plot);
  else buildMatrix(plot);
}

// 1 lá: từng mặt bài, xếp thành 3 khối
function buildMinis(plot) {
  minis = allFaces().map(d => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mini'; b.d = d; b.setAttribute('aria-label', 'Lá đang úp');
    b.innerHTML = '<img src="img/back.svg" alt="">';
    plot.append(b); return b;
  });
  for (const k of KINDS) plot.insertAdjacentHTML('beforeend', `<div class="glabel" data-k="${k}"><span class="dot ${k}"></span>${NAME[k]}: ${big(dist[k])}</div>`);
  layoutMinis(false);
}
function layoutMinis(sorted) {
  const plot = $('plot'), W = plot.clientWidth, H = plot.clientHeight - 26, g = 3, sep = 16, stack = narrow();
  if (!W || !minis.length) return;
  const groups = sorted ? KINDS.map(k => minis.filter(m => kindOf(scoreOf(m.d)) === k)) : [minis];
  const gap = sorted ? (stack ? 30 : sep) : 0;
  let w = 80, h, lanes;
  for (; w > 8; w -= .5) {
    h = w / .5833;
    const cols = Math.floor((W + g) / (w + g)), rows = Math.floor((H + g) / (h + g));
    if (!rows || !cols) continue;
    // màn rộng: khối đứng cạnh nhau; màn hẹp: khối chồng lên nhau
    lanes = groups.map(x => Math.ceil(x.length / (stack ? cols : rows)));
    const used = lanes.reduce((a, b) => a + b, 0) * ((stack ? h : w) + g) + gap * (groups.length - 1);
    if (used <= (stack ? H : W)) break;
  }
  const per = stack ? Math.floor((W + g) / (w + g)) : 0;
  let off = stack ? 0 : (W - lanes.reduce((a, b) => a + b, 0) * (w + g) - gap * (groups.length - 1)) / 2;
  groups.forEach((list, gi) => {
    const n = stack ? per : lanes[gi];
    list.forEach((m, i) => {
      m.style.width = w + 'px'; m.style.height = h + 'px';
      const x = (i % n) * (w + g) + (stack ? 0 : off), y = 26 + Math.floor(i / n) * (h + g) + (stack ? off : 0);
      m.style.transform = `translate(${x}px,${y}px)`;
    });
    if (sorted) {
      const l = plot.querySelector(`[data-k="${KINDS[gi]}"]`);
      l.style.left = (stack ? 0 : off) + 'px'; l.style.top = (stack ? off + 2 : 0) + 'px'; l.classList.add('show');
    }
    off += lanes[gi] * ((stack ? h : w) + g) + gap;
  });
}

// 2 lá: ma trận, mỗi ô là đúng một trường hợp (hàng = lá đầu, cột = lá sau), xếp theo điểm
function buildMatrix(plot) {
  const faces = allFaces().sort((a, b) => scoreOf(b) - scoreOf(a) || a.c - b.c), N = faces.length;
  const cv = document.createElement('canvas'); cv.width = cv.height = N;
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Ma trận mọi cặp lá bài, tô màu theo kết quả');
  plot.innerHTML = legendHTML();
  plot.append(cv); plot.m = { cv, faces, N };
  const ctx = cv.getContext('2d'); ctx.fillStyle = '#20263a'; ctx.fillRect(0, 0, N, N);
  sizeMatrix();
  cv.onpointermove = cv.onclick = e => {
    if (!state.ran) return;
    const b = cv.getBoundingClientRect(), x = Math.min(N - 1, Math.max(0, Math.floor((e.clientX - b.left) / b.width * N))), y = Math.min(N - 1, Math.max(0, Math.floor((e.clientY - b.top) / b.height * N)));
    const p = [faces[y], faces[x]];
    $('p-stats').textContent = p[0].c === p[1].c ? 'Ô trống: một lá không thể ra hai lần.' : `${label(p[0])}, rồi ${label(p[1])}: ${NAME[kindOf(sumOf(p))]} (${signed(sumOf(p))})`;
  };
}
function sizeMatrix() {
  const { cv } = $('plot').m, W = $('plot').clientWidth, H = $('plot').clientHeight - 34, s = Math.max(50, Math.min(W, H));
  Object.assign(cv.style, { width: s + 'px', height: s + 'px', left: (W - s) / 2 + 'px', top: '26px' });
}
async function paintMatrix(id) {
  const { cv, faces, N } = $('plot').m, ctx = cv.getContext('2d');
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      ctx.fillStyle = faces[x].c === faces[y].c ? '#0a0e1a' : COLOR[kindOf(scoreOf(faces[x]) + scoreOf(faces[y]))];
      ctx.fillRect(x, y, 1, 1);
    }
    if (y % 4 === 3) { await wait(16); if (id !== runId) return; }
  }
  const m = mine();
  if (m && m.length === 2) {
    const at = d => faces.findIndex(f => f.c === d.c && f.r === d.r);
    if (at(m[0]) < 0 || at(m[1]) < 0) return;
    ctx.strokeStyle = '#7dff8a'; ctx.lineWidth = 1; ctx.strokeRect(at(m[1]) - 2.5, at(m[0]) - 2.5, 6, 6);
  }
}

// 3 đến 9 lá: gom mọi trường hợp theo tổng điểm
const legendHTML = () => `<div class="legend">${KINDS.map(k => `<span><span class="dot ${k}"></span>${NAME[k]}</span>`).join('')}</div>`;
function buildHist(plot) {
  const rows = [...dist.by].reverse(), max = rows.reduce((m, r) => r[1] > m ? r[1] : m, 0n), m = mine(), my = m && m.length === state.n ? sumOf(m) : null;
  plot.innerHTML = legendHTML() + '<div class="hist">' + rows.map(([s, w]) => `<button type="button" class="bar ${s === my ? 'mine' : ''} ${s % 5 ? '' : 't'}" data-s="${s}" aria-label="Tổng ${signed(s)}: ${big(w)} trường hợp"><i style="height:calc((100% - 20px) * ${Number(w * 10000n / max) / 10000});background:${COLOR[kindOf(s)]}"></i><span>${signed(s)}</span></button>`).join('') + '</div>';
  plot.querySelector('.hist').onpointerover = plot.querySelector('.hist').onfocusin = plot.querySelector('.hist').onclick = e => {
    const b = e.target.closest('.bar'); if (!b || !state.ran) return;
    plot.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
    const s = +b.dataset.s, w = dist.by.get(s);
    $('p-stats').textContent = `Tổng điểm ${signed(s)} (${NAME[kindOf(s)]}): ${big(w)} trường hợp, ${pct(w, dist.total)}`;
  };
}

// Chữ của câu hỏi rơi xuống đáy khung
function collapse(instant) {
  const floor = $('stage').getBoundingClientRect().bottom - 8, box = $('stage').getBoundingClientRect();
  const chars = [...document.querySelectorAll('#stage-q .ch')];
  chars.forEach(c => c.getAnimations().forEach(a => a.cancel()));
  const rects = chars.map(c => c.getBoundingClientRect());
  return Promise.all(chars.map((c, i) => {
    const r = rects[i], tx = box.left + 20 + Math.random() * (box.width - 50), dy = floor - r.bottom - Math.random() * 14;
    const dx = tx - r.left, rot = Math.random() * 300 - 150, end = { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)`, color: '#9aa3b8' };
    return c.animate([{ transform: 'none', color: '#fff', easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${dx * .8}px,${dy}px) rotate(${rot * .8}deg)`, offset: .78, easing: 'ease-out' },
      { transform: `translate(${dx * .92}px,${dy - 16}px) rotate(${rot * .93}deg)`, offset: .88, easing: 'ease-in' }, end],
      { duration: instant || calm() ? 1 : 1000 + Math.random() * 500, delay: instant || calm() ? 0 : Math.random() * 450, fill: 'forwards' }).finished.catch(() => {});
  }));
}

async function run() {
  resetProof();
  const id = runId, stop = () => id !== runId;
  $('run').disabled = $('view-toggle').disabled = true;
  if (narrow()) $('stage').scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
  await wait(700); if (stop()) return;
  if (isChart()) $('plot').querySelector('.hist').classList.add('show');
  else if (state.n === 1) {
    for (let i = 0; i < minis.length; i++) {
      showMini(minis[i]);
      if (i % 6 === 5) { await wait(24); if (stop()) return; }
    }
    await wait(700); if (stop()) return;
    layoutMinis(true);
  } else await paintMatrix(id);
  await wait(1000); if (stop()) return;
  await collapse(); if (stop()) return;
  state.ran = true; $('run').disabled = $('view-toggle').disabled = false;
  $('p-yes').textContent = pct(dist.yes, dist.total); $('p-no').textContent = pct(dist.no, dist.total);
  $('after').textContent = 'Có. Không. Lưng chừng. Bài đã trả lời đủ cả ba.'; $('after').classList.add('show');
  $('p-stats').textContent = hint();
  renderProof();
}

function renderProof() {
  const t = dist, out = $('proof-out'), n = state.n;
  const m = mine(), my = m && m.length === n ? m : null;
  out.hidden = false;
  out.innerHTML = `<section class="group"><div class="group-header">Mọi câu trả lời cho câu hỏi này</div>
    <div class="quote">“${esc(question())}”</div>
    <div class="stack" aria-hidden="true">${KINDS.map(k => `<i style="flex:${Number(t[k] * 10000n / t.total)};background:${COLOR[k]}"></i>`).join('')}</div>
    <table class="nums"><tr><th>Kết quả</th><th>Số trường hợp</th><th>Tỷ lệ</th></tr>${KINDS.map(k => `<tr><td><span class="dot ${k}"></span> ${NAME[k]}</td><td>${big(t[k])}</td><td>${pct(t[k], t.total)}</td></tr>`).join('')}<tr><td>Tổng</td><td>${big(t.total)}</td><td>100%</td></tr></table>
    ${n > 2 ? `<details><summary>Bảng theo từng tổng điểm</summary><table class="nums"><tr><th>Tổng</th><th>Số trường hợp</th><th>Tỷ lệ</th></tr>${[...t.by].reverse().map(([s, w]) => `<tr><td>${signed(s)}</td><td>${big(w)}</td><td>${pct(w, t.total)}</td></tr>`).join('')}</table></details>` : ''}
    <p>${my ? `Lần bốc của bạn ra <b>${NAME[kindOf(sumOf(my))].toLowerCase()}</b>, nhưng đó chỉ là 1 trong ${big(t.total)} trường hợp có khả năng ngang nhau. ` : ''}Mỗi trường hợp đều đọc được thành một câu trả lời nghe hợp lý. Bộ bài không chọn giữa chúng, việc xào bài mới chọn.</p>
    <p>Đổi sang câu hỏi khác, các con số trên giữ nguyên, vì công thức đếm không có chỗ nào chứa câu hỏi.</p></section>
    <section class="group" id="one-card" hidden></section>
    <section class="group"><div class="group-header">Hai lời giải trái ngược</div><p>Máy bốc thử hai lần cho cùng câu hỏi của bạn. Cả hai đều có thể xảy ra.</p><div id="pairs"></div><button type="button" id="more-pair">Cặp khác</button></section>
    <section class="group"><div class="group-header">Hỏi lại đúng câu đó 1.000 lần</div>
      <p>Bài có biết câu trả lời thì phải trả lời nhất quán, và câu hỏi ngược lại phải cho kết quả khác hẳn.</p>
      <label class="small" for="q-alt">Câu hỏi khác để so</label><textarea id="q-alt" rows="1" maxlength="160">Điều ngược lại mới đúng, phải không?</textarea>
      <button type="button" id="ask">Hỏi mỗi câu 1.000 lần</button><div id="ask-out"></div></section>`;
  out.querySelectorAll('.group + .group').forEach(g => g.style.marginTop = '16px');
  const pairs = () => {
    const get = k => { for (;;) { const d = drawCards(n, state.rev); if (kindOf(sumOf(d)) === k) return d; } };
    $('pairs').innerHTML = ['yes', 'no'].map(k => {
      const ds = get(k);
      return `<div class="pair"${k === 'no' ? ' style="margin-top:6px"' : ''}><div class="verdict">${verdictHTML(sumOf(ds))}</div><div class="cards">${ds.map(d => img(d, true)).join('')}</div><p class="small">${overview(ds)}</p>${tale(ds)}</div>`;
    }).join('') + TALE_NOTE;
  };
  pairs(); $('more-pair').onclick = pairs;
  $('ask').onclick = () => {
    const N = 1000;
    $('ask-out').innerHTML = [question(), $('q-alt').value.trim() || 'Câu hỏi bất kỳ'].map(q => {
      const r = Array.from({ length: N }, () => kindOf(sumOf(drawCards(n, state.rev)))), yes = r.filter(k => k === 'yes').length;
      const no = r.filter(k => k === 'no').length, one = x => (x / N * 100).toLocaleString('vi-VN', { minimumFractionDigits: 1 }) + '%';
      return `<div style="margin-top:8px"><div class="quote small">“${esc(q)}”</div><div class="strip" role="img" aria-label="100 câu trả lời đầu tiên">${r.slice(0, 100).map(k => `<i style="background:${COLOR[k]}"></i>`).join('')}</div><div class="small">Thuận ${one(yes)}, nghịch ${one(no)}</div></div>`;
    }).join('') + `<p class="small" style="margin-top:8px">Lý thuyết cho mọi câu hỏi: thuận ${pct(t.yes, t.total)}, nghịch ${pct(t.no, t.total)}. Hai câu chỉ lệch nhau vài phần trăm do may rủi, và cùng một câu mà lần này thuận, lần sau nghịch. (Mỗi dải là 100 lần đầu.)</p>`;
  };
}

$('plot').onclick = e => {
  const b = e.target.closest('.mini'); if (!b || !state.ran) return;
  minis.forEach(m => m.classList.toggle('sel', m === b));
  $('p-stats').textContent = `Nếu ra ${label(b.d)}: ${NAME[kindOf(scoreOf(b.d))]}. ${CARDS[b.d.c].mean[b.d.r]}`;
  const o = $('one-card'); o.hidden = false;
  o.innerHTML = `<div class="group-header">Nếu ra lá này</div><article class="reading" style="border:0;padding:0">${readingHTML(b.d)}</article>`;
};
$('run').onclick = run;

/* ---------- DÙNG CHUNG ---------- */
function syncControls() {
  document.querySelectorAll('[data-counts] button').forEach(b => { const on = +b.textContent === state.n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  document.querySelectorAll('[data-rev]').forEach(c => c.checked = state.rev);
}
function change(fn) { fn(); syncControls(); shuffle(); $('run').disabled = false; resetProof(); }
document.querySelectorAll('[data-counts]').forEach(box => {
  box.innerHTML = Array.from({ length: 9 }, (_, i) => `<button type="button" aria-label="${i + 1} lá">${i + 1}</button>`).join('');
  box.onclick = e => { const b = e.target.closest('button'); if (b && +b.textContent !== state.n) change(() => state.n = +b.textContent); };
});
document.querySelectorAll('[data-rev]').forEach(c => c.onchange = () => change(() => state.rev = c.checked));
$('samples').innerHTML = SAMPLES.map(s => `<button type="button">${s}</button>`).join('');
$('samples').onclick = e => { if (e.target.tagName === 'BUTTON') { $('question').value = e.target.textContent; asked($('question')); } };
function asked(from) {
  for (const id of ['question', 'question2']) if ($(id) !== from) $(id).value = from.value;
  renderHead();
  state.talk = null;
  if (state.done) renderReading();
  $('run').disabled = false; resetProof();
}
$('question').oninput = $('question2').oninput = e => asked(e.target);

function showTab(t) {
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  $('view-draw').hidden = t !== 'draw'; $('view-proof').hidden = t !== 'proof';
  history.replaceState(null, '', t === 'proof' ? '#chung-minh' : location.pathname + location.search);
  if (t === 'proof' && !state.ran) { $('run').disabled = false; resetProof(); }
}
document.querySelectorAll('.tab').forEach(b => b.onclick = () => showTab(b.dataset.tab));

let rz, lastW = innerWidth;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
  if (narrow() && innerWidth === lastW) return; // thanh địa chỉ điện thoại co giãn
  lastW = innerWidth;
  if (state.done) renderSpread(true); else if (!state.choosing) renderFan();
  if ($('view-proof').hidden) return;
  if (isChart()) ; else if (state.n === 1) layoutMinis(state.ran); else sizeMatrix();
  if (state.ran) collapse(true);
}, 150); });

syncControls(); shuffle(); resetProof();
if (location.hash !== '#chung-minh') riffle();
if (location.hash === '#chung-minh') showTab('proof');
