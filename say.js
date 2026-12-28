// Nghĩa từng lá theo Waite, viết lại bằng giọng nói để ghép sau chữ "kiểu ...". Mỗi dòng: id | xuôi | ngược
const SAY = Object.fromEntries(`
m00|hứng lên là làm, vui quá hóa dại|lơ đãng, bỏ mặc, không để tâm
m01|khéo thì có khéo mà chung quanh cũng lắm bẫy|đầu óc rối bời, dễ mang tiếng
m02|còn giấu giếm, chưa chịu lộ ra|biết có chút xíu mà tưởng mình rành
m03|đang sinh sôi, nở ra, mà vẫn còn chỗ khuất|chuyện rối được gỡ, sáng ra từ từ
m04|vững như bàn thạch, có người lớn che cho|tốt bụng mà còn non tay, hay bị cản
m05|có sự gắn bó đàng hoàng, mà cũng hơi bị buộc|hòa thuận, hiểu ý nhau, tội cái dễ mềm lòng
m06|hút nhau, thương nhau, qua được thử thách|tính sai một bước là lỡ làng
m07|vừa thắng vừa mệt, được cái này lại vướng cái kia|cãi qua cãi lại rồi mình là người thua
m08|có gan, có sức, làm là tới|hoặc gồng quá, hoặc đuối luôn
m09|phải dè chừng, coi chừng có người không thật|sợ đủ thứ nên giấu luôn trong bụng
m10|bánh xe quay trúng mình, vận đang lên|cái gì cũng nhiều lên, nhiều tới dư
m11|ai đúng thì được, công bằng sòng phẳng|bị xét nét, thiên vị, vướng giấy tờ
m12|chịu thiệt một đoạn rồi sáng ra|ai cũng lo phần mình, bị đám đông kéo
m13|một chuyện tới hồi kết, phải buông|đứng im một chỗ, hết muốn hy vọng
m14|từ từ, vừa phải, khéo dàn xếp|mỗi người kéo một hướng, không khớp nhau
m15|bị cuốn mạnh lắm, khó mà cưỡng lại|yếu lòng rồi nhắm mắt làm đại
m16|đùng một cái đổ xuống, không ai kịp đỡ|vẫn lung lay, mà nhẹ hơn, thấy ngộp
m17|một bên là mất mát, một bên là hy vọng|chảnh ngoài mặt mà trong bụng bất lực
m18|mờ mờ, có người giấu, có chuyện lừa nhau|lúc vầy lúc khác, có giấu mà giấu chuyện nhỏ
m19|vui thiệt, sáng thiệt, mãn nguyện|cũng vui, mà vui nho nhỏ thôi
m20|sắp có đổi thay lớn, được mất đều có|nhát, cứ chần chừ không dám quyết
m21|xong xuôi, được đền đáp, có khi đi xa|đứng yên hoài, không nhúc nhích
w01|vừa nhen lên một cái mới, có lửa|đang xuống, vui cũng không trọn
w02|có của mà không vui, đứng nhìn xa xa|bất ngờ, vừa mê vừa sợ
w03|thuyền ra khơi rồi, có người góp sức|khúc khổ sắp hết, thở được rồi
w04|về được tới nhà, êm ấm|vẫn êm ấm, sung túc như thường
w05|chen nhau, giành nhau, mệt mà cũng có lộc|cãi cọ, chơi xấu nhau
w06|thắng, có tin vui, đúng cái mình mong|cứ chờ hoài, sợ bị quay lưng
w07|một mình chọi mấy người mà mình ở thế trên|rối, lo, tính tới tính lui
w08|chạy nhanh lắm, tin tới ào ào|ghen tuông, nói qua nói lại đau lòng
w09|bị đụng cũng không ngán, mà hơi bị kéo dài|đi đâu cũng vướng, xui liên tục
w10|vác nặng quá, vác luôn phần của người ta|đụng đâu khó đó, có người bày trò
w11|có người thật lòng, hoặc có tin nhắn tới|tin không vui, người ta thì lừng khừng
w12|có người đi, có người đổi chỗ|đứt ngang, mỗi người một ngả
w13|có người dễ thương, đàng hoàng, thương mình|tốt mà hay ghen, có khi không thật
w14|có người chững chạc, thật thà đứng bên mình|nghiêm quá mà thiệt ra bụng tốt
c01|lòng đầy ắp, vui từ trong ra|ngoài nói thương mà trong lòng đổi ý
c02|hai bên cùng thương, cùng muốn|thích thì có mà ghen với đòi hỏi nhiều hơn
c03|xong chuyện rồi ăn mừng, lành lại hết|xong nhanh, mà coi chừng vui quá đà
c04|ngán, người ta đưa tới mà không thèm nhìn|có cái mới tới, có người mới
c05|đổ mất ba ly mà còn hai ly sau lưng|có người trở về, có tin, mà chưa chắc như ý
c06|nhớ chuyện cũ, vui mà là vui hồi xưa|sắp có cái mới, sắp tới nơi rồi
c07|toàn mơ đẹp, cầm lên thì không có gì|biết mình muốn gì, quyết làm tới
c08|bỏ lại sau lưng, chuyện tưởng lớn mà nhỏ xíu|vui lớn, tiệc tùng rộn ràng
c09|được như ý, no đủ, hài lòng|thật thà, thoải mái, còn sót vài chỗ
c10|yên lòng, đủ đầy, có người thương|ngoài êm mà trong giận dữ lắm
c11|có người nhỏ nhẹ muốn giúp, có tin nhắn|dụ ngọt, nghe thì hay
c12|có người tới, có lời mời|lời ngọt mà lòng không thật, coi chừng
c13|có người tận tụy, thương mình thiệt|nhìn thì hiền mà khó tin hết được
c14|có người chín chắn, chịu giúp|người này hai mặt, dính vô là thiệt
s01|thắng, mà thắng kiểu quá tay|mạnh quá thành ra hư chuyện
s02|hai bên giữ hòa khí, mà bằng mặt chưa chắc bằng lòng|nói một đằng làm một nẻo
s03|rách một đường trong tim, xa nhau|đầu óc rối, mất mát, lạc hướng
s04|rút về một góc, ở một mình|biết giữ mình, tính toán cẩn thận
s05|mất mặt, mất luôn cả phần mình|vẫn là mất, còn thêm buồn
s06|đang trên đường, đi qua chỗ khác|nói ra được, có khi là tỏ tình
s07|có tính toán, có hy vọng, mà dễ hụt|có lời khuyên tốt lẫn lời đồn, phải lọc
s08|bị trói tay, tin xấu dồn tới|bồn chồn, có chuyện ngoài dự tính
s09|nằm không ngủ được, thất vọng ê chề|nghi ngờ, xấu hổ, sợ mà có lý do
s10|chạm đáy, đau, khóc hết nước mắt|đỡ rồi, có lợi mà không giữ được lâu
s11|rình rình, dò xét, chưa nói ra|bị soi mói mà mình chưa kịp chuẩn bị
s12|giỏi mà hung, lao vô là có đụng|hấp tấp, chưa đủ sức mà làm
s13|buồn, trống vắng, xa cách|cay nghiệt, nói ra là đau
s14|có người nắm quyền, nói chuyện bằng lý|lạnh, ác miệng, không giữ lời
p01|được đặt vô tay một món, vừa vui vừa có tiền|có tiền mà tiền đó chưa chắc làm mình vui
p02|vừa giỡn vừa rối, hai tay hai việc|cười mà cười gượng
p03|có tay nghề, được người ta nể|làm lơ mơ, ra kết quả tầm tầm
p04|có của mà ôm khư khư|bị kẹt, bị trễ, có người cản
p05|thiếu trước hụt sau, đứng ngoài trời lạnh|lộn xộn, đổ bể, không ai nghe ai
p06|có người cho, có phần liền trước mắt|tham, ganh, tưởng có mà không có
p07|lúc nói tiền lúc nói cãi, bài này nó trái ngược lắm|lo chuyện tiền, nhất là tiền cho mượn
p08|cặm cụi làm, tay nghề đang lên|muốn nhiều mà hụt, khéo mà khéo lách
p09|an toàn, tự mình có, chắc chắn|bị gạt, tính rồi đổ bể
p10|có của, có nhà, chuyện gia đình đủ đầy|may rủi, dễ mất, như đánh bạc
p11|chăm, ham học, có tin tới|xài hoang, tin tới không vui
p12|có trách nhiệm, ngay thẳng, làm được việc|ì ra, nản, không muốn làm
p13|sung túc, rộng rãi, thoải mái|nghi kỵ, thấp thỏm, sợ mất
p14|giỏi làm ăn, có bản lĩnh, thành công|có tật xấu kéo xuống, coi chừng nguy
`.trim().split('\n').map(l => { const [id, u, r] = l.split('|'); return [id, [u, r]]; }));
const sayOf = d => SAY[CARDS[d.c].id][d.r];
