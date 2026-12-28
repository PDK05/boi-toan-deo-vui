// Đoạn hỏi thêm: máy đóng cả người bói lẫn người hỏi. Lời thoại do trang tự viết.
// Mỗi câu: q là người bói hỏi; a là các cặp [người hỏi đáp, người bói xoay theo]. Đáp kiểu nào người bói cũng nói là bài đã báo trước.
const ASK = {
  love: [
    { q: 'Cho mình hỏi chút, hai bạn đang quen nhau hay mới để ý thôi?', a: [
      ['Dạ mới để ý thôi ạ.', 'Đó, mình biết ngay, năng lượng hai bên còn dè chừng lắm.'],
      ['Tụi em quen được một thời gian rồi.', 'Đúng rồi, nên bài mới nặng chuyện cũ vậy đó.'],
      ['Tụi em chia tay rồi ạ.', 'Thấy chưa, từ nãy mình đã cảm được một sợi dây chưa cắt hẳn.']] },
    { q: 'Dạo này người đó có nhắn cho bạn không, hay im im?', a: [
      ['Có nhắn mà trả lời chậm lắm ạ.', 'Chậm là vì trong lòng người ta đang rối, bài báo rõ luôn.'],
      ['Im luôn ạ.', 'Im lặng cũng là một câu trả lời đó bạn.'],
      ['Ngày nào cũng nhắn ạ.', 'Vậy là có để tâm, nhưng để tâm tới đâu thì phải nhìn lá này nè.']] },
    { q: 'Có người thứ ba nào quanh chuyện này không bạn?', a: [
      ['Hình như có ạ.', 'Mình không muốn nói đâu, mà bài cũng hiện một bóng người nữa.'],
      ['Dạ không có.', 'Có thể bạn chưa biết thôi, hoặc người thứ ba ở đây là gia đình, là công việc.'],
      ['Em không chắc nữa.', 'Cái không chắc của bạn chính là trực giác đang nhắc đó.']] },
  ],
  work: [
    { q: 'Bạn đang đi làm hay đang tính chuyển chỗ?', a: [
      ['Em đang làm mà chán quá ạ.', 'Đúng rồi, năng lượng của bạn ở chỗ đó cạn rồi.'],
      ['Em đang tìm việc mới.', 'Hèn gì bài cứ động, không lá nào chịu đứng yên.'],
      ['Em vẫn thấy ổn ạ.', 'Ổn bên ngoài thôi, bên trong bạn đang hỏi mình có nên ở lại không.']] },
    { q: 'Trên chỗ làm có ai làm khó bạn không?', a: [
      ['Có ạ, sếp em.', 'Mình thấy một người có quyền đè lên bạn, đúng người đó luôn.'],
      ['Có một đồng nghiệp ạ.', 'Đó, người cười trước mặt bạn đó, để ý nha.'],
      ['Dạ không, ai cũng tốt.', 'Vậy thì người làm khó bạn lại chính là bạn đó.']] },
    { q: 'Bạn còn giữ lại vì tiền hay vì tiếc công?', a: [
      ['Vì tiền ạ.', 'Mình hiểu, nên bài mới kéo bạn về chuyện thực tế.'],
      ['Tiếc công thôi ạ.', 'Bạn là người nặng tình mà, đi đâu cũng vậy.'],
      ['Cả hai luôn ạ.', 'Bởi vậy trong bài mới có hai luồng kéo nhau.']] },
  ],
  study: [
    { q: 'Bạn ôn tới đâu rồi, nói thật mình nghe nào?', a: [
      ['Em ôn gần xong rồi ạ.', 'Mình cảm được sự cố gắng đó, bài có ghi nhận.'],
      ['Em mới ôn được một nửa.', 'Đúng rồi, bài báo còn một khoảng trống chưa lấp.'],
      ['Em chưa ôn gì hết ạ.', 'Biết ngay mà, nên năng lượng mới lơ lửng vậy.']] },
    { q: 'Có môn nào làm bạn lo nhất không?', a: [
      ['Có một môn em rất sợ ạ.', 'Đó, đúng cái môn mà bài đang chỉ vào.'],
      ['Môn nào em cũng lo.', 'Bạn lo nhiều hơn cần thiết đó, bài thấy hết.'],
      ['Em không lo lắm.', 'Coi chừng, chủ quan cũng là một dạng trở ngại nha.']] },
    { q: 'Người nhà có đặt kỳ vọng vào bạn không?', a: [
      ['Có, nhiều lắm ạ.', 'Mình thấy vai bạn nặng lắm, không phải nặng vì bài vở đâu.'],
      ['Dạ không, tự em thôi.', 'Người ép bạn nhất là chính bạn, mình cảm được liền.'],
      ['Nhà em không nói gì ạ.', 'Không nói mới là áp lực đó.']] },
  ],
  money: [
    { q: 'Bạn đang tính làm ăn gì, hay chỉ hỏi chung thôi?', a: [
      ['Em đang tính buôn bán nhỏ ạ.', 'Đúng rồi, mình thấy có dòng tiền muốn mở ra.'],
      ['Em chỉ đi làm lĩnh lương thôi.', 'Vậy lộc của bạn đi đường chậm mà chắc.'],
      ['Em hỏi chung thôi ạ.', 'Hỏi chung mà ra bộ này là không phải tình cờ đâu.']] },
    { q: 'Dạo này tiền vào rồi có giữ được không?', a: [
      ['Vào bao nhiêu ra bấy nhiêu ạ.', 'Đó, bài báo có chỗ rò, bạn để ý lại nha.'],
      ['Em cũng để dành được chút.', 'Bạn khéo giữ, nhưng coi chừng một khoản bất ngờ.'],
      ['Em đang nợ ạ.', 'Mình thấy cái gánh đó ngay từ lá đầu rồi.']] },
    { q: 'Có ai đang mượn tiền hay rủ bạn góp vốn không?', a: [
      ['Có ạ, một người bạn.', 'Người đó xuất hiện trong bài đó, từ từ hãy gật đầu.'],
      ['Dạ không.', 'Sắp có đó, lúc đó nhớ lời mình nói hôm nay nha.'],
      ['Người nhà em mượn ạ.', 'Bởi vậy bài mới lẫn chuyện tiền với chuyện tình.']] },
  ],
  life: [
    { q: 'Chuyện này kéo dài lâu chưa bạn?', a: [
      ['Lâu rồi ạ, cả năm nay.', 'Đúng rồi, cái mệt này không phải mới hôm qua.'],
      ['Mới gần đây thôi ạ.', 'Mới lộ ra thôi, chứ gốc của nó có từ trước rồi.'],
      ['Em cũng không nhớ nữa.', 'Vì bạn quen chịu đựng nên không đếm nữa đó.']] },
    { q: 'Bạn kể chuyện này với ai chưa?', a: [
      ['Chưa ạ, chị là người đầu tiên.', 'Mình biết, bạn hay giữ trong lòng lắm.'],
      ['Em kể với bạn thân rồi.', 'Kể rồi mà vẫn còn một phần bạn giấu lại, đúng không?'],
      ['Kể mà không ai hiểu ạ.', 'Người như bạn thì ít ai hiểu hết được.']] },
    { q: 'Tối bạn ngủ được không?', a: [
      ['Em hay thức khuya ạ.', 'Đó, đầu bạn không chịu nghỉ, năng lượng báo rõ lắm.'],
      ['Em ngủ bình thường ạ.', 'Ngủ được mà dậy vẫn thấy mệt, bạn để ý coi.'],
      ['Lúc được lúc không ạ.', 'Y như bộ bài này, lúc lên lúc xuống.']] },
  ],
};
// Đoán chủ đề từ câu chữ, chỉ để chọn câu hỏi thêm. Không ảnh hưởng lá bài hay điểm.
const TOPIC_WORDS = {
  love: ['thích', 'yêu', 'crush', 'cưới', 'chồng', 'vợ', 'hẹn hò', 'chia tay', 'người đó', 'người ấy', 'người cũ', 'tình cảm', 'tình duyên', 'độc thân'],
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
// 4 lượt hỏi cho chủ đề cụ thể (3 riêng + 1 chung), 3 lượt cho câu hỏi chung
function newTalk(q, count) {
  const t = topicOf(q), qs = t === 'life' ? mixed(ASK.life) : [...mixed(ASK[t]), pickOne(ASK.life)];
  let order = [];
  while (order.length < qs.length) order = order.concat(mixed([...Array(count).keys()]));
  return qs.map((x, i) => { const [ans, react] = pickOne(x.a); return { q: x.q, ans, react, card: order[i] }; });
}
