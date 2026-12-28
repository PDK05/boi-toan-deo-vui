// Giọng thứ hai: "chị", kiểu Bắc. Không gọi tên lá, chỉ nói ý; so hiện tại với sắp tới; không quyết thay người hỏi. Câu do trang tự viết.
const NORTH = {
  eg: {
    love: { yes: ['trước đây ngại nói thì giờ chịu nói ra hơn', 'trước toàn em nhắn trước thì giờ bạn ấy cũng chủ động', 'hẹn nhau dễ hơn, đỡ phải chờ'], mid: ['vẫn nhắn tin đều nhưng mà không ai nhắc tới chuyện xa hơn', 'hôm nay nói nhiều, hôm sau lại im', 'vẫn quan tâm nhưng mà chỉ ở mức đấy'], no: ['đang nhắn mỗi ngày thì thưa dần', 'hẹn nhau rồi lại bận', 'nói chuyện thì ngắn hơn trước'] },
    work: { yes: ['có người giới thiệu cho em một việc mới', 'việc em làm được nhắc tới nhiều hơn', 'được giao phần mà trước đây chưa ai giao cho em'], mid: ['việc vẫn từng đấy mà lương vẫn từng đấy', 'có hứa hẹn nhưng mà chưa có gì cụ thể', 'xong việc này thì lại có việc khác y như vậy'], no: ['việc dồn vào một lúc mà lại ít người đỡ', 'làm xong rồi lại phải sửa', 'ý kiến của em không được để ý lắm'] },
    study: { yes: ['mấy phần trước hay sai thì giờ làm được', 'ngồi vào bàn thấy dễ vào hơn', 'bài kiểm tra nhỏ thì điểm nhích lên'], mid: ['môn này lên thì môn kia lại xuống', 'hiểu bài nhưng mà làm vẫn chậm', 'tuần này chăm, tuần sau lại lười'], no: ['đến lúc làm bài lại quên mất phần đã học', 'học được một lúc là mệt', 'làm sai đúng cái mình đã ôn'] },
    money: { yes: ['có một khoản em quên rồi mà lại về', 'cuối tháng còn dư ra một ít', 'có thêm việc làm ngoài'], mid: ['được khoản này thì lại phải bù khoản kia', 'cuối tháng vừa khéo hết', 'có người trả nợ em thì em lại phải chi'], no: ['tự nhiên phát sinh mấy khoản lặt vặt', 'định để dành thì lại có việc phải dùng', 'khoản người ta hứa trả lại chậm'] },
    life: { yes: ['chuyện em lo lâu nay tự nhiên lại xong', 'có người giúp đúng lúc', 'ngủ dậy thấy nhẹ người hơn'], mid: ['giải quyết được việc này thì lại vướng việc kia', 'hôm thì ổn, hôm thì không', 'định làm rồi lại để đấy'], no: ['có mấy việc nhỏ cứ dồn vào cùng một lúc', 'dễ mệt, dễ cáu hơn', 'nói ra thì ít người hiểu'] },
  },
  open: ['Chị bảo này.', 'Rồi, chị bảo em này.', 'Ừ, chị xem được rồi nhá.', 'Đây, chị nói cho em nghe này.', 'Ok em, chị xem đây.', 'Rồi nhá.', 'Để chị nói.'],
  ask: ['Em hỏi là “{q}” đúng không nhỉ.', '“{q}” đúng không em.', 'Câu của em là “{q}” nhỉ.', ''],
  now: ['Tại thời điểm hiện tại thì chị cảm thấy là', 'Hiện tại thì chị thấy', 'Bây giờ thì chị cảm giác là', 'Ở đây chị đang cảm thấy là'],
  next: ['trong khoảng thời gian tới, chị thấy là', 'thời gian tới thì chị cảm thấy là', 'sắp tới ấy, chị thấy', 'về sau thì chị cảm giác là'],
  sum: { yes: ['Nói chung là chị cảm thấy nó khá ổn.', 'Nói chung là nó đang đi theo hướng tốt.', 'Tổng thể thì chị thấy được.', 'Chị thấy thế là ổn đấy.'], mid: ['Nói chung là nó chưa rõ ràng cho lắm.', 'Nói chung là nó vẫn cứ như thế thôi.', 'Tổng thể thì chị thấy nó lưng chừng.', 'Chị thấy nó chưa nghiêng hẳn về bên nào.'], no: ['Nói chung là nó chưa được ổn định cho lắm.', 'Nói chung là nó chưa được tốt cho lắm.', 'Tổng thể thì chị thấy hơi khó một chút.', 'Chị thấy đoạn này nó hơi nặng.'] },
  leave: ['Còn quyết định thì vẫn nằm ở em nhá.', 'Quyết định vẫn là ở bản thân em.', 'Làm thế nào thì tùy em thôi.', 'Em cứ cân nhắc thêm nhá.', 'Cái này chị không quyết hộ em được.'],
  // sau câu trả lời: phần lớn là không nói thêm gì
  tail: ['', '', '', '', '', 'Bài chỉ nói được đến đấy thôi.', 'Em xem thế nào nhá.', 'Có gì thay đổi thì em hỏi lại chị.', 'Thế nhá.'],
};
// Đổi từ miền Nam sang miền Bắc cho các câu dùng chung hai giọng
const TO_NORTH = Object.entries({ 'coi chừng': 'cẩn thận', 'tội cái': 'mỗi tội', 'lâu lâu': 'thỉnh thoảng', 'hồi xưa': 'ngày xưa', 'hồi trước': 'trước đây', 'hồi đầu': 'lúc đầu', 'bữa sau': 'hôm sau', 'từ bữa đó': 'từ hôm đấy', 'nhiêu': 'bao nhiêu', nha: 'nhá', á: 'ấy', hoài: 'mãi', vô: 'vào', thiệt: 'thật', coi: 'xem', hông: 'không', ly: 'cốc', xíu: 'tí', 'không ngán': 'không ngại', ngán: 'chán', giỡn: 'đùa', vầy: 'thế này', đó: 'đấy', bữa: 'hôm', xài: 'tiêu', nè: 'này', tụi: 'bọn' });
const north = t => TO_NORTH.reduce((s, [a, b]) => s.replace(new RegExp(`(?<![\\p{L}])${a}(?![\\p{L}])`, 'giu'), m => m[0] === m[0].toLowerCase() ? b : b[0].toUpperCase() + b.slice(1)), t.replace(/bao nhiêu/g, '\u0001').replace(/(chịu|là) thiệt/g, '$1 \u0002').replace(/(người|điều|chuyện|chỗ|lúc|cái|khi|món|phần|môn) đó/giu, (m, w) => w + ' đấy')).replace(/\u0001/g, 'bao nhiêu').replace(/\u0002/g, 'thiệt');
// Câu chốt của chị: hỏi "có nên" thì không trả lời thay, chỉ xem nếu làm thì có tốt lên không
function endNorth(q, kind) {
  const t = kindOfQuestion(q), s = plain(q).replace(/(?<!\p{L})(tôi|tui|tớ|mình|tao)(?!\p{L})/giu, (m, w, at) => at ? 'em' : 'Em'), N = k => fresh('n-' + k, NORTH[k]);
  const ask = low(esc(s.replace(/(?<!\p{L})(ko|hông|hem|k)$/iu, 'không')));
  if (t === 'yesno' && has(s, 'nên')) return `Chị sẽ không xem là ${ask.replace(/ không$/, ' hay không')} nhá, chị chỉ xem là nếu làm thế thì nó có tốt lên không thôi. Mà ở đây thì chị thấy là ${{ yes: '<b>có tốt lên</b>', mid: 'nó <b>vẫn như hiện tại</b>', no: 'nó <b>chưa tốt lên được</b>' }[kind]}. ${N('leave')}`;
  if (t === 'yesno') return `${fresh('n-yn-' + kind, { yes: [`Còn ${ask} thì chị cảm thấy là <b>có</b>, nhưng mà cứ từ từ nhá.`, `Thế nên ${ask} thì chị nghiêng về <b>có</b>.`, `Chị thấy là <b>có</b> em ạ.`], mid: [`Còn ${ask} thì chị thấy <b>chưa rõ</b>.`, `Thế nên ${ask} thì chị <b>chưa nói chắc</b> được.`, `Cái này <b>chưa rõ</b> em ạ.`], no: [`Còn ${ask} thì hiện tại chị thấy là <b>chưa</b>.`, `Thế nên ${ask} thì chị nghiêng về <b>chưa</b> nhá.`, `Chị thấy là <b>chưa</b> em ạ, nhưng mà còn thay đổi được.`] }[kind])} ${N('tail')}`;
  const end = north(asPersona(endLine(q, kind), 'chị'));
  return t === 'choose' || t === 'do' ? `${end} ${N('leave')}` : `${end} ${N('tail')}`;
}
const northMean = (d, topic) => { const t = north(meanOf(d, topic)); return topic === 'love' ? t.replace(/người ta/g, 'bạn ấy') : t; };
function tellNorth(ds, q, v) {
  const topic = topicOf(q), N = k => fresh('n-' + k, NORTH[k]), { past, now, next } = pickThree(ds, v), a = now || past, all = kindOf(sumOf(ds)), p = [`${N('now')} ${northMean(a, topic)}.`];
  if (next) p.push(`${flips(a, next) ? 'Nhưng mà' : 'Và'} ${N('next')} ${northMean(next, topic)}.`);
  const k = kindOf(scoreOf(next || a));
  if (randInt(2)) p.push(`Ví dụ như là ${fresh(`eg-${topic}-${k}`, NORTH.eg[topic][k])} chẳng hạn.`);
  return `<p>${N('open')} ${N('ask').replace('{q}', () => esc(q))}</p><p>${p.join(' ')}</p><p>${fresh('n-sum-' + all, NORTH.sum[all])} ${endNorth(q, all)}</p>`;
}
// Hỏi thêm bằng giọng chị: giải lá mà không gọi tên
function readNorth(x, ds, topic, posKey) {
  const N = (k, list) => fresh('r-' + k, list);
  if (x.card < 0) return N('end', ['Ừ, chị hiểu rồi. Nó vẫn như chị vừa bảo thôi nhá.', 'Rồi, chị nghe nhá. Bài thì chị cũng chỉ thấy đến đấy.', 'Ok em, chị nắm được rồi.']);
  const d = ds[x.card], s = Math.sign(scoreOf(d)), time = TIME[posKey], m = northMean(d, topic);
  if (time === 'past') return N('past', [`Ừ. Trước đấy thì chị cảm giác là ${m}.`, `Rồi. Đoạn trước thì chị thấy ${m}.`, `Thế à. Lúc đầu thì ${m} nhỉ.`]);
  if (time === 'tip') return N('tip', [`Ừ. Ở đây thì chị thấy ${m}, nên em cứ cân nhắc nhá.`, `Rồi. Cái em cần để ý là ${m}.`]);
  if (time === 'next') return N('next', [`Chị bảo này. Thời gian tới thì chị thấy là ${m}.`, `Ừ. Sắp tới thì ${m} em ạ.`, `Rồi. Về sau thì chị cảm giác là ${m}.`]);
  const match = !x.tone || !s ? N('ok', ['Ừ.', 'Rồi.', 'Ok em.', 'Ừ, chị hiểu.']) : x.tone === s ? N('yes', ['Ừ, chị cũng cảm thấy thế.', 'Đấy, chị cũng thấy vậy.', 'Ừ đúng rồi.']) : N('no', ['Ơ thế à? Ở đây thì chị lại thấy hơi khác nhá.', 'Ừ, nhưng mà chị lại cảm thấy khác một chút.', 'Thế à, chị xem thì nó không hẳn như thế.']);
  return `${match} Hiện tại thì chị thấy ${m}.`;
}
