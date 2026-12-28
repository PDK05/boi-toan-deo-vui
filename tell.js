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
// Câu hỏi chung chung thì người bói tự bịa cả câu chuyện. Mỗi chủ đề có 4 đoạn, mỗi đoạn 5 kiểu, ghép theo bộ bài và lần đổi; trong [ ] là chi tiết bịa
const FABLE = {
  love: [
    ['Có [một người ít nói, hay nhìn em mà quay đi chỗ khác] nha.', 'Có [một người mặc đồ tối màu, cười hiền] đứng trong bài nè.', 'Có [một người quen qua bạn bè, tay hay cầm điện thoại] nha.', 'Có [một người cứng miệng mà mềm lòng], em biết là ai mà.', 'Có [một người từng nhắn cho em lúc nửa đêm] đó.'],
    ['Hai bên từng [đi chung một đoạn đường về].', 'Hai bên từng [ngồi quán nước tới lúc người ta dọn ghế].', 'Hai bên từng [hứa đi chơi xa mà chưa đi được].', 'Hai bên từng [nghe chung một bài hát] rồi giờ ai cũng né bài đó.', 'Hai bên từng [chụp chung một tấm hình] mà không ai đăng.'],
    ['Có một bữa [trời mưa, người ta định nói gì đó rồi thôi].', 'Có một bữa [em đợi hơn nửa tiếng mà không trách].', 'Có một bữa [em đọc được một tin nhắn không phải gửi cho em].', 'Có một bữa [cả hai cùng im, không ai chịu gọi trước].', 'Có một bữa [người ta quay lại nhìn em mà em không thấy].'],
    ['Từ đó tới giờ [người ta vẫn mở lại tin nhắn cũ].', 'Giờ thì [người ta hỏi thăm em qua một người khác].', 'Giờ thì [người ta còn giữ một món đồ của em].', 'Từ đó tới giờ [em cũng chưa kể thật với ai].', 'Giờ thì [người ta coi story của em mà không thả gì hết].'],
  ],
  work: [
    ['Chỗ em có [một chị lớn tuổi hơn, nói ngọt mà để bụng] nha.', 'Chỗ em có [một người đeo kính, hay hỏi dò chuyện của em].', 'Chỗ em có [một ông sếp nóng tính mà nể em].', 'Chỗ em có [một người mới vô mà được lòng cấp trên].', 'Chỗ em có [một người sắp nghỉ mà chưa nói ai].'],
    ['Có lần [em làm xong mà người khác nhận công].', 'Có lần [em bị nhắc trước mặt mọi người].', 'Có lần [em ở lại trễ mà không ai hỏi một câu].', 'Có lần [em soạn đơn nghỉ rồi lại xóa].', 'Có lần [em cứu một việc gấp mà không ai cảm ơn].'],
    ['Bữa đó về [em nằm nghĩ tới khuya].', 'Bữa đó về [em có nhắn cho một người bạn thân].', 'Bữa đó về [em mở mấy trang tìm việc ra coi].', 'Bữa đó về [em không ăn cơm nổi].', 'Bữa đó về [em tự hứa là hết năm sẽ khác].'],
    ['Giờ thì [đang có người nhắc tên em ở một chỗ khác].', 'Giờ thì [có một tờ giấy chờ người ta ký].', 'Giờ thì [người ta đang coi thái độ của em].', 'Giờ thì [có một cuộc họp liên quan tới em mà em chưa biết].', 'Giờ thì [một người cũ muốn rủ em làm chung].'],
  ],
  study: [
    ['Có [một thầy cô nhìn ra em khá mà không nói].', 'Có [một đứa bạn hay so điểm với em].', 'Có [một cuốn tập em ghi được nửa chừng rồi bỏ].', 'Có [một người trong nhà hay hỏi chuyện học].', 'Có [một môn em từng rất thích mà giờ sợ].'],
    ['Có lần [em biết làm mà ghi sai đáp án].', 'Có lần [em ngồi trong phòng thi mà đầu trống trơn].', 'Có lần [em thức trắng rồi ngủ quên].', 'Có lần [em giấu điểm không cho nhà biết].', 'Có lần [em bị một câu nói làm nản luôn].'],
    ['Từ bữa đó [em học mà cứ sợ lặp lại].', 'Từ bữa đó [em hay để bài tới sát ngày].', 'Từ bữa đó [em cất điện thoại được hai ngày rồi lại lấy ra].', 'Từ bữa đó [em không giơ tay nữa].', 'Từ bữa đó [em tự học một mình nhiều hơn].'],
    ['Giờ thì [em đang chần chừ giữa hai hướng].', 'Giờ thì [có một người sẵn lòng chỉ bài mà em ngại hỏi].', 'Giờ thì [còn đúng một phần em cứ né hoài].', 'Giờ thì [em lên tay mà em không nhận ra].', 'Giờ thì [em đang đợi một thông báo].'],
  ],
  money: [
    ['Có [một người quen từng rủ em góp vốn] nha.', 'Có [một khoản tiền kẹt ở chỗ người khác].', 'Có [một món đồ em mua rồi để đó].', 'Có [một người trong nhà trông vô em].', 'Có [một cuốn sổ em ghi chi tiêu được mấy trang].'],
    ['Có lần [em cho mượn mà không dám đòi].', 'Có lần [em suýt xuống tiền rồi rút lại].', 'Có lần [em bị trừ một khoản mà không hiểu vì sao].', 'Có lần [em trúng một món nhỏ rồi xài hết].', 'Có lần [em trả giùm người ta].'],
    ['Từ đó [em hay coi số dư lúc nửa đêm].', 'Từ đó [em giấu bớt chuyện tiền với người nhà].', 'Từ đó [em mua gì cũng tính tới tính lui].', 'Từ đó [em muốn có thêm một nghề tay trái].', 'Từ đó [em không tin lời hứa miệng nữa].'],
    ['Giờ thì [có một mối đang chờ em trả lời].', 'Giờ thì [có người sắp nhắc lại chuyện nợ cũ].', 'Giờ thì [có một khoản nhỏ sắp về].', 'Giờ thì [em đang tính một chuyện mà chưa nói ai].', 'Giờ thì [có người để ý cách em làm ăn].'],
  ],
  life: [
    ['Có [một người trong nhà đang lo cho em mà không nói] nha.', 'Có [một người bạn lâu rồi không liên lạc].', 'Có [một căn phòng nhỏ, em hay ngồi một mình ở đó].', 'Có [một người lớn tuổi, tóc bạc, đứng sau lưng em].', 'Có [một người vừa bước ra khỏi cuộc sống của em].'],
    ['Có lần [em định nói thật mà lại cười cho qua].', 'Có lần [em bỏ lỡ một cuộc gọi quan trọng].', 'Có lần [em khóc mà không ai biết].', 'Có lần [em đi một mình rất lâu ngoài đường].', 'Có lần [em nhận lỗi giùm người khác].'],
    ['Từ bữa đó [em hay mơ thấy chỗ cũ].', 'Từ bữa đó [em ít chia sẻ hẳn].', 'Từ bữa đó [em hay giật mình lúc ba bốn giờ sáng].', 'Từ bữa đó [em giữ lại một món đồ nhỏ].', 'Từ bữa đó [em tự hứa một chuyện mà chưa làm].'],
    ['Giờ thì [có một tin sắp tới từ phương xa].', 'Giờ thì [có người đang nhắc tên em].', 'Giờ thì [em đứng trước một cánh cửa mà chưa gõ].', 'Giờ thì [có người muốn xin lỗi em].', 'Giờ thì [một chuyện cũ sắp được khép lại].'],
  ],
};
const isVague = q => kindOfQuestion(q) === 'how' || (topicOf(q) === 'life' && kindOfQuestion(q) === 'yesno');
// v: lần đổi cách kể
function tellStory(ds, q, v) {
  const n = ds.length, T = TELL[topicOf(q)], seed = ds.reduce((t, d) => t + d.c * 2 + d.r, 0), of = (a, k) => a[(Math.floor(seed / k) + v) % a.length];
  const mid = n > 2 ? ds.slice(1, -1) : [ds[n - 1]], s = { past: scoreOf(ds[0]), now: sumOf(mid), next: scoreOf(ds[n - 1]) }, k = x => kindOf(s[x]);
  const turn = (a, b) => k(a) === k(b) ? 'Rồi ' : 'Nhưng mà ';
  const a = personaOf(ds, v), up = t => t[0].toUpperCase() + t.slice(1);
  const fable = isVague(q) && [0, 1, 2, 3].map(i => FABLE[topicOf(q)][i][(Math.floor(seed / 5 ** i) + v * (i + 1)) % 5].replace(/\[(.+?)\]/, '<u class="made">$1</u>')).join(' ');
  // lá giữa tiêu biểu: lá cùng chiều với tổng của đoạn giữa
  const key = mid.find(d => kindOf(scoreOf(d)) === k('now'));
  const body = fable ? [`Em hỏi chung vậy thôi chứ {a} thấy rõ lắm nha. ${fable}`, `${turn('past', 'next')}${of(T.next[k('next')], 7)} nha.`] : n === 1
    ? [`Về chuyện của em á, {a} thấy ${of(T.now[k('now')], 2)}, kiểu ${sayOf(ds[0])} á.`, of(TELL.self, 3), of(TELL.why, 5), `${up(of(T.next[k('next')], 7))} nha.`]
    : [`Về chuyện của em á, {a} thấy ${of(T.past[k('past')], 1)}, kiểu ${sayOf(ds[0])} á.`, `${turn('past', 'now')}${of(T.now[k('now')], 2)}${key ? `, ${sayOf(key)}` : ''}.`, of(TELL.self, 3), of(TELL.why, 5), `${turn('now', 'next')}${of(T.next[k('next')], 7)} nha.${n > 2 ? ` Tại {a} thấy khúc sau nó kiểu ${sayOf(ds[n - 1])}.` : ''}`];
  const text = [`${of(TELL.hello, 1)} Em hỏi “${esc(q)}” đúng không.`, body.join(' '), `${of(T.tip, 4)} nha. ${endLine(q, kindOf(sumOf(ds)), Math.floor(seed / 6) + v)} ${of(TELL.bye, 9)}`];
  return text.map(t => `<p>${asPersona(t, a)}</p>`).join('');
}
