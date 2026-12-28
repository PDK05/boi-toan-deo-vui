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
  bye: ['Rồi, bạn tiếp theo nha.', 'Ai hữu duyên thì để lại câu hỏi, {a} xem sau nha.', 'Thấy đúng thì nói {a} một tiếng nha.', 'Còn gì em hỏi thêm, không thì {a} qua bạn khác nha.', 'Ai cần gấp thì nhắn riêng {a} nha.', 'Mấy bạn khác đợi chút, {a} xem lần lượt nha.', 'Vậy ha, chúc em may mắn.'],
};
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
function endLine(q, kind, i) {
  const t = kindOfQuestion(q), s = plain(q).replace(/(?<!\p{L})(tôi|tui|tớ|mình|tao)(?!\p{L})/giu, (m, w, at) => at ? 'em' : 'Em'), k = i % 2;
  if (t === 'yesno') {
    const m = s.match(/^(.+?)\s+có\s+(.+?)\s+(?:không|ko|hông|hem|k)$/iu), ask = low(esc(s.replace(/(?<!\p{L})(ko|hông|hem|k)$/iu, 'không')));
    if (kind === 'yes') {
      const yes = m && (/^nên /i.test(m[2]) ? `${esc(m[1])} <b>NÊN</b> ${esc(m[2].slice(4))}` : `${esc(m[1])} <b>CÓ</b> ${esc(m[2])}`);
      return yes ? [`Tóm lại nha: ${yes}.`, `{a} chốt luôn: ${yes}, mà phải từ từ nha.`][k] : [`Còn ${ask} thì bài nghiêng về <b>CÓ</b> nha.`, `Hỏi ${ask} thì {a} thấy là <b>CÓ</b>, mà phải từ từ.`][k];
    }
    if (kind === 'no') return [`Còn ${ask} thì bài nghiêng về <b>KHÔNG</b> nha, mà bài nói vậy thôi chứ chưa chắc đâu.`, `Hỏi ${ask} thì {a} thấy hiện giờ là <b>CHƯA</b>, còn thay đổi được mà.`][k];
    return [`Còn ${ask} thì {a} thấy <b>CHƯA RÕ</b> nha.`, `Hỏi ${ask} thì bài <b>CHƯA RÕ</b>, bữa sau hỏi lại {a} xem cho.`][k];
  }
  if (t === 'yet') return { yes: `Còn ${low(esc(s))} thì {a} thấy là <b>RỒI</b> đó.`, no: `Còn ${low(esc(s))} thì {a} thấy là <b>CHƯA</b>, mà còn thời gian mà.`, mid: `Còn ${low(esc(s))} thì bài <b>CHƯA RÕ</b> nha.` }[kind];
  if (t === 'choose') {
    const m = s.match(/(?:nên chọn|nên|chọn|hợp với|hợp)\s+(.+?)\s+hay\s+(?:là\s+)?(.+)$/iu);
    if (m) return { yes: `Giữa hai cái thì {a} nghiêng về <b>${esc(m[1])}</b> nha.`, no: `Giữa hai cái thì {a} nghiêng về <b>${esc(m[2])}</b> nha.`, mid: `Giữa <b>${esc(m[1])}</b> với <b>${esc(m[2])}</b> thì ngang nhau, em nghe theo lòng mình nha.` }[kind];
  }
  return (ENDS[t] || ENDS.how)[kind][k];
}
const personaOf = (ds, v) => ['anh', 'chị'][(ds.reduce((t, d) => t + d.c * 2 + d.r, 0) + v) % 2];
const asPersona = (t, a) => t.replace(/(^|[.!?] )\{a\}/g, (m, x) => x + a[0].toUpperCase() + a.slice(1)).replace(/\{a\}/g, a);
// Câu hỏi chung chung thì người bói kể hẳn thành chuyện. Cảnh chọn theo bộ của lá và lá đó thuận, lưng chừng hay nghịch
const SCENE = {
  w: { yes: ['có bữa em hứng lên làm một lèo tới khuya mà vui', 'có bữa em quyết cái rụp, ai cũng bất ngờ'], mid: ['có bữa em tính đi rồi lại thôi', 'có bữa em đứng trước cửa mà chưa dám vô'], no: ['có bữa em ôm hết việc rồi về nằm thở', 'có bữa em bực quá bỏ ngang'] },
  c: { yes: ['có bữa ngồi ăn với người mình thương mà cười hoài', 'có bữa em nhận một tin nhắn mà vui cả ngày'], mid: ['có bữa em mở hình cũ ra coi lại', 'có bữa em ngồi một mình nghe đi nghe lại một bài'], no: ['có bữa em nghe một câu mà buồn tới giờ', 'có bữa em cười ngoài mặt rồi về khóc'] },
  s: { yes: ['có bữa em nói thẳng ra một lần rồi nhẹ người', 'có bữa em tự gỡ được một chuyện rối lâu ngày'], mid: ['có bữa em soạn một tin dài rồi xóa', 'có bữa em nghe hai bên nói mà không biết tin ai'], no: ['có bữa em nằm trằn trọc tới sáng', 'có bữa cãi một trận rồi không ai nói với ai nữa'] },
  p: { yes: ['có bữa em cầm món tiền tự mình làm ra mà sướng', 'có bữa em mua được cái mình muốn lâu rồi'], mid: ['có bữa em ngồi tính tới tính lui một khoản', 'có bữa em một tay lo việc này một tay lo việc nọ'], no: ['có bữa em mở ví ra mà thở dài', 'có bữa em trả giùm người ta rồi không dám nhắc'] },
  m: { yes: ['có một bước ngoặt mà nhờ nó em mới được như giờ', 'có bữa em tự dưng thấy thông suốt hẳn'], mid: ['có một chuyện lớn mà em chưa kể hết với ai', 'có một đoạn em chỉ biết chờ thôi'], no: ['có một chuyện ập tới làm em đổi hẳn', 'có bữa em phải buông một thứ mà em tiếc lắm'] },
};
// Lá hình (Tiểu Đồng, Hiệp Sĩ, Nữ Hoàng, Vua) thì kể thành một người
const PERSON = { 11: 'một người nhỏ tuổi, hay nhắn tin', 12: 'một người hay đi, tới rồi lại đi', 13: 'một người phụ nữ, nhìn hiền mà để ý hết', 14: 'một người đàn ông chững chạc, ít nói' };
const sceneOf = (d, k) => SCENE[CARDS[d.c].id[0]][kindOf(scoreOf(d))][k % 2];
const isVague = q => kindOfQuestion(q) === 'how' || (topicOf(q) === 'life' && kindOfQuestion(q) === 'yesno');
// v: lần đổi cách kể
function tellStory(ds, q, v) {
  const n = ds.length, T = TELL[topicOf(q)], seed = ds.reduce((t, d) => t + d.c * 2 + d.r, 0), of = (a, k) => a[(Math.floor(seed / k) + v) % a.length];
  const mid = n > 2 ? ds.slice(1, -1) : [ds[n - 1]], s = { past: scoreOf(ds[0]), now: sumOf(mid), next: scoreOf(ds[n - 1]) }, k = x => kindOf(s[x]);
  const turn = (a, b) => k(a) === k(b) ? 'Rồi ' : 'Nhưng mà ';
  const a = personaOf(ds, v), up = t => t[0].toUpperCase() + t.slice(1);
  const court = ds.find(d => CARDS[d.c].id[0] !== 'm' && +CARDS[d.c].id.slice(1) > 10), vague = isVague(q);
  // lá giữa tiêu biểu: lá cùng chiều với tổng của đoạn giữa
  const key = mid.find(d => kindOf(scoreOf(d)) === k('now'));
  const c0 = seed + v, sceneNow = key || mid[0];
  const body = vague ? [`Em hỏi chung vậy thôi chứ {a} thấy rõ lắm nha.${court ? ` Trong bài có ${PERSON[+CARDS[court.c].id.slice(1)]}.` : ''}`,
    ...(n === 1 ? [] : [`Hồi trước á ${sceneOf(ds[0], c0)}, kiểu ${sayOf(ds[0])} á.`]),
    `${n === 1 ? 'Dạo này á' : turn('past', 'now').trim() + ' gần đây'} ${sceneOf(sceneNow, c0 + 1)}, kiểu ${sayOf(sceneNow)}.`,
    `${n === 1 ? 'Rồi ' : turn('now', 'next')}${of(T.next[k('next')], 7)} nha.${n > 2 ? ` Tại {a} thấy khúc sau nó kiểu ${sayOf(ds[n - 1])}.` : ''}`] : n === 1
    ? [`Về chuyện của em á, {a} thấy ${of(T.now[k('now')], 2)}, kiểu ${sayOf(ds[0])} á.`, of(TELL.self, 3), of(TELL.why, 5), `${up(of(T.next[k('next')], 7))} nha.`]
    : [`Về chuyện của em á, {a} thấy ${of(T.past[k('past')], 1)}, kiểu ${sayOf(ds[0])} á.`, `${turn('past', 'now')}${of(T.now[k('now')], 2)}${key ? `, ${sayOf(key)}` : ''}.`, of(TELL.self, 3), of(TELL.why, 5), `${turn('now', 'next')}${of(T.next[k('next')], 7)} nha.${n > 2 ? ` Tại {a} thấy khúc sau nó kiểu ${sayOf(ds[n - 1])}.` : ''}`];
  const text = [`${of(TELL.hello, 1)} Em hỏi “${esc(q)}” đúng không.`, body.join(' '), `${of(T.tip, 4)} nha. ${endLine(q, kindOf(sumOf(ds)), Math.floor(seed / 6) + v)} ${of(TELL.bye, 9)}`];
  return text.map(t => `<p>${asPersona(t, a)}</p>`).join('');
}
