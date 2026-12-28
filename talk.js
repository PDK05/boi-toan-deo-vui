// Đoạn hỏi thêm: máy đóng cả người bói lẫn người hỏi.
// Mỗi câu: q là người bói hỏi; a là các cặp [người hỏi đáp, sắc thái câu đáp: 1 vui, 0 bình thường, -1 buồn].
// Người bói đọc nghĩa thật của một lá trong bộ, rồi so sắc thái câu đáp với điểm của lá đó.
const ASK = {
  love: [
    { q: 'Cho {a} hỏi chút, hai đứa đang quen nhau hay mới để ý thôi?', a: [['Dạ mới để ý thôi ạ.', 0], ['Tụi em đang quen, vui lắm ạ.', 1], ['Tụi em chia tay rồi ạ.', -1]] },
    { q: 'Dạo này người ta có nhắn cho em không?', a: [['Có nhắn mà trả lời chậm lắm ạ.', 0], ['Im luôn ạ.', -1], ['Ngày nào cũng nhắn ạ.', 1]] },
    { q: 'Hai đứa tìm hiểu nhau bao lâu rồi?', a: [['Mới hơn một tháng ạ.', 0], ['Gần nửa năm rồi ạ.', 0], ['Hơn một năm rồi ạ.', 0]] },
    { q: 'Người ta lớn hơn hay nhỏ hơn em?', a: [['Lớn hơn em mấy tuổi ạ.', 0], ['Nhỏ hơn em ạ.', 0], ['Bằng tuổi ạ.', 0]] },
    { q: 'Hai bên có hay giận nhau không?', a: [['Giận hoài luôn ạ.', -1], ['Ít khi ạ, nói chuyện hợp lắm.', 1], ['Lâu lâu mới giận ạ.', 0]] },
  ],
  work: [
    { q: 'Em đang đi làm hay đang tính chuyển chỗ?', a: [['Em đang làm mà chán quá ạ.', -1], ['Em đang tìm việc mới.', 0], ['Em vẫn thấy ổn ạ.', 1]] },
    { q: 'Trên chỗ làm có ai làm khó em không?', a: [['Có ạ, sếp em.', -1], ['Cũng có chút chút ạ.', 0], ['Dạ không, ai cũng tốt.', 1]] },
    { q: 'Lương thưởng em thấy sao?', a: [['Thấp quá ạ.', -1], ['Đủ sống thôi ạ.', 0], ['Em hài lòng ạ.', 1]] },
    { q: 'Em có người chỉ dẫn trong nghề không?', a: [['Có một anh giúp em nhiều ạ.', 1], ['Em tự mò thôi ạ.', 0], ['Hỏi ai người ta cũng né ạ.', -1]] },
  ],
  study: [
    { q: 'Em ôn tới đâu rồi, nói thật {a} nghe nào?', a: [['Em ôn gần xong rồi ạ.', 1], ['Em mới ôn được một nửa.', 0], ['Em chưa ôn gì hết ạ.', -1]] },
    { q: 'Có môn nào làm em lo nhất không?', a: [['Có một môn em rất sợ ạ.', -1], ['Môn nào cũng hơi lo ạ.', 0], ['Em không lo lắm.', 1]] },
    { q: 'Người nhà có tạo áp lực cho em không?', a: [['Có, nhiều lắm ạ.', -1], ['Dạ không, nhà em ủng hộ.', 1], ['Nhà em không nói gì ạ.', 0]] },
    { q: 'Mấy bài kiểm tra gần đây sao rồi?', a: [['Điểm em lên ạ.', 1], ['Bình thường ạ.', 0], ['Tụt ạ.', -1]] },
  ],
  money: [
    { q: 'Em đang tính làm ăn gì, hay chỉ hỏi chung thôi?', a: [['Em đang tính buôn bán nhỏ ạ.', 0], ['Em chỉ đi làm lĩnh lương thôi.', 0], ['Em đang làm ăn, thấy cũng được ạ.', 1]] },
    { q: 'Dạo này tiền vào rồi có giữ được không?', a: [['Vào bao nhiêu ra bấy nhiêu ạ.', 0], ['Em có để dành được ạ.', 1], ['Em đang nợ ạ.', -1]] },
    { q: 'Có ai đang mượn tiền hay rủ em góp vốn không?', a: [['Có, mượn mà chưa trả ạ.', -1], ['Dạ không.', 0], ['Có người rủ, em thấy được lắm ạ.', 1]] },
    { q: 'Em có khoản nào đang lo không?', a: [['Có một khoản sắp tới hạn ạ.', -1], ['Dạ không, em thoải mái.', 1], ['Lặt vặt thôi ạ.', 0]] },
  ],
  life: [
    { q: 'Chuyện này kéo dài lâu chưa em?', a: [['Lâu rồi ạ, em mệt lắm.', -1], ['Mới gần đây thôi ạ.', 0], ['Lâu rồi, mà giờ đỡ hơn ạ.', 1]] },
    { q: 'Em kể chuyện này với ai chưa?', a: [['Chưa ạ, giờ em mới kể.', 0], ['Em kể rồi, có người giúp em.', 1], ['Kể mà không ai hiểu ạ.', -1]] },
    { q: 'Tối em ngủ được không?', a: [['Em hay mất ngủ ạ.', -1], ['Em ngủ ngon ạ.', 1], ['Lúc được lúc không ạ.', 0]] },
    { q: 'Gần đây có ai mới bước vô cuộc sống của em không?', a: [['Có một người dễ thương lắm ạ.', 1], ['Dạ không có ai.', 0], ['Có người làm em buồn ạ.', -1]] },
  ],
};
// Đoán chủ đề từ câu chữ, chỉ để chọn câu hỏi thêm. Không ảnh hưởng lá bài hay điểm.
const TOPIC_WORDS = {
  love: ['thích', 'yêu', 'crush', 'cưới', 'chồng', 'vợ', 'hẹn hò', 'chia tay', 'người đó', 'người ấy', 'người cũ', 'tình cảm', 'tình duyên', 'độc thân', 'thương', 'nhớ tôi', 'nhớ mình'],
  study: ['thi', 'đỗ', 'đậu', 'học', 'trường', 'điểm', 'bằng cấp', 'tốt nghiệp'],
  work: ['việc', 'sếp', 'công ty', 'đồng nghiệp', 'phỏng vấn', 'thăng chức', 'sự nghiệp'],
  money: ['giàu', 'tiền', 'nợ', 'lương', 'đầu tư', 'buôn bán', 'kinh doanh', 'trúng số', 'mua nhà'],
};
function topicOf(q) {
  const s = ` ${q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')} `;
  return Object.keys(TOPIC_WORDS).find(k => TOPIC_WORDS[k].some(w => s.includes(` ${w} `))) || 'life';
}
const pickOne = a => a[randInt(a.length)];
const mixed = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Hỏi tuổi: tuổi nào cũng thành "lý do". Ba nhóm 18–22, 23–29, 30 trở lên, mỗi nhóm có sẵn một câu cho từng chủ đề
const AGE_ASK = ['Em năm nay bao nhiêu tuổi rồi?', 'Cho {a} xin cái tuổi nha em.', 'Em sinh năm nhiêu, giờ là mấy tuổi rồi?'];
const AGE = {
  love: ['Đó, tuổi này còn yêu bằng cảm xúc, chưa đủ chín nên mới hay hiểu lầm nhau.', 'Tuổi này là lưng chừng, một bên muốn nghiêm túc, một bên còn muốn bay, nên mới lấn cấn.', 'Tuổi này chín rồi, mà chín quá nên giữ kẽ, không ai chịu xuống nước trước.'],
  work: ['Tuổi này còn nóng, chưa đủ độ chín nên người ta chưa dám giao việc lớn.', 'Tuổi này đang vô vận chuyển mình, đứng yên là thấy bứt rứt liền.', 'Tuổi này kinh nghiệm có rồi, mà vì vậy nên em ngại bắt đầu lại.'],
  study: ['Tuổi này ham vui, đầu óc sáng mà chưa chịu ngồi yên.', 'Tuổi này học mà trong đầu lo chuyện đi làm, nên bị phân tâm.', 'Tuổi này còn đi học là quý lắm, mà gánh nhiều thứ nên hay đuối.'],
  money: ['Tuổi này chưa giữ được tiền đâu, phải qua một lần vấp mới chín.', 'Tuổi này tiền bắt đầu vô mà cũng là tuổi dễ tin người nhất.', 'Tuổi này lộc tới muộn, mà muộn thì mới bền.'],
  life: ['Tuổi này còn non, chuyện gì cũng thấy to, từ từ sẽ chín.', 'Tuổi này là tuổi giao thời, ai cũng chông chênh hết đó.', 'Tuổi này trải đời rồi, nên buồn mà không nói ra.'],
};
// Không phải lần nào hỏi tuổi cũng để nói chín với non: có khi nói hạn, có khi so với bạn bè, có khi hỏi rồi bỏ qua
const AGE_LUCK = ['Tuổi này năm nay dính hạn nhẹ thôi, qua sinh nhật là đỡ.', 'Tuổi này đang vô đoạn chuyển vận, nên chuyện gì cũng hơi xáo trộn.', 'Tuổi này năm nay có quý nhân, mà phải để ý mới thấy.'];
const AGE_PEERS = ['Tuổi này bạn bè ai cũng đang tìm đường, em đừng so với tụi nó.', 'Tuổi này bạn bè lần lượt yên bề, nên em hay lấy mình ra so.', 'Tuổi này người nhà hỏi tới hỏi lui, nên em bị áp lực.'];
const AGE_SKIP = ['Ok em, {a} hỏi để canh năng lượng thôi.', 'Rồi, {a} biết rồi nha, để coi tiếp.', 'Ừ, hỏi cho biết thôi, tuổi không quan trọng đâu.'];
function ageRound(t) {
  const band = randInt(3), ages = [[18, 22], [23, 29], [30, 45]].map(([lo, hi]) => lo + randInt(hi - lo + 1)), other = (band + 1 + randInt(2)) % 3;
  const byAge = list => [list[band], `Nếu đáp ${ages[other]} tuổi thì người bói sẽ nói: “${list[other]}”`];
  const [react, alt] = [() => byAge(AGE[t]), () => byAge(AGE_PEERS), () => [pickOne(AGE_LUCK), 'Câu này nói với tuổi nào cũng được.'], () => [pickOne(AGE_SKIP), '']][randInt(4)]();
  return { q: pickOne(AGE_ASK), a: [[`Dạ em ${ages[band]} tuổi ạ.`, react]], alt, skip: !alt };
}
// Vị trí của lá nói về lúc nào
const TIME = { tq: 'past', gr: 'past', ht: 'now', tt: 'now', tn: 'now', an: 'now', ng: 'now', hs: 'now', dm: 'now', tl: 'next', kq: 'next', lk: 'tip', td: 'next' };
// 4 lượt hỏi, khoảng một nửa số lần có một câu hỏi tuổi. Mỗi lượt còn lại giải một lá, theo thứ tự trải, không lặp lá
function newTalk(q, count) {
  const t = topicOf(q), askAge = randInt(2) === 1;
  const qs = mixed(ASK[t]).slice(0, askAge ? 3 : 4);
  if (askAge) qs.splice(randInt(4), 0, ageRound(t));
  const free = qs.filter(x => !('alt' in x)).length, cards = mixed([...Array(count).keys()]).slice(0, free).sort((a, b) => a - b);
  const base = randInt(12); // xoay vòng cách nói để trong một cuộc không lặp câu
  return qs.map((x, i) => {
    const [ans, react] = pickOne(x.a);
    if ('alt' in x) return { q: x.q, ans, react, alt: x.alt, card: -1 };
    return { q: x.q, ans, tone: react, card: cards.length ? cards.shift() : -1, v: randInt(2), turn: base + i };
  });
}
// Người bói giải lá: nghĩa lá theo chủ đề và thời điểm, rồi so với điều người hỏi vừa kể (chỉ so khi lá nói về hiện tại)
function readCard(x, ds, topic, posKey) {
  const R = (k, list) => fresh('s-' + k, list);
  if (x.card < 0) return R('end', ['Ừ, {a} hiểu rồi. Mấy lá kia {a} nói hết rồi, giữ nguyên ý nha.', 'Rồi, {a} nghe. Bài nói tới đó thôi, {a} không thêm nữa.', 'Ok em, {a} nắm rồi nha.']);
  const d = ds[x.card], c = CARDS[d.c], s = Math.sign(scoreOf(d)), time = TIME[posKey], m = meanOf(d, topic), name = `<b>${c.vi}${d.r ? ' ngược' : ''}</b>`;
  if (time === 'past') return R('past', [`Ừ ừ. Đoạn trước ra ${name}, là hồi đó ${m}.`, `Rồi, nói ngược lại chút nha. Có ${name} nè, lúc đầu ${m}.`, `Ok em. Hồi trước là ${name}, {a} thấy ${m}.`]);
  if (time === 'tip') return R('tip', [`Rồi, khúc này là lời khuyên nha. Ra ${name}: ${m}, em để ý chỗ đó.`, `Ừ. Lá khuyên em là ${name}, tức là ${m}, nên em tính cho kỹ nha.`]);
  if (time === 'next') return R('next', [`Rồi, giờ tới khúc sau nè. Ra ${name}, sắp tới ${m} nha.`, `Ok, coi tiếp. Khúc tới là ${name}, {a} thấy ${m}.`, `Ừ, thời gian tới có ${name} nha, ${m}.`]);
  const match = !x.tone || !s ? R('ok', ['Ừ ha.', 'Rồi, {a} hiểu.', 'Ok em, để {a} coi.', 'Ừ.']) : x.tone === s ? R('yes', ['Đó, {a} nói có sai đâu.', 'Đúng rồi, y như bài luôn.', 'Thấy chưa, khớp nha.']) : R('no', ['Ủa, vậy hả? Bài thì nói khác nha.', 'Khoan, em nói vậy chứ bài đâu có nói vậy.', 'Ờ, mà {a} thấy ngược lại á.']);
  return `${match} ${R('now', [`Hiện giờ ra ${name}, là ${m}.`, `Có ${name} đây, {a} thấy ${m}.`, `${name} nha em, dạo này ${m}.`])}`;
}
