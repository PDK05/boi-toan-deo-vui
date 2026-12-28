// Lời giải tổng theo mạch nói của người bói online: nhắc lại câu hỏi, chuyện lúc đầu, "nhưng mà" bây giờ, đoán tính, "tại vì", sắp tới, lời khuyên, rồi qua người khác.
// Câu do trang tự viết. {a} là cách xưng của người bói (anh / chị). yes, mid, no theo điểm của lá đầu, các lá giữa, lá cuối.
const TELL = {
  love: {
    past: { yes: ['hồi đầu á, hai bên có cảm tình thiệt, nói chuyện là thấy hợp liền', 'thời gian đầu người ta để ý em nhiều hơn em nghĩ đó'], mid: ['lúc đầu hai bên cũng bình thường thôi, chưa ai dám nói gì', 'ban đầu là kiểu có cảm giác mà không ai chịu nói ra trước'], no: ['ngay từ đầu chuyện này đã có khoảng cách rồi', 'hồi đầu em là người cố nhiều hơn, bên kia thì hời hợt'] },
    now: { yes: ['bây giờ thì người ta vẫn còn nghĩ tới em, không phải không có gì đâu', 'hiện tại năng lượng hai bên đang kéo lại gần nhau'], mid: ['dạo này thì cứ lửng lơ, lúc gần lúc xa', 'hiện tại là kiểu nói cũng được mà không nói cũng xong'], no: ['thời gian này nguội đi nhiều, nói chuyện dễ cấn nhau', 'dạo này người ta có chuyện giữ trong lòng, không kể cho em'] },
    next: { yes: ['sắp tới sẽ có một lần nói chuyện rõ ràng, nghiêng về tốt', 'thời gian tới có tín hiệu từ bên kia, em để ý điện thoại'], mid: ['sắp tới chưa có gì rõ, còn phải chờ', 'thời gian tới vẫn vậy thôi, chưa ai chịu bước trước'], no: ['sắp tới dễ giận nhau vì chuyện nhỏ, nhịn nhau một chút là qua', 'thời gian tới hai bên cần khoảng lặng, đừng ép quá'] },
    tip: ['Có gì hai bên nên ngồi xuống nói với nhau, đừng đoán', 'Em đừng chạy theo tình cảm quá, lo cho mình trước'],
  },
  work: {
    past: { yes: ['hồi mới vô em làm hăng lắm, cũng được người ta nhìn nhận', 'thời gian đầu công việc đi khá thuận'], mid: ['lúc đầu em chọn chỗ này cũng chưa chắc lắm', 'ban đầu là kiểu cứ làm thử coi sao'], no: ['hồi đầu chỗ này chưa hợp với em lắm', 'hồi đầu em đã chịu thiệt mà không nói'] },
    now: { yes: ['bây giờ em vẫn có chỗ đứng, có người âm thầm ủng hộ', 'hiện tại năng lực của em đang lên'], mid: ['dạo này em đứng giữa hai đường, chưa muốn bước', 'hiện tại công việc cứ đều đều, không lên không xuống'], no: ['thời gian này em mệt, làm nhiều mà không ai thấy', 'dạo này có người nói này nói kia sau lưng em'] },
    next: { yes: ['sắp tới có cơ hội mở ra, có thể là một lời mời', 'thời gian tới có tin tốt về công việc'], mid: ['sắp tới chưa có biến động lớn, còn phải chờ', 'thời gian tới vẫn phải quan sát thêm'], no: ['sắp tới dễ có va chạm, em nói năng nhẹ nhàng là êm', 'thời gian tới việc hơi dồn, em chia ra làm từ từ'] },
    tip: ['Em tính cho kỹ rồi hãy quyết, đừng quyết lúc đang bực', 'Em cứ nâng tay nghề lên, còn lại để nó tự tới'],
  },
  study: {
    past: { yes: ['hồi đầu em có nền tốt, học vô nhanh', 'thời gian đầu em quyết tâm lắm'], mid: ['lúc đầu em học kiểu bữa đực bữa cái', 'ban đầu em cũng chưa biết mình muốn gì'], no: ['ngay từ đầu em đã hụt một đoạn kiến thức rồi', 'hồi đầu em bị xao nhãng nhiều'] },
    now: { yes: ['bây giờ em đang vô guồng, đầu óc sáng', 'hiện tại em nắm được nhiều hơn em tưởng'], mid: ['dạo này lúc vô lúc không, chưa ổn định', 'hiện tại em học mà bụng cứ nghĩ chuyện khác'], no: ['thời gian này em mệt, ngồi vô bàn là nản', 'dạo này em lo nhiều hơn học'] },
    next: { yes: ['sắp tới kết quả nghiêng về tốt', 'thời gian tới có tin vui chuyện học'], mid: ['sắp tới kết quả sát nút, chưa nói chắc được', 'thời gian tới hên xui còn tùy đề'], no: ['sắp tới có môn hơi khó nhằn, em ôn thêm môn đó', 'thời gian tới kết quả có thể chưa như ý, còn thời gian thì còn kéo lên được'] },
    tip: ['Em coi lại mấy phần mình hay né á', 'Em ngủ cho đủ, đừng thức dồn mấy ngày cuối'],
  },
  money: {
    past: { yes: ['hồi trước em có lộc, tiền vô cũng được', 'thời gian trước em làm ra tiền khá đều'], mid: ['trước giờ tiền của em vô rồi ra, đủ xài thôi', 'hồi trước em không để ý chuyện tiền lắm'], no: ['trước đây em từng mất một khoản, giờ còn tiếc', 'hồi trước em tin người nên bị hụt tiền'] },
    now: { yes: ['bây giờ dòng tiền đang mở ra lại', 'hiện tại em đang có một mối tốt mà chưa thấy hết'], mid: ['dạo này tiền cứ đứng im, không lên không xuống', 'hiện tại vô nhiêu ra nhiêu'], no: ['thời gian này tiền bị rò, toàn khoản lặt vặt', 'dạo này em gánh cho người khác hơi nhiều'] },
    next: { yes: ['sắp tới có khoản vô, không lớn thì cũng vui', 'thời gian tới có người giúp em chuyện tiền'], mid: ['sắp tới chưa có đột biến gì đâu', 'thời gian tới vẫn phải đi từng bước'], no: ['sắp tới có khoản phải chi, em để dành sẵn một ít', 'thời gian tới em khoan cho mượn, giữ phần mình trước'] },
    tip: ['Em giữ tiền cho chặt, ai rủ gì cũng từ từ', 'Em ghi lại coi tiền đi đâu, vậy là đỡ liền'],
  },
  life: {
    past: { yes: ['thời gian trước em có một đoạn khá êm, có người đỡ', 'hồi đầu mọi chuyện đi đúng ý em'], mid: ['trước đó em cũng lưng chừng, chưa biết chọn gì', 'hồi đầu chuyện này cũng chưa rõ ràng'], no: ['trước đây em có một đoạn hơi vất vả', 'hồi đầu em phải tự lo một mình nhiều'] },
    now: { yes: ['bây giờ em đang khá lên, chỉ là em chưa nhận ra thôi', 'hiện tại có người đang âm thầm giúp em'], mid: ['dạo này em cứ đứng yên, chưa muốn quyết', 'hiện tại mọi thứ cứ lưng lửng'], no: ['thời gian này em mệt mà không nói với ai', 'dạo này chuyện này nối chuyện kia, em chưa kịp thở'] },
    next: { yes: ['sắp tới nhẹ dần, có tin vui', 'thời gian tới có một cánh cửa mở ra'], mid: ['sắp tới còn phải chờ thêm, chưa rõ đâu', 'thời gian tới là lúc em phải tự chọn'], no: ['sắp tới còn hơi mệt, mà qua đoạn này là nhẹ', 'thời gian tới có vài chuyện lặt vặt, em đừng để bụng'] },
    tip: ['Em cứ lo cho mình trước, chuyện khác tính sau', 'Có gì em nói ra với người mình tin, đừng ôm một mình'],
  },
  hello: ['Rồi, để {a} xem nha.', 'Ok em, {a} lật bài rồi nha.', 'Đây, tới em nha.', 'Rồi rồi, {a} thấy câu của em rồi.', 'Bộ này được nha, để {a} nói cho nghe.'],
  self: [
    'Tính em á, {a} thấy hay nhạy cảm, hay nghĩ nhiều, mà nhiều khi em linh cảm đúng đó.',
    'Em là kiểu ngoài mặt thì bình thường chứ trong bụng để ý hết.',
    'Em hay nhường người ta, mà nhường xong thì về buồn một mình.',
    'Em cứng đầu nha, nhưng mà thương ai thì thương thiệt.',
    'Em tin người, mà ai làm em buồn rồi thì em nhớ lâu lắm.',
    'Em hay nói không sao, chứ {a} thấy là có sao đó.',
  ],
  why: ['Tại vì có một chuyện người ta chưa nói hết với em.', 'Tại vì giai đoạn này năng lượng của em đang xáo trộn.', 'Tại vì em đang ôm nhiều thứ một lúc quá.', 'Tại vì có người ngoài tác động vô, {a} không tiện nói rõ.', 'Tại vì chuyện cũ em chưa buông hẳn.'],
  end: { yes: ['Nên hỏi có hay không thì {a} nghiêng về <b>CÓ</b> nha.', 'Tóm lại là <b>CÓ</b>, mà phải từ từ nha.'], no: ['Nên hỏi có hay không thì bài nghiêng về <b>KHÔNG</b> nha, mà chưa chắc đâu.', 'Tóm lại hiện giờ là <b>CHƯA</b> nha, còn thay đổi được mà.'], mid: ['Nên hỏi có hay không thì {a} thấy <b>CHƯA RÕ</b> nha.', 'Tóm lại là <b>CHƯA RÕ</b>, bữa sau hỏi lại {a} xem cho.'] },
  bye: ['Rồi, bạn tiếp theo nha.', 'Ai hữu duyên thì để lại câu hỏi, {a} xem sau nha.', 'Thấy đúng thì nói {a} một tiếng nha.', 'Còn gì em hỏi thêm, không thì {a} qua bạn khác nha.', 'Ai cần gấp thì nhắn riêng {a} nha.', 'Mấy bạn khác đợi chút, {a} xem lần lượt nha.', 'Vậy ha, chúc em may mắn.'],
};
// Câu chốt trả lời thẳng vào câu hỏi: "Kỳ thi này tôi có đỗ không?" thành "Kỳ thi này em KHÔNG đỗ".
const low = t => /^(em|người|mọi|kỳ|năm|tháng|tuần|hôm|chuyện|sắp|bao|tình|công|dạo|việc|tụi|chúng|hai)(?![\p{L}])/iu.test(t) ? t[0].toLowerCase() + t.slice(1) : t; // giữ hoa tên riêng
const WH = /(?<!\p{L})(khi nào|bao giờ|bao lâu|bao nhiêu|mấy|ai|gì|sao|thế nào|ra sao|đâu|nào)(?!\p{L})/iu;
function endLine(q, kind, i) {
  const s = q.normalize('NFC').trim().replace(/[?!.\s]+$/, '').replace(/(?<!\p{L})(tôi|tui|tớ|mình|tao)(?!\p{L})/giu, (m, w, at) => at ? 'em' : 'Em');
  const m = s.match(/^(.+?)\s+có\s+(.+?)\s+(?:không|ko|hông|hem|k)(?:\s+(?:nhỉ|ạ|vậy|ta|nha|bạn|anh|chị))?$/iu);
  if (m) {
    const [subj, pred] = [esc(m[1]), esc(m[2])];
    if (kind === 'yes') { const yes = /^nên /i.test(pred) ? `${subj} <b>NÊN</b> ${pred.slice(4)}` : `${subj} <b>CÓ</b> ${pred}`; return [`Tóm lại nha: ${yes}.`, `{a} chốt luôn: ${yes}, mà phải từ từ nha.`][i % 2]; }
    if (kind === 'no') return [`Còn ${low(subj)} có ${pred} không thì bài nghiêng về <b>KHÔNG</b> nha, mà bài nói vậy thôi chứ chưa chắc đâu.`, `Hỏi ${low(subj)} có ${pred} không thì {a} thấy hiện giờ là <b>CHƯA</b>, còn thay đổi được mà.`][i % 2];
    return [`Tóm lại nha: ${subj} có ${pred} hay không thì {a} thấy <b>CHƯA RÕ</b>.`, `Còn ${low(subj)} có ${pred} hay không thì <b>CHƯA RÕ</b>, bữa sau hỏi lại {a} xem cho.`][i % 2];
  }
  if (WH.test(s)) return { yes: 'Câu này không trả lời có hay không được, nhưng {a} thấy chiều hướng <b>TỐT</b> nha.', no: 'Câu này không trả lời có hay không được, nhưng {a} thấy hiện giờ <b>CHƯA THUẬN</b>, từ từ tính nha.', mid: 'Câu này không trả lời có hay không được, mà bài cũng <b>CHƯA RÕ</b> nha.' }[kind];
  return TELL.end[kind][i % TELL.end[kind].length];
}
const personaOf = (ds, v) => ['anh', 'chị'][(ds.reduce((t, d) => t + d.c * 2 + d.r, 0) + v) % 2];
const asPersona = (t, a) => t.replace(/(^|[.!?] )\{a\}/g, (m, x) => x + a[0].toUpperCase() + a.slice(1)).replace(/\{a\}/g, a);
// v: lần đổi cách kể
function tellStory(ds, q, v) {
  const n = ds.length, T = TELL[topicOf(q)], seed = ds.reduce((t, d) => t + d.c * 2 + d.r, 0), of = (a, k) => a[(Math.floor(seed / k) + v) % a.length];
  const mid = n > 2 ? ds.slice(1, -1) : [ds[n - 1]], s = { past: scoreOf(ds[0]), now: sumOf(mid), next: scoreOf(ds[n - 1]) }, k = x => kindOf(s[x]);
  const turn = (a, b) => k(a) === k(b) ? 'Rồi ' : 'Nhưng mà ';
  const a = personaOf(ds, v), up = t => t[0].toUpperCase() + t.slice(1);
  const body = n === 1
    ? [`Về chuyện của em á, {a} thấy ${of(T.now[k('now')], 2)}.`, of(TELL.self, 3), of(TELL.why, 5), `${up(of(T.next[k('next')], 7))} nha.`]
    : [`Về chuyện của em á, {a} thấy ${of(T.past[k('past')], 1)}.`, `${turn('past', 'now')}${of(T.now[k('now')], 2)}.`, of(TELL.self, 3), of(TELL.why, 5), `${turn('now', 'next')}${of(T.next[k('next')], 7)} nha.`];
  const text = [`${of(TELL.hello, 1)} Em hỏi “${esc(q)}” đúng không.`, body.join(' '), `${of(T.tip, 4)} nha. ${endLine(q, kindOf(sumOf(ds)), Math.floor(seed / 6) + v)} ${of(TELL.bye, 9)}`];
  return text.map(t => `<p>${asPersona(t, a)}</p>`).join('');
}
