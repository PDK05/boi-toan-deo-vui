// Giọng thứ hai: "chị", kiểu Bắc. Không gọi tên lá, chỉ nói ý; so hiện tại với sắp tới; không quyết thay người hỏi.
// Câu do trang tự viết. now và next chọn theo điểm lá giữa và lá cuối, eg là ví dụ đi kèm next.
const NORTH = {
  love: {
    now: { yes: ['về phía bạn ấy vẫn đang để tâm tới em', 'hai bên vẫn đang có sự đầu tư cho nhau'], mid: ['mối quan hệ này nó cứ lưng chừng, chưa rõ là gì', 'cả hai vẫn đang giữ ý, chưa ai nói thẳng'], no: ['về phía tình cảm nó đang không có sự ổn định', 'hai bên đang có khoảng cách hơn so với trước'] },
    next: { yes: ['nó sẽ có sự phát triển hơn so với bây giờ', 'hai bên sẽ gần nhau hơn một chút'], mid: ['tình trạng nó vẫn như hiện tại thôi, chưa có gì thay đổi nhiều', 'nó vẫn duy trì, nhưng mà chưa tiến thêm được'], no: ['nó không còn được như bây giờ nữa', 'sự đầu tư nó sẽ giảm dần đi'] },
    eg: { yes: 'trước đây ngại nói thì giờ chịu nói ra hơn', mid: 'vẫn nhắn tin đều nhưng mà không ai nhắc tới chuyện xa hơn', no: 'đang nhắn mỗi ngày thì thưa dần đi' },
  },
  work: {
    now: { yes: ['về phía công việc em đang làm được việc, có người ghi nhận', 'chỗ đứng của em bây giờ vẫn khá ổn'], mid: ['công việc nó cứ đều đều, chưa có gì rõ ràng', 'em đang đứng giữa, chưa nghiêng hẳn về bên nào'], no: ['về phía bản thân em đang khá mệt với công việc này', 'môi trường nó đang không hợp với em cho lắm'] },
    next: { yes: ['nó sẽ có cơ hội tốt hơn cho em', 'công việc sẽ tiến triển hơn bây giờ'], mid: ['nó vẫn như hiện tại, chưa có thay đổi gì lớn', 'nó vẫn duy trì thế thôi, chưa bật lên được'], no: ['áp lực nó sẽ nhiều hơn một chút', 'nó chưa thể tốt lên ngay được'] },
    eg: { yes: 'có người giới thiệu hoặc giao cho em một việc mới', mid: 'việc vẫn từng đấy mà lương vẫn từng đấy', no: 'việc dồn vào một lúc mà lại ít người đỡ' },
  },
  study: {
    now: { yes: ['về phía bản thân em đang tập trung khá tốt', 'em đang nắm bài chắc hơn em nghĩ'], mid: ['việc học của em lúc được lúc không', 'em có học nhưng mà chưa đều'], no: ['em đang bị phân tâm, chưa vào guồng được', 'về phía tâm lý em đang khá là nản'] },
    next: { yes: ['kết quả nó sẽ khá hơn bây giờ', 'em sẽ có sự tiến bộ rõ hơn'], mid: ['nó vẫn tầm như hiện tại thôi', 'kết quả nó sát nút, chị chưa dám nói chắc'], no: ['kết quả nó chưa được như em mong', 'nó sẽ hơi đuối một chút'] },
    eg: { yes: 'mấy phần trước hay sai thì giờ làm được', mid: 'môn này lên thì môn kia lại xuống', no: 'đến lúc làm bài lại quên mất phần đã học' },
  },
  money: {
    now: { yes: ['về phía tài chính của em đang khá ổn', 'tiền của em đang vào khá đều'], mid: ['tiền nó vào rồi lại ra, vừa đủ thôi', 'tài chính của em chưa có gì nổi bật'], no: ['về phía tài chính nó đang không ổn định', 'em đang phải chi hơi nhiều so với thu'] },
    next: { yes: ['nó sẽ dễ thở hơn bây giờ', 'em sẽ có thêm một nguồn nữa'], mid: ['nó vẫn như hiện tại thôi, chưa có đột biến gì', 'nó vẫn duy trì ở mức đấy'], no: ['nó sẽ hơi chật hơn một chút', 'nó chưa thể dư dả ngay được'] },
    eg: { yes: 'có một khoản em quên rồi mà lại về', mid: 'được khoản này thì lại phải bù khoản kia', no: 'tự nhiên phát sinh mấy khoản lặt vặt' },
  },
  life: {
    now: { yes: ['về phía bản thân em đang khá lên rồi', 'mọi thứ quanh em vẫn đang ủng hộ em'], mid: ['mọi thứ nó đang chững lại', 'em vẫn đang phân vân, chưa quyết được'], no: ['về phía tinh thần em đang khá là mệt', 'mọi thứ nó đang không có sự ổn định'] },
    next: { yes: ['nó sẽ nhẹ nhàng hơn bây giờ', 'nó sẽ có chuyển biến tốt hơn'], mid: ['nó vẫn như hiện tại thôi, chưa khác nhiều', 'nó vẫn cần thêm thời gian'], no: ['nó chưa thể tốt lên ngay được', 'nó vẫn còn hơi nặng một chút'] },
    eg: { yes: 'chuyện em lo lâu nay tự nhiên lại xong', mid: 'giải quyết được việc này thì lại vướng việc kia', no: 'có mấy việc nhỏ cứ dồn vào cùng một lúc' },
  },
  open: ['Chị bảo này.', 'Rồi, chị bảo em này.', 'Ừ, chị xem được rồi nhá.', 'Đây, chị nói cho em nghe này.'],
  sum: { yes: ['Nói chung là chị cảm thấy nó khá ổn', 'Nói chung là nó đang đi theo hướng tốt'], mid: ['Nói chung là chị cảm thấy nó chưa rõ ràng cho lắm', 'Nói chung là nó vẫn cứ như thế thôi'], no: ['Nói chung là chị cảm thấy nó chưa được ổn định cho lắm', 'Nói chung là nó chưa được tốt cho lắm'] },
  leave: ['Còn quyết định thì vẫn nằm ở em thôi nhá.', 'Nhưng mà quyết định vẫn là ở bản thân em nhá.', 'Còn làm thế nào thì vẫn nằm ở em nhá.'],
};
// Đổi từ miền Nam sang miền Bắc cho các câu dùng chung hai giọng
const TO_NORTH = Object.entries({ 'coi chừng': 'cẩn thận', 'tội cái': 'mỗi tội', 'lâu lâu': 'thỉnh thoảng', 'hồi xưa': 'ngày xưa', 'hồi trước': 'trước đây', 'hồi đầu': 'lúc đầu', 'bữa sau': 'hôm sau', 'từ bữa đó': 'từ hôm đấy', 'nhiêu': 'bao nhiêu', nha: 'nhá', á: 'ấy', hoài: 'mãi', vô: 'vào', thiệt: 'thật', coi: 'xem', hông: 'không', ly: 'cốc', xíu: 'tí', 'không ngán': 'không ngại', ngán: 'chán', giỡn: 'đùa', vầy: 'thế này', đó: 'đấy', bữa: 'hôm', xài: 'tiêu', nè: 'này', tụi: 'bọn' });
const north = t => TO_NORTH.reduce((s, [a, b]) => s.replace(new RegExp(`(?<![\\p{L}])${a}(?![\\p{L}])`, 'giu'), m => m[0] === m[0].toLowerCase() ? b : b[0].toUpperCase() + b.slice(1)), t.replace(/bao nhiêu/g, '\u0001').replace(/(chịu|là) thiệt/g, '$1 \u0002').replace(/(người|điều|chuyện|chỗ|lúc|cái|khi|món|phần|môn) đó/giu, (m, w) => w + ' đấy')).replace(/\u0001/g, 'bao nhiêu').replace(/\u0002/g, 'thiệt');
// Câu chốt của chị: hỏi "có nên" thì không trả lời thay, chỉ xem nếu làm thì có tốt lên không
function endNorth(q, kind, i) {
  const t = kindOfQuestion(q), s = plain(q).replace(/(?<!\p{L})(tôi|tui|tớ|mình|tao)(?!\p{L})/giu, (m, w, at) => at ? 'em' : 'Em'), leave = NORTH.leave[i % 3];
  const ask = low(esc(s.replace(/(?<!\p{L})(ko|hông|hem|k)$/iu, 'không')));
  if (t === 'yesno' && has(s, 'nên')) return `Chị sẽ không xem là ${ask.replace(/ không$/, ' hay không')} nhá, chị chỉ xem là nếu làm thế thì nó có tốt lên không thôi. Mà ở đây thì chị thấy là ${{ yes: '<b>có tốt lên</b>', mid: 'nó <b>vẫn như hiện tại</b>', no: 'nó <b>chưa tốt lên được</b>' }[kind]}. ${leave}`;
  if (t === 'yesno') return `Còn ${ask} thì chị cảm thấy là ${{ yes: '<b>có</b>, nhưng mà cứ từ từ', mid: '<b>chưa rõ</b>', no: 'hiện tại thì <b>chưa</b>' }[kind]} nhá. ${['Bài chỉ nói được đến đấy, còn lại vẫn nằm ở em thôi.', 'Còn lại thì vẫn phụ thuộc vào em nhiều.'][i % 2]}`;
  if (t === 'choose' || t === 'do') return `${north(asPersona(endLine(q, kind, i), 'chị'))} ${leave}`;
  return north(asPersona(endLine(q, kind, i), 'chị'));
}
function tellNorth(ds, q, v) {
  const n = ds.length, T = NORTH[topicOf(q)], seed = ds.reduce((t, d) => t + d.c * 2 + d.r, 0), of = (a, k) => a[(Math.floor(seed / k) + (v >> 1)) % a.length];
  const mid = n > 2 ? ds.slice(1, -1) : [ds[0]], last = ds[n - 1], now = kindOf(sumOf(mid)), next = kindOf(scoreOf(last)), all = kindOf(sumOf(ds));
  const key = mid.find(d => kindOf(scoreOf(d)) === now) || mid[0], say = d => north(sayOf(d));
  // giọng này nói ít: hiện tại, sắp tới, một ví dụ, và nhắc ý của một lá thôi
  const onNow = v % 4 < 2, p = [
    `Tại thời điểm hiện tại thì chị cảm thấy là ${of(T.now[now], 2)}${onNow ? `, kiểu ${say(key)} ấy` : ''}.`,
    `${now === next ? 'Và' : 'Nhưng mà'} trong khoảng thời gian tới, chị thấy là ${of(T.next[next], 3)}${onNow ? '' : `, nó kiểu ${say(last)} ấy`}. Ví dụ như là ${T.eg[next]} chẳng hạn.`,
  ];
  return `<p>${of(NORTH.open, 1)} Em hỏi là “${esc(q)}” đúng không nhỉ.</p><p>${p.join(' ')}</p><p>${of(NORTH.sum[all], 5)}. ${endNorth(q, all, Math.floor(seed / 6) + (v >> 1))}</p>`;
}
// Hỏi thêm bằng giọng chị: giải lá mà không gọi tên
function readNorth(x, ds, topic, posKey) {
  if (x.card < 0) return ['Ừ, chị hiểu rồi. Nói chung là nó vẫn như chị vừa bảo thôi nhá.', 'Rồi, chị nghe nhá. Bài thì chị cũng chỉ thấy đến đấy thôi.'][x.v];
  const d = ds[x.card], k = kindOf(scoreOf(d)), s = Math.sign(scoreOf(d)), T = NORTH[topic], time = TIME[posKey], say = north(sayOf(d)), pick = a => a[x.turn % a.length];
  if (time === 'past') return `${pick(['Ừ.', 'Rồi.', 'Ừ, chị bảo này.'])} Trước đấy thì chị cảm giác là nó kiểu ${say} ấy.`;
  if (time === 'tip') return `${pick(['Ừ.', 'Rồi.', 'Chị bảo này.'])} Ở đây thì chị thấy nó kiểu ${say}. Nên là em cứ cân nhắc nhá, quyết định vẫn nằm ở em thôi.`;
  if (time === 'next') return `${pick(['Chị bảo này.', 'Ừ.', 'Rồi.'])} Trong khoảng thời gian tới thì chị thấy là ${T.next[k][x.v]}, kiểu ${say} ấy.`;
  const match = !x.tone || !s ? pick(['Ừ.', 'Rồi.', 'Ok em.']) : x.tone === s ? pick(['Ừ, chị cũng cảm thấy thế.', 'Đấy, chị cũng thấy vậy.']) : pick(['Ơ thế à? Ở đây thì chị lại thấy hơi khác nhá.', 'Ừ, nhưng mà chị lại cảm thấy khác một chút.']);
  return `${match} Hiện tại thì chị cảm thấy là ${T.now[k][x.v]}, kiểu ${say} ấy.`;
}
