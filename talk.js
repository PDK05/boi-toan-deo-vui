// Đoạn hỏi thêm: máy đóng cả người bói lẫn người hỏi. Lời thoại do trang tự viết.
// Mỗi câu: q là người bói hỏi; a là các cặp [người hỏi đáp, người bói xoay theo]. Đáp kiểu nào người bói cũng nói là bài đã báo trước.
const ASK = {
  love: [
    { q: 'Cho {a} hỏi chút, hai đứa đang quen nhau hay mới để ý thôi?', a: [
      ['Dạ mới để ý thôi ạ.', 'Đó, {a} biết ngay, năng lượng hai bên còn dè chừng lắm.'],
      ['Tụi em quen được một thời gian rồi.', 'Đúng rồi, nên bài mới nặng chuyện cũ vậy đó.'],
      ['Tụi em chia tay rồi ạ.', 'Thấy chưa, từ nãy {a} đã cảm được một sợi dây chưa cắt hẳn.']] },
    { q: 'Dạo này người đó có nhắn cho em không, hay im im?', a: [
      ['Có nhắn mà trả lời chậm lắm ạ.', 'Chậm là vì trong lòng người ta đang rối, bài báo rõ luôn.'],
      ['Im luôn ạ.', 'Im lặng cũng là một câu trả lời đó em.'],
      ['Ngày nào cũng nhắn ạ.', 'Vậy là có để tâm, nhưng để tâm tới đâu thì phải nhìn lá này nè.']] },
    { q: 'Có người thứ ba nào quanh chuyện này không em?', a: [
      ['Hình như có ạ.', '{a} không muốn nói đâu, mà bài cũng hiện một bóng người nữa.'],
      ['Dạ không có.', 'Có thể em chưa biết thôi, hoặc người thứ ba ở đây là gia đình, là công việc.'],
      ['Em không chắc nữa.', 'Cái không chắc của em chính là trực giác đang nhắc đó.']] },
    { q: 'Người ta lớn hơn hay nhỏ hơn em?', a: [
      ['Lớn hơn em mấy tuổi ạ.', 'Đó, lớn hơn nên hay coi em là con nít, có chuyện gì cũng giấu.'],
      ['Nhỏ hơn em ạ.', 'Nhỏ hơn thì chưa đủ chín, em phải là người chờ thôi.'],
      ['Bằng tuổi ạ.', 'Bằng tuổi thì hay hơn thua, không ai nhịn ai.']] },
  ],
  work: [
    { q: 'Em đang đi làm hay đang tính chuyển chỗ?', a: [
      ['Em đang làm mà chán quá ạ.', 'Đúng rồi, năng lượng của em ở chỗ đó cạn rồi.'],
      ['Em đang tìm việc mới.', 'Hèn gì bài cứ động, không lá nào chịu đứng yên.'],
      ['Em vẫn thấy ổn ạ.', 'Ổn bên ngoài thôi, bên trong em đang hỏi có nên ở lại không.']] },
    { q: 'Trên chỗ làm có ai làm khó em không?', a: [
      ['Có ạ, sếp em.', '{a} thấy một người có quyền đè lên em, đúng người đó luôn.'],
      ['Có một đồng nghiệp ạ.', 'Đó, người cười trước mặt em đó, để ý nha.'],
      ['Dạ không, ai cũng tốt.', 'Vậy thì người làm khó em lại chính là em đó.']] },
    { q: 'Em còn giữ lại vì tiền hay vì tiếc công?', a: [
      ['Vì tiền ạ.', '{a} hiểu, nên bài mới kéo em về chuyện thực tế.'],
      ['Tiếc công thôi ạ.', 'Em là người nặng tình mà, đi đâu cũng vậy.'],
      ['Cả hai luôn ạ.', 'Bởi vậy trong bài mới có hai luồng kéo nhau.']] },
  ],
  study: [
    { q: 'Em ôn tới đâu rồi, nói thật {a} nghe nào?', a: [
      ['Em ôn gần xong rồi ạ.', '{a} cảm được sự cố gắng đó, bài có ghi nhận.'],
      ['Em mới ôn được một nửa.', 'Đúng rồi, bài báo còn một khoảng trống chưa lấp.'],
      ['Em chưa ôn gì hết ạ.', 'Biết ngay mà, nên năng lượng mới lơ lửng vậy.']] },
    { q: 'Có môn nào làm em lo nhất không?', a: [
      ['Có một môn em rất sợ ạ.', 'Đó, đúng cái môn mà bài đang chỉ vào.'],
      ['Môn nào em cũng lo.', 'Em lo nhiều hơn cần thiết đó, bài thấy hết.'],
      ['Em không lo lắm.', 'Coi chừng, chủ quan cũng là một dạng trở ngại nha.']] },
    { q: 'Người nhà có đặt kỳ vọng vào em không?', a: [
      ['Có, nhiều lắm ạ.', '{a} thấy vai em nặng lắm, không phải nặng vì bài vở đâu.'],
      ['Dạ không, tự em thôi.', 'Người ép em nhất là chính em, {a} cảm được liền.'],
      ['Nhà em không nói gì ạ.', 'Không nói mới là áp lực đó.']] },
  ],
  money: [
    { q: 'Em đang tính làm ăn gì, hay chỉ hỏi chung thôi?', a: [
      ['Em đang tính buôn bán nhỏ ạ.', 'Đúng rồi, {a} thấy có dòng tiền muốn mở ra.'],
      ['Em chỉ đi làm lĩnh lương thôi.', 'Vậy lộc của em đi đường chậm mà chắc.'],
      ['Em hỏi chung thôi ạ.', 'Hỏi chung mà ra bộ này là không phải tình cờ đâu.']] },
    { q: 'Dạo này tiền vào rồi có giữ được không?', a: [
      ['Vào bao nhiêu ra bấy nhiêu ạ.', 'Đó, bài báo có chỗ rò, em để ý lại nha.'],
      ['Em cũng để dành được chút.', 'Em khéo giữ, nhưng coi chừng một khoản bất ngờ.'],
      ['Em đang nợ ạ.', '{a} thấy cái gánh đó ngay từ lá đầu rồi.']] },
    { q: 'Có ai đang mượn tiền hay rủ em góp vốn không?', a: [
      ['Có ạ, một người bạn.', 'Người đó xuất hiện trong bài đó, từ từ hãy gật đầu.'],
      ['Dạ không.', 'Sắp có đó, lúc đó nhớ lời {a} nói hôm nay nha.'],
      ['Người nhà em mượn ạ.', 'Bởi vậy bài mới lẫn chuyện tiền với chuyện tình.']] },
  ],
  life: [
    { q: 'Chuyện này kéo dài lâu chưa em?', a: [
      ['Lâu rồi ạ, cả năm nay.', 'Đúng rồi, cái mệt này không phải mới hôm qua.'],
      ['Mới gần đây thôi ạ.', 'Mới lộ ra thôi, chứ gốc của nó có từ trước rồi.'],
      ['Em cũng không nhớ nữa.', 'Vì em quen chịu đựng nên không đếm nữa đó.']] },
    { q: 'Em kể chuyện này với ai chưa?', a: [
      ['Chưa ạ, giờ em mới kể.', '{a} biết, em hay giữ trong lòng lắm.'],
      ['Em kể với bạn thân rồi.', 'Kể rồi mà vẫn còn một phần em giấu lại, đúng không?'],
      ['Kể mà không ai hiểu ạ.', 'Người như em thì ít ai hiểu hết được.']] },
    { q: 'Tối em ngủ được không?', a: [
      ['Em hay thức khuya ạ.', 'Đó, đầu em không chịu nghỉ, năng lượng báo rõ lắm.'],
      ['Em ngủ bình thường ạ.', 'Ngủ được mà dậy vẫn thấy mệt, em để ý coi.'],
      ['Lúc được lúc không ạ.', 'Y như bộ bài này, lúc lên lúc xuống.']] },
    { q: 'Gần đây có ai mới bước vô cuộc sống của em không?', a: [
      ['Có một người mới quen ạ.', 'Đó, người này vô không phải để đi ngang đâu.'],
      ['Dạ không có ai.', 'Chưa có thôi, chứ cửa đang hé rồi.'],
      ['Có người cũ quay lại ạ.', 'Biết ngay, nên nãy giờ {a} cứ thấy chuyện cũ.']] },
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
// 4 lượt hỏi. Khoảng một nửa số lần có một câu hỏi tuổi. Lá bài cũng chỉ được viện dẫn trong khoảng một nửa số lượt
function newTalk(q, count) {
  const t = topicOf(q), askAge = randInt(2) === 1;
  let qs = mixed(ASK[t]).slice(0, askAge ? 3 : 4);
  if (qs.length < 4 - askAge) qs = mixed([...qs, pickOne(ASK.life)]);
  if (askAge) qs.splice(randInt(4), 0, ageRound(t));
  let order = [];
  while (order.length < qs.length) order = order.concat(mixed([...Array(count).keys()]));
  return qs.map((x, i) => { const [ans, react] = pickOne(x.a); return { q: x.q, ans, react, alt: x.alt, card: x.skip || randInt(2) ? -1 : order[i] }; });
}
