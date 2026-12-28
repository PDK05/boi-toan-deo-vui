// Lời giải tổng, giọng "anh" (kiểu Nam). Nội dung từng đoạn là nghĩa lá theo chủ đề (means.js); ở đây chỉ có câu dẫn.
// Câu do trang tự viết. {a} là cách xưng của người bói.
const TELL = {
  tip: {
    love: ['Có gì hai bên nên ngồi xuống nói với nhau, đừng đoán', 'Em đừng chạy theo tình cảm quá, lo cho mình trước', 'Em cứ để tự nhiên, càng ép càng xa', 'Em nói thật lòng một lần đi, rồi tính tiếp', 'Em để ý việc người ta làm, đừng nghe mỗi lời nói'],
    work: ['Em tính cho kỹ rồi hãy quyết, đừng quyết lúc đang bực', 'Em cứ nâng tay nghề lên, còn lại để nó tự tới', 'Em bớt ôm việc của người khác lại', 'Có gì em nói thẳng với cấp trên, đừng để dồn', 'Em chuẩn bị sẵn một đường lui cho chắc'],
    study: ['Em coi lại mấy phần mình hay né á', 'Em ngủ cho đủ, đừng thức dồn mấy ngày cuối', 'Em làm thử đề cũ coi hụt chỗ nào', 'Em học ít mà đều, đừng học dồn', 'Chỗ nào không hiểu thì hỏi liền, đừng để đó'],
    money: ['Em giữ tiền cho chặt, ai rủ gì cũng từ từ', 'Em ghi lại coi tiền đi đâu, vậy là đỡ liền', 'Chuyện tiền thì giấy trắng mực đen cho rõ', 'Em để riêng một khoản, đừng đụng tới', 'Khoan vay mượn thêm, gỡ từng khoản đã'],
    life: ['Em cứ lo cho mình trước, chuyện khác tính sau', 'Có gì em nói ra với người mình tin, đừng ôm một mình', 'Em làm từng việc một thôi', 'Em nghỉ một bữa đi, rồi hãy nghĩ tiếp', 'Chuyện nào chưa gấp thì để đó đã'],
  },
  hello: ['Rồi, để {a} xem nha.', 'Ok em, {a} lật bài rồi nha.', 'Đây, tới em nha.', 'Rồi rồi, {a} thấy câu của em rồi.', 'Bộ này được nha, để {a} nói cho nghe.', 'Em đợi {a} chút, rồi, xong rồi nè.', 'Ừ, {a} coi cho em đây.', 'Tới lượt em nha.'],
  ask: ['Em hỏi “{q}” đúng không.', 'Câu của em là “{q}” ha.', '“{q}”, ok.', 'Em muốn biết “{q}” phải không.'],
  past: ['Về chuyện của em á, {a} thấy lúc đầu', 'Hồi trước á, {a} thấy', '{a} nói đoạn trước nha, lúc đó', 'Ban đầu thì'],
  now: ['dạo này', 'bây giờ thì', 'hiện tại', 'thời gian này'],
  next: ['sắp tới', 'thời gian tới', 'khúc sau thì', 'qua đoạn này thì'],
  self: [
    'Tính em á, {a} thấy hay nghĩ nhiều, mà nhiều khi em linh cảm đúng đó.', 'Em là kiểu ngoài mặt thì bình thường chứ trong bụng để ý hết.', 'Em hay nhường người ta, mà nhường xong thì về buồn một mình.',
    'Em cứng đầu nha, nhưng mà thương ai thì thương thiệt.', 'Em tin người, mà ai làm em buồn rồi thì em nhớ lâu lắm.', 'Em hay nói không sao, chứ {a} thấy là có sao đó.',
    'Em ít nói về mình lắm, phải thân mới kể.', 'Em sống tình cảm, mà hay bị người ta tưởng lạnh.', 'Em ghét bị hối, mà cũng ghét phải chờ.', 'Em muốn rõ ràng, lấp lửng là em mệt liền.',
  ],
  why: ['Tại vì có một chuyện người ta chưa nói hết với em.', 'Tại vì giai đoạn này năng lượng của em đang xáo trộn.', 'Tại vì em đang ôm nhiều thứ một lúc quá.', 'Tại vì có người ngoài tác động vô, {a} không tiện nói rõ.', 'Tại vì chuyện cũ em chưa buông hẳn.', 'Tại vì em với chuyện này đang lệch nhịp.', 'Tại vì em kỳ vọng hơi nhiều.', 'Tại vì cái gì tới thì phải đúng lúc của nó.'],
  bye: ['Rồi, bạn tiếp theo nha.', 'Ai hữu duyên thì để lại câu hỏi, {a} xem sau nha.', 'Thấy đúng thì nói {a} một tiếng nha.', 'Còn gì em hỏi thêm, không thì {a} qua bạn khác nha.', 'Ai cần gấp thì nhắn riêng {a} nha.', 'Mấy bạn khác đợi chút, {a} xem lần lượt nha.', 'Vậy ha, chúc em may mắn.', 'Rồi đó, em nghe rồi tự ngẫm nha.', 'Vậy thôi, bài nói tới đó.', '', '', ''],
};
// Lấy câu theo lượt: dùng hết cả danh sách rồi mới lặp lại, và không lấy trùng câu vừa dùng
const bags = new Map();
function fresh(key, list) {
  let b = bags.get(key);
  if (!b || !b.left.length) { const left = mixed([...list.keys()]); if (b && left.length > 1 && left[0] === b.last) left.push(left.shift()); b = { left, last: -1 }; bags.set(key, b); }
  b.last = b.left.shift();
  return list[b.last];
}
// Ghi nhớ lời đã kể để vẽ lại trang không bị đổi câu
const told = new Map();
const once = (key, make) => { if (!told.has(key)) told.set(key, make()); return told.get(key); };
const cap = t => t[0] === '{' ? t : t[0].toUpperCase() + t.slice(1);

// Câu chốt theo kiểu câu hỏi: có/không, đã...chưa, khi nào, vì sao, ai, ở đâu, bao nhiêu, nên làm gì, chọn A hay B, hoặc hỏi chung tình hình
const low = t => /^(em|người|mọi|kỳ|năm|tháng|tuần|hôm|chuyện|sắp|bao|tình|công|dạo|việc|tụi|chúng|hai|anh|chị|có|liệu|sự|tiền)(?![\p{L}])/iu.test(t) ? t[0].toLowerCase() + t.slice(1) : t; // giữ hoa tên riêng
const has = (s, words) => new RegExp(`(?<!\\p{L})(${words})(?!\\p{L})`, 'iu').test(s);
const plain = q => q.normalize('NFC').trim().replace(/[?!.\s]+$/, '').replace(/\s+(nhỉ|ạ|vậy|ta|nha|nhé|hả|bạn ơi|anh ơi|chị ơi)$/iu, '');
function kindOfQuestion(q) {
  const s = plain(q);
  if (has(s, 'tại sao|vì sao|do đâu') || /^sao(?!\p{L})/iu.test(s)) return 'why';
  if (/(?<!\p{L})chưa$/iu.test(s)) return 'yet';
  if (/(?<!\p{L})(không|ko|hông|hem|k)$/iu.test(s)) return 'yesno';
  if (has(s, 'khi nào|bao giờ|bao lâu|chừng nào|lúc nào|tháng mấy|năm nào')) return 'when';
  if (has(s, 'làm gì|làm sao|làm thế nào|làm như nào|chọn gì|học gì')) return 'do';
  if (has(s, 'bao nhiêu|mấy')) return 'many';
  if (has(s, 'ở đâu|chỗ nào|nơi nào|đi đâu')) return 'where';
  if (/(nên|chọn|hợp).+\shay\s/iu.test(s)) return 'choose';
  if (has(s, 'thế nào|ra sao|như nào|sao rồi|là sao')) return 'how';
  if (has(s, 'ai|người nào')) return 'who';
  return 'how';
}
const isYesNo = q => ['yesno', 'yet'].includes(kindOfQuestion(q));
const ENDS = {
  when: { yes: ['Còn hỏi khi nào thì {a} thấy <b>gần thôi</b>, chừng một tới ba tháng nữa nha.', 'Về thời gian thì {a} thấy <b>sắp rồi</b>, có khi trong mùa này luôn.'], mid: ['Còn hỏi khi nào thì bài <b>chưa chỉ rõ ngày</b>, chắc tầm nửa năm đổ lại nha.', 'Về thời gian thì <b>còn tùy em</b>, em động thì nó tới nhanh.'], no: ['Còn hỏi khi nào thì {a} thấy <b>chưa phải lúc này</b>, qua đoạn này rồi mới tới nha.', 'Về thời gian thì <b>hơi lâu một chút</b>, em đừng nóng ruột nha.'] },
  why: { yes: ['Còn vì sao thì {a} thấy là do <b>hai bên hiểu lầm nhỏ thôi</b>, gỡ được nha.', 'Lý do thì <b>không nặng như em nghĩ</b>, nói ra là nhẹ liền.'], mid: ['Còn vì sao thì {a} thấy <b>mỗi bên một chút</b>, không ai sai hẳn.', 'Lý do thì <b>chính người trong cuộc cũng chưa rõ</b> đâu em.'], no: ['Còn vì sao thì {a} thấy có <b>một chuyện cũ chưa nói ra</b> nha.', 'Lý do là <b>dồn nén lâu ngày</b>, chứ không phải mới đây.'] },
  who: { yes: ['Còn là ai thì {a} thấy <b>một người em có gặp rồi</b>, tính ấm áp nha.', 'Người này <b>ở gần em thôi</b>, hay để ý em mà em không biết.'], mid: ['Còn là ai thì bài <b>chưa hiện rõ mặt</b>, chỉ thấy người ít nói thôi.', 'Người này <b>lúc xa lúc gần</b>, {a} chưa dám nói chắc.'], no: ['Còn là ai thì {a} thấy <b>người này chưa xuất hiện</b> nha.', 'Người này <b>đang giữ khoảng cách</b>, em khoan đoán nha.'] },
  where: { yes: ['Còn ở đâu thì {a} thấy <b>chỗ quen của em thôi</b>, không xa đâu.', 'Hướng thì <b>gần nước, gần chỗ đông người</b> nha.'], mid: ['Còn ở đâu thì bài <b>chưa chỉ rõ</b>, chỉ thấy có sự di chuyển.', 'Chỗ đó <b>em từng đi ngang rồi</b> mà không để ý.'], no: ['Còn ở đâu thì {a} thấy <b>không phải chỗ em đang nghĩ</b> nha.', 'Chỗ đó <b>hơi xa em lúc này</b>.'] },
  many: { yes: ['Con số thì {a} thấy <b>nhiều hơn em mong một chút</b> nha.', 'Số lượng thì <b>dư dả</b>, em yên tâm.'], mid: ['Con số thì {a} thấy <b>tầm tầm thôi</b>, không nhiều không ít.', 'Bài không đếm ra số cụ thể, chỉ thấy <b>vừa đủ</b>.'], no: ['Con số thì {a} thấy <b>ít hơn em mong</b> nha, mà chưa chắc đâu.', 'Số thì <b>khiêm tốn thôi</b>, từ từ lên sau.'] },
  do: { yes: ['Vậy nên em <b>cứ làm theo ý mình</b> đi, đang thuận đó.', 'Em <b>chủ động trước</b> nha, đừng chờ.'], mid: ['Vậy nên em <b>khoan quyết</b>, coi thêm một thời gian nha.', 'Em <b>hỏi thêm người mình tin</b> rồi hãy tính.'], no: ['Vậy nên em <b>chậm lại một nhịp</b>, giữ sức cho mình trước nha.', 'Em <b>đừng ép</b>, bỏ bớt một việc xuống là thấy đường ra.'] },
  how: { yes: ['Tóm lại chiều hướng là <b>tốt dần lên</b> nha.', 'Nhìn chung là <b>sáng</b>, em cứ yên tâm mà đi.'], mid: ['Tóm lại là <b>lưng chừng</b>, còn tùy em bước bước nào trước nha.', 'Nhìn chung <b>chưa ngã ngũ</b>, còn thay đổi nhiều.'], no: ['Tóm lại là <b>hơi chậm và hơi mệt</b> một đoạn, rồi mới nhẹ nha.', 'Nhìn chung lúc này <b>chưa thuận</b>, từ từ tính nha.'] },
};
function endLine(q, kind) {
  const t = kindOfQuestion(q), s = plain(q).replace(/(?<!\p{L})(tôi|tui|tớ|mình|tao)(?!\p{L})/giu, (m, w, at) => at ? 'em' : 'Em'), one = list => fresh(`end-${t}-${kind}`, list);
  if (t === 'yesno') {
    const m = s.match(/^(.+?)\s+có\s+(.+?)\s+(?:không|ko|hông|hem|k)$/iu), ask = low(esc(s.replace(/(?<!\p{L})(ko|hông|hem|k)$/iu, 'không')));
    if (kind === 'yes') {
      const yes = m && (/^nên /i.test(m[2]) ? `${esc(m[1])} <b>NÊN</b> ${esc(m[2].slice(4))}` : `${esc(m[1])} <b>CÓ</b> ${esc(m[2])}`);
      return one(yes ? [`Tóm lại nha: ${yes}.`, `{a} chốt luôn: ${yes}, mà phải từ từ nha.`, `Vậy là ${low(yes)} nha em.`, `Theo bài thì ${low(yes)}.`] : [`Còn ${ask} thì bài nghiêng về <b>CÓ</b> nha.`, `Hỏi ${ask} thì {a} thấy là <b>CÓ</b>, mà phải từ từ.`, `Vậy ${ask}? <b>CÓ</b> nha em.`]);
    }
    if (kind === 'no') return one([`Còn ${ask} thì bài nghiêng về <b>KHÔNG</b> nha, mà bài nói vậy thôi chứ chưa chắc đâu.`, `Hỏi ${ask} thì {a} thấy hiện giờ là <b>CHƯA</b>, còn thay đổi được mà.`, `Vậy ${ask}? Lúc này thì <b>CHƯA</b> nha em.`, `Theo bài thì <b>CHƯA</b> đâu em, đừng vội.`, `{a} nói thật là bài nghiêng về <b>KHÔNG</b>, em đừng để bụng quá.`]);
    return one([`Còn ${ask} thì {a} thấy <b>CHƯA RÕ</b> nha.`, `Hỏi ${ask} thì bài <b>CHƯA RÕ</b>, bữa sau hỏi lại {a} xem cho.`, `Vậy ${ask}? <b>CHƯA RÕ</b> nha, nửa này nửa kia.`, `Bài chưa nghiêng hẳn bên nào, nên <b>CHƯA RÕ</b> nha.`]);
  }
  if (t === 'yet') return { yes: `Còn ${low(esc(s))} thì {a} thấy là <b>RỒI</b> đó.`, no: `Còn ${low(esc(s))} thì {a} thấy là <b>CHƯA</b>, mà còn thời gian mà.`, mid: `Còn ${low(esc(s))} thì bài <b>CHƯA RÕ</b> nha.` }[kind];
  if (t === 'choose') {
    const m = s.match(/(?:nên chọn|nên|chọn|hợp với|hợp)\s+(.+?)\s+hay\s+(?:là\s+)?(.+)$/iu);
    if (m) return { yes: `Giữa hai cái thì {a} nghiêng về <b>${esc(m[1])}</b> nha.`, no: `Giữa hai cái thì {a} nghiêng về <b>${esc(m[2])}</b> nha.`, mid: `Giữa <b>${esc(m[1])}</b> với <b>${esc(m[2])}</b> thì ngang nhau, em nghe theo lòng mình nha.` }[kind];
  }
  return one((ENDS[t] || ENDS.how)[kind]);
}
const personaOf = (ds, v) => ['anh', 'chị'][(ds.reduce((t, d) => t + d.c * 2 + d.r, 0) + v) % 2];
const asPersona = (t, a) => t.replace(/(^|[.!?] )\{a\}/g, (m, x) => x + a[0].toUpperCase() + a.slice(1)).replace(/\{a\}/g, a);
// Ba lá để kể: lá đầu, một lá giữa cùng chiều với cả đoạn giữa (mỗi lần kể đổi lá khác), và lá cuối
function pickThree(ds, v) {
  const n = ds.length, mid = n > 2 ? ds.slice(1, -1) : [], k = kindOf(sumOf(mid)), same = mid.filter(d => kindOf(scoreOf(d)) === k), pool = same.length ? same : mid;
  return { past: n > 1 ? ds[0] : null, now: n === 1 ? ds[0] : pool.length ? pool[(v >> 1) % pool.length] : null, next: n > 1 ? ds[n - 1] : null };
}
const flips = (a, b) => scoreOf(a) * scoreOf(b) < 0;
// v: lần đổi cách kể
function tellStory(ds, q, v) {
  if (personaOf(ds, v) === 'chị') return tellNorth(ds, q, v);
  const topic = topicOf(q), T = k => fresh('t-' + k, TELL[k]), { past, now, next } = pickThree(ds, v), m = d => meanOf(d, topic), p = [];
  if (past) p.push(`${T('past')} ${m(past)}.`);
  if (now) p.push(past ? `${flips(past, now) ? 'Nhưng mà' : 'Rồi'} ${T('now')} ${m(now)}.` : `{a} thấy ${T('now')} ${m(now)}.`);
  p.push(T(randInt(2) ? 'self' : 'why'));
  if (next) p.push(`${flips(now || past, next) ? 'Nhưng mà' : 'Rồi'} ${T('next')} ${m(next)} nha.`);
  const text = [`${T('hello')} ${T('ask').replace('{q}', () => esc(q))}`, p.map(cap).join(' '), `${fresh('tip-' + topic, TELL.tip[topic])} nha. ${endLine(q, kindOf(sumOf(ds)))} ${T('bye')}`];
  return text.map(t => `<p>${asPersona(t.replace(/^\{a\}/, '{a}'), 'anh')}</p>`).join('');
}
