// Nghĩa từng lá theo Waite, áp vào từng chủ đề. Mỗi dòng: lá + u (xuôi) / r (ngược) | tình cảm | công việc | thi cử | tiền bạc | chuyện chung
// Câu không gắn thời gian, để ghép sau "lúc đầu", "dạo này", "sắp tới".
const MEANS = Object.fromEntries(`
m00u|yêu theo cảm hứng, thích là lao vào chứ không nghĩ|em làm theo hứng, chưa tính kỹ|em học theo hứng, vui thì học không vui thì bỏ|em tiêu theo cảm hứng, thích là mua|em hơi bốc đồng, làm trước nghĩ sau
m00r|có người thờ ơ, không để tâm mấy|em làm cho có, dễ sót việc|em lơ là, bỏ trống nhiều phần|em không để ý tiền nong, mất lúc nào không hay|em buông xuôi hơi nhiều
m01u|có sức hút đấy, nhưng cũng có người khéo miệng quá|em có năng lực, nhưng chỗ làm cũng lắm bẫy|em sáng dạ, nhưng dễ chủ quan|em biết xoay tiền, nhưng coi chừng bị gài|em xoay xở được, nhưng xung quanh không phải ai cũng tốt
m01r|có người nói mà không thật lòng|em dễ mang tiếng vì chuyện không đáng|đầu óc em rối, học không vào|tính toán bị sai, dễ hụt tiền|tâm trí em bất an, nghĩ gì cũng rối
m02u|còn chuyện chưa nói ra với nhau|có thông tin em chưa được biết|em âm thầm học, chưa ai biết sức em|có khoản chưa rõ ràng, phải hỏi lại|có chuyện chưa lộ ra, em cứ từ từ
m02r|hai người tưởng hiểu nhau mà chưa hiểu|em mới nắm bề mặt của công việc|em học lướt, chưa hiểu sâu|em tưởng mình rành chuyện tiền mà chưa rành|em mới biết một nửa câu chuyện
m03u|tình cảm có nảy nở, dù vẫn còn chút nghi ngờ|việc có tiến triển nếu em chủ động|em tiến bộ dần, chỗ nào khó vẫn còn khó|tiền có sinh ra thêm, nhưng chậm|mọi thứ đang nảy nở, dù còn chỗ chưa rõ
m03r|hiểu lầm được gỡ ra, nói chuyện dễ hơn|chuyện rối ở chỗ làm được gỡ dần|phần khó tự nhiên em lại hiểu ra|khoản rối được làm rõ|chuyện rối được gỡ dần
m04u|có người đủ chín chắn để em dựa vào|em có chỗ đứng, có người trên đỡ|em có kỷ luật, học đâu chắc đấy|tiền bạc vững, có kế hoạch|em có chỗ dựa vững
m04r|người ta tốt nhưng chưa đủ trưởng thành|sếp dễ tính nhưng không quyết được gì|em có cố nhưng chưa có nề nếp|có người giúp tiền nhưng không đều|có người thương em nhưng chưa giúp được nhiều
m05u|có sự gắn kết nghiêm túc, kèm chút ràng buộc|có người đi trước chỉ dẫn, đổi lại phải theo khuôn|có thầy cô kèm thì em lên nhanh|tiền gắn với người khác, có lợi mà cũng có ràng buộc|có người để em hỏi ý kiến
m05r|hai bên hòa thuận, chỉ là dễ nhường quá|mọi người hợp nhau, nhưng em hay cả nể|học nhóm thì em học tốt hơn|em hòa thuận với người ta nên được giúp, nhưng dễ mềm lòng|quan hệ xung quanh êm, chỉ là em dễ mềm lòng
m06u|có sức hút từ hai phía, vượt qua được thử thách|em gặp đúng việc mình thích|em có hứng thật với cái mình học|em chọn đúng chỗ để bỏ tiền|em gặp đúng người, đúng chuyện
m06r|hai người lệch nhau, dễ lỡ làng|em chọn chưa đúng chỗ|cách học chưa hợp với em|quyết định tiền bạc hơi dại|lựa chọn chưa ổn, dễ hỏng việc
m07u|có tiến tới, nhưng vừa đi vừa cãi|em thắng được việc này nhưng khá mệt|em vượt qua được, nhưng phải gồng|em kiếm được, nhưng phải giành giật|em tiến được, nhưng lắm va chạm
m07r|cãi nhau nhiều, không ai chịu nhường|em bị thua thiệt trong một chuyện tranh chấp|em bị đuối so với đề|tiền dính tới tranh cãi|em vướng vào chuyện cãi cọ
m08u|hai người đủ kiên nhẫn để đi cùng nhau|em đủ sức gánh việc lớn|em bền sức, làm được bài khó|em giữ được tiền, có bản lĩnh|em mạnh hơn em nghĩ
m08r|một người lấn át, một người chịu đựng|em bị ép, hoặc là em đuối rồi|em mất tự tin, học yếu đi|em không giữ được mình, tiêu quá tay|em đang đuối sức
m09u|phải dè chừng, có người không thật|có người ngoài mặt tốt nhưng sau lưng khác|em học một mình, mà coi chừng tài liệu sai|cẩn thận người rủ em bỏ tiền|em nên cẩn thận, có người giả dối
m09r|có người sợ nên giấu cảm xúc|em sợ sai nên không dám làm|em sợ quá nên học không vào|em giữ tiền vì sợ, không dám làm gì|em lo xa quá nên giấu hết trong lòng
m10u|duyên đang tới, tình cảm lên|em gặp thời, dễ được cất nhắc|em gặp may, trúng phần đã học|vận tiền lên|vận của em đang lên
m10r|tình cảm nhiều hơn trước|việc tới nhiều, có khi nhiều quá|em học được nhiều, chỉ là hơi tham|tiền vào nhiều hơn, tiêu cũng nhiều hơn|cái gì cũng nhiều lên
m11u|hai bên sòng phẳng, thật lòng với nhau|em làm tới đâu được công nhận tới đó|em bỏ công bao nhiêu được bấy nhiêu|tiền nong rõ ràng, phần em là của em|em xứng đáng thì em được
m11r|có người hay xét nét, chấp nhặt|em bị đánh giá không công bằng|em bị chấm hơi chặt|vướng giấy tờ, thủ tục|em bị soi xét hơi nhiều
m12u|phải hy sinh một chút mới hiểu nhau|em phải chịu thiệt trước rồi mới được việc|em phải bỏ bớt cuộc vui để học|em phải nhịn một khoản để được khoản khác|em chịu khó một đoạn rồi sẽ sáng ra
m12r|có người chỉ nghĩ cho mình|ai cũng lo phần người nấy|em học theo số đông chứ không theo mình|có người chỉ tính phần lợi của họ|em bị cuốn theo người khác
m13u|có một đoạn tình cảm phải khép lại|một việc phải dừng lại|cách học cũ phải bỏ|có một khoản mất hẳn|có một chuyện phải kết thúc
m13r|tình cảm nguội, không ai muốn nhúc nhích|công việc ì ra, hết động lực|em chán, không muốn mở sách|tiền đứng im, không có lối ra|em mất hy vọng, cứ đứng yên
m14u|hai người biết nhường nhau vừa đủ|em cân được việc, không vội|em học đều, mỗi ngày một ít|em chi tiêu có chừng mực|em biết giữ cân bằng
m14r|hai người không cùng nhịp|mỗi người trong chỗ làm kéo một hướng|em ôm nhiều môn quá nên không khớp|nhiều khoản chọi nhau|nhiều chuyện kéo em về nhiều phía
m15u|bị cuốn vào nhau, khó dứt|em bị việc cuốn đi, khó dừng|em bị thứ khác cuốn mất giờ học|em bị cuốn vào chuyện tiền|có thứ gì đó cuốn em rất mạnh
m15r|yếu lòng nên bỏ qua cả điều sai|em nhắm mắt làm dù biết không ổn|em không cưỡng lại được mấy thứ gây xao nhãng|em tiêu dù biết không nên|em yếu lòng, thấy sai vẫn làm
m16u|có chuyện vỡ lở, hai bên đều sốc|có biến động đột ngột ở chỗ làm|có cú sốc điểm số|có khoản mất bất ngờ|có chuyện đổ xuống bất ngờ
m16r|vẫn còn lung lay, nhưng nhẹ hơn|không khí chỗ làm ngột ngạt|áp lực vẫn còn, chỉ là đỡ hơn|vẫn còn chật vật, nhưng bớt rồi|vẫn còn ngột ngạt, nhưng nhẹ hơn
m17u|vừa có mất mát vừa có hy vọng|cơ hội này đi thì cơ hội khác tới|em hụt chỗ này nhưng còn chỗ khác|mất một khoản nhưng còn đường khác|em mất cái này nhưng vẫn còn hy vọng
m17r|có người kiêu quá nên không chịu nói|em ngại nhờ ai, rồi không xoay được|em ngại hỏi nên bị kẹt|em sĩ diện nên khó xoay tiền|em tỏ ra ổn nhưng không làm được gì
m18u|có chuyện giấu nhau|có người nói không thật về em|em hiểu sai mà không biết|có chỗ mập mờ, dễ bị lừa|có chuyện mờ ám em chưa thấy
m18r|lúc thế này lúc thế khác, chưa ổn định|việc thay đổi liên tục|em lúc hiểu lúc không|tiền lên xuống thất thường|mọi thứ chưa ổn định
m19u|hai bên vui, thoải mái với nhau|em làm việc vui, có kết quả|em học vui, điểm tốt|tiền bạc thoải mái|em đang vui thật
m19r|vẫn vui, chỉ là ít hơn trước|vẫn ổn, chỉ là không nổi bật|vẫn khá, chỉ là chưa cao như mong|vẫn đủ, chỉ là không dư nhiều|vẫn vui, chỉ là nho nhỏ thôi
m20u|mối quan hệ này chuyển sang một đoạn khác|em đổi vị trí, được hay mất chưa biết|có kết quả rõ ràng, chưa biết nghiêng bên nào|có thay đổi lớn về tiền, được mất đều có|có một thay đổi lớn
m20r|không ai dám nói trước|em chần chừ, không dám quyết|em nhát, không dám nhận sức mình|em do dự nên lỡ dịp|em cứ chần chừ mãi
m21u|tình cảm đi tới nơi tới chốn|em hoàn thành được việc, có khi được đi xa|em xong được mục tiêu|em được đền đáp xứng đáng|em làm xong chuyện mình muốn
m21r|cứ đứng yên một chỗ, không tiến không lùi|em làm mãi một chỗ, không lên|em học mãi một mức|tiền đứng một mức|mọi thứ đứng yên một chỗ
w01u|có cảm xúc mới nhen lên|có một việc mới bắt đầu|em bắt đầu lại có hứng học|có một nguồn tiền mới|có một chuyện mới bắt đầu
w01r|cảm xúc xuống, vui cũng không trọn|việc mới bị hụt|hứng học tắt nhanh|nguồn tiền bị hụt|em mất lửa
w02u|ở cạnh nhau mà mỗi người một ý|em có vị trí nhưng không vui|em học được nhưng thấy nặng nề|em có tiền nhưng không thấy vui|em có đủ mà vẫn thấy thiếu
w02r|có chuyện bất ngờ, vừa thích vừa sợ|có tin bất ngờ ở chỗ làm|đề làm em bất ngờ|có khoản ngoài dự tính|có chuyện làm em bất ngờ
w03u|hai bên cùng vun vào|có người hợp sức với em, việc chạy tốt|em học có bài bản, có người giúp|làm ăn có người hợp tác, tiền về|em có người góp sức
w03r|hết giận, đỡ mệt rồi|đoạn khó ở chỗ làm sắp qua|phần khó nhất đã qua|đoạn thiếu tiền sắp qua|khó khăn vơi đi
w04u|ở cạnh nhau thấy yên, tính được chuyện lâu dài|chỗ làm êm, hợp với em|em học trong tâm thế thoải mái|tiền bạc yên ổn|cuộc sống êm
w04r|vẫn yên ấm như thường|công việc vẫn đều và tốt|việc học vẫn thuận|tiền vẫn ổn, có phần tăng|mọi thứ vẫn êm
w05u|có người khác cũng để ý, phải cạnh tranh|chỗ làm cạnh tranh nhiều|em phải đua với nhiều người giỏi|em phải giành mới có|em đang phải tranh đua
w05r|cãi nhau vì chuyện nhỏ|có người chơi xấu ở chỗ làm|em bị phân tâm vì cãi cọ|tiền dính tới cãi cọ|có chuyện cãi cọ
w06u|có tin vui, đúng điều em mong|em được công nhận|em đạt được điểm mình muốn|có tin vui về tiền|em có tin vui
w06r|em phải chờ, trong lòng lo bị quay lưng|kết quả bị hoãn, em lo có người phá|em lo quá, kết quả lại về chậm|tiền về chậm|em phải chờ mà không biết tới bao giờ
w07u|nhiều người nói ra nói vào nhưng em vẫn giữ được|em bị nhiều phía ép nhưng vẫn ở thế trên|nhiều bài khó nhưng em làm được|cạnh tranh nhiều nhưng em vẫn có phần|em bị nhiều phía ép mà vẫn trụ được
w07r|em cứ phân vân rồi tự lo|em rối, chưa biết nên làm gì trước|em lo nhiều quá nên rối|em lo tiền, tính tới tính lui|em bối rối, khó quyết
w08u|tin nhắn tới nhiều, tiến nhanh|việc chạy nhanh|em học vào nhanh|tiền về nhanh|mọi thứ chuyển nhanh
w08r|ghen tuông, nói qua nói lại làm nhau buồn|nội bộ lục đục|em học trong lúc lòng không yên|cãi nhau vì tiền|em cắn rứt vì một chuyện đã nói
w09u|bị cản nhưng vẫn giữ nhau, chỉ là chậm|em trụ được, dù việc bị kéo dài|em vẫn theo được, dù hơi chậm|tiền về chậm nhưng vẫn giữ được|em vẫn đứng vững, dù chuyện bị kéo dài
w09r|gặp nhiều trở ngại|việc nào cũng vướng|em hụt nhiều phần một lúc|khó khăn dồn tới|trở ngại nhiều
w10u|một người gánh hết phần của hai người|em ôm quá nhiều việc|bài vở nặng quá sức|tiền có nhưng áp lực lắm|em gánh nhiều thứ quá
w10r|có người thêm chuyện vào giữa|có người bày trò ở chỗ làm|đụng phần nào cũng thấy khó|chuyện tiền có uẩn khúc|đụng đâu cũng khó
w11u|có người thật lòng với em|có tin tốt, có người nói giúp em|có người chỉ bài tận tình|có tin về một khoản tiền|có người tốt với em
w11r|người ta lừng khừng, chưa quyết|tin không vui, sếp thì chưa quyết|em phân vân nên học không tới|tin tiền bạc không vui|em nhận tin không vui
w12u|có người đi xa hoặc rời đi|em đổi chỗ làm|em đổi chỗ học, đổi cách học|tiền chi cho việc đi lại, chuyển chỗ|em chuyển chỗ, hoặc có người đi
w12r|liên lạc bị đứt quãng|việc bị ngắt giữa chừng|em học bị ngắt quãng|nguồn tiền bị ngắt|có mối quan hệ bị đứt
w13u|người ta ấm áp, thương em|có người đáng tin ủng hộ em|em tự tin, có người động viên|làm ăn khá, có người giúp|có người quý mến em
w13r|người ta tốt nhưng hay ghen|đồng nghiệp tốt nhưng hay so đo|em học được nhưng hay so với bạn|có người giúp tiền nhưng có điều kiện|có người tốt với em nhưng cũng hay ganh
w14u|người ta thật thà, đàng hoàng|có người trên thẳng thắn, tốt với em|có người đi trước kèm em|có người lớn giúp, có khi là phần thừa hưởng|có người đàng hoàng đứng bên em
w14r|người ta nghiêm nhưng thật lòng|sếp khó nhưng công bằng|thầy cô nghiêm nhưng muốn tốt cho em|em chi tiêu chặt, hơi khắc khổ nhưng được việc|có người nghiêm với em nhưng ý tốt
c01u|tình cảm đầy, thật lòng|em làm việc bằng cả cái tâm|em học vì thích thật|em đủ đầy|em thấy lòng nhẹ và vui
c01r|ngoài miệng nói thương nhưng trong lòng đổi ý|chỗ làm nói một đằng làm một nẻo|em nói quyết tâm nhưng chưa thật|tiền không ổn định|lòng người thay đổi
c02u|hai bên cùng có tình cảm với nhau|em hợp với người làm cùng|em có bạn học hợp|có người hợp tác tốt|em có người hiểu mình
c02r|thích thì có, nhưng ghen và đòi hỏi nhiều|đồng nghiệp ganh nhau|em học vì hơn thua|em ham quá nên dễ sai|em muốn nhiều quá nên không vui
c03u|hai bên vui, chuyện cũ lành lại|việc xong đẹp, cả nhóm vui|em có kết quả đáng ăn mừng|tiền đủ để thoải mái|có chuyện đáng ăn mừng
c03r|tiến nhanh, chỉ là hơi vội|việc xong nhanh, nhưng hơi ẩu|em học nhanh, nhưng ham vui|kiếm được, nhưng tiêu cho cuộc vui|chuyện xong nhanh, em đừng quá đà
c04u|có người chán, không để ý tới lòng tốt của nhau|em chán việc, có lời mời cũng không buồn xem|em chán học|em không hài lòng với phần mình có|em chán, không thấy cái tốt trước mặt
c04r|có người mới, hoặc có cách mới để bắt đầu|có việc mới để học hỏi|có cách học mới hợp hơn|có mối làm ăn mới|có điều mới mẻ tới
c05u|có tổn thương, nhưng chưa phải hết tình|có thất vọng, nhưng chưa mất hết|điểm không như mong, nhưng chưa phải hết cơ hội|mất một phần, vẫn còn một phần|em mất một thứ, nhưng vẫn còn thứ khác
c05r|người cũ liên lạc lại, nhưng chưa chắc đi tới đâu|có mối cũ quay lại, kế hoạch thì chưa chắc|có tin về việc học, mà dự tính dễ sai|có khoản cũ quay lại, chưa chắc đủ|có người cũ quay lại
c06u|tình cảm đẹp nhờ kỷ niệm|em hợp với chỗ cũ, người cũ|kiến thức cũ giúp được em|có khoản từ trước để lại|em vui khi nhớ chuyện cũ
c06r|sắp sang một đoạn mới của tình cảm|có hướng mới mở ra|em bắt đầu lại được|có khoản sắp tới|sắp có đổi mới
c07u|em mơ về người ta nhiều hơn những gì đang có|dự tính đẹp nhưng chưa có gì chắc|em tính nhiều hơn làm|lời hứa tiền bạc chưa chắc có thật|em mơ nhiều, chưa có gì trong tay
c07r|em biết rõ mình muốn gì ở người ta|em quyết tâm theo hướng này|em có mục tiêu rõ|em có kế hoạch tiền rõ ràng|em biết mình muốn gì
c08u|tình cảm nhạt dần, hoặc không nặng như em nghĩ|việc này bớt quan trọng với em|chuyện em lo không lớn như em nghĩ|khoản này không đáng kể như em nghĩ|chuyện này đang lắng xuống
c08r|hai bên rất vui bên nhau|em có niềm vui lớn trong việc|em có kết quả rất vui|có dịp vui về tiền|có niềm vui lớn
c09u|em được như ý|em hài lòng với việc mình làm|em đạt điều mình muốn|tiền bạc dư dả|em được như ý
c09r|hai bên thật lòng, dù còn vài thiếu sót|em làm việc thoải mái, còn vài lỗi nhỏ|em học thật, còn sai vặt|tiền minh bạch, còn vài chỗ sót|em sống thật với mình, dù chưa hoàn hảo
c10u|tình cảm trọn vẹn, tính được chuyện gia đình|em có nơi làm việc như gia đình|em được gia đình ủng hộ, học yên tâm|nhà cửa đủ đầy|em yên lòng, có người thương
c10r|ngoài mặt êm nhưng trong lòng giận|chỗ làm bằng mặt không bằng lòng|em tỏ ra ổn nhưng rất bực|trong nhà giận nhau vì tiền|bề ngoài yên nhưng bên trong căng
c11u|có người nhẹ nhàng quan tâm em|có người sẵn lòng giúp việc|em chăm, chịu suy nghĩ|có tin nhắn về chuyện làm ăn|có người muốn giúp em
c11r|người ta nói ngọt nhưng chưa thật|có người lấy lòng để nhờ việc|em bị thứ vui dụ mất giờ học|có lời dụ bỏ tiền|có lời ngon ngọt chưa thật
c12u|có người ngỏ lời|có lời mời làm việc|có cơ hội học mới|có lời đề nghị về tiền|có người tìm tới em
c12r|lời ngọt mà lòng khác|lời mời làm việc có gì đó không thật|em dễ tin nhầm nguồn|coi chừng bị lừa tiền|có người hai mặt
c13u|người ta tận tụy, hiểu em|có người tốt nâng đỡ em|có người kiên nhẫn chỉ em|có người giúp em chuyện tiền|có người thương em thật
c13r|nhìn hiền nhưng khó tin hết|đồng nghiệp nhìn hiền nhưng khó tin|người chỉ em chưa chắc đúng|người giữ tiền chưa đáng tin|có người chưa đáng tin hẳn
c14u|người ta chín chắn, có trách nhiệm|sếp hiểu chuyện, chịu giúp|có người giỏi chịu chỉ em|có người rành chuyện tiền giúp em|có người chững chạc giúp em
c14r|người ta không thành thật, em dễ chịu thiệt|người trên chơi không đẹp|có người làm em mất lòng tin vào việc học|dễ mất khoản lớn vì tin người|có người gian dối gần em
s01u|tình cảm mạnh, nhưng yêu hay ghét đều quá|em thắng, nhưng thắng hơi gắt|em bứt lên được, nhưng gồng quá|em giành được phần mình, nhưng hơi gắt|em thắng được chuyện này, dù hơi quá tay
s01r|mạnh miệng quá nên hỏng chuyện|em cứng quá nên hỏng việc|em ép mình quá nên phản tác dụng|em làm mạnh quá nên lỗ|em gắt quá nên hỏng chuyện
s02u|hai bên giữ hòa khí, chưa ai nói thật hết|mọi người giữ hòa khí với nhau|em giữ được thăng bằng, chưa bứt lên|tiền giữ ở mức cân bằng|mọi chuyện tạm yên, em đừng tin hẳn
s02r|có người hai lời|có người hai mặt ở chỗ làm|em tự dối mình là đã học|có người nói dối chuyện tiền|có người nói một đằng làm một nẻo
s03u|hai người xa nhau, có đau lòng|có chia rẽ, có người rời đi|em nản vì một kết quả buồn|tiền bị chia ra, bị chậm|có chuyện làm em đau lòng
s03r|đầu óc rối, nghĩ gì về nhau cũng sai|em làm nhầm vì rối|em mất tập trung, sai nhiều|em tính nhầm nên mất|em rối, dễ mất phương hướng
s04u|hai bên cần ở riêng một thời gian|em muốn lui lại, nghỉ một chút|em cần nghỉ, học dồn không vào|chuyện tiền phải dừng lại một đoạn|em cần ở một mình
s04r|hai bên cẩn thận hơn với nhau|em sắp xếp công việc gọn hơn|em biết chia thời gian|em tiết kiệm được, chỉ là hơi chặt|em biết lo xa
s05u|có người bị tổn thương lòng tự trọng|em bị mất mặt ở chỗ làm|kết quả làm em xấu hổ|em mất tiền mà còn mất lòng|em chịu một thất bại khó nuốt
s05r|vẫn buồn vì chuyện đã mất|em vẫn chưa qua được thất bại|em vẫn buồn vì điểm|vẫn chưa bù được khoản mất|em vẫn buồn vì chuyện cũ
s06u|hai người đang đi sang một giai đoạn khác|em đang trên đường chuyển việc|em đang chuyển cách học|tiền chi cho việc đi lại|em đang chuyển sang chỗ khác
s06r|có người nói ra lòng mình|mọi chuyện được nói công khai|em nói ra được chỗ mình yếu|chuyện tiền được nói rõ|có chuyện được nói ra
s07u|có ý định với nhau, nhưng dễ hụt|kế hoạch có, nhưng dễ đổ|em có mẹo học, chưa chắc hiệu quả|tính toán hay, nhưng dễ hụt|em có tính toán, chưa chắc thành
s07r|có lời khuyên tốt lẫn lời đồn về hai người|có góp ý tốt lẫn lời đồn|em nghe nhiều lời khuyên quá|có người chỉ đúng, có người chỉ sai chuyện tiền|em nghe nhiều phía, phải lọc lại
s08u|bị kẹt, muốn nói mà không nói được|em bị trói tay, khó làm gì|em bị kẹt, càng học càng căng|tiền bị kẹt|em thấy mình bị kẹt
s08r|có chuyện ngoài ý muốn chen vào|có sự cố ngoài dự tính|có trục trặc lúc ôn|có khoản phát sinh ngoài ý|có trở ngại bất ngờ
s09u|em lo mất ngủ vì người ta|em thất vọng về công việc|em lo tới mất ngủ|em lo tiền tới mất ngủ|em lo tới mất ngủ
s09r|nghi ngờ nhau|em ngại, sợ bị đánh giá|em xấu hổ vì học kém|em nghi ngại chuyện tiền|em lo, mà lo có lý do
s10u|đau lòng nhiều, khóc nhiều|em thấy kiệt quệ vì công việc|em buồn nhiều vì kết quả|tiền bạc xuống thấp|em đang ở đoạn buồn nhất
s10r|đỡ hơn rồi, nhưng chưa bền|việc có lợi, nhưng ngắn hạn|điểm lên, nhưng chưa chắc giữ được|có lời, nhưng không lâu|đỡ hơn rồi, nhưng chưa bền
s11u|hai người dò xét nhau, chưa nói|em đang bị quan sát|em đang tự dò xem mình yếu chỗ nào|phải xem kỹ giấy tờ tiền bạc|em nên quan sát thêm
s11r|có người soi mói chuyện hai người|có người soi em mà em chưa đề phòng|em chưa chuẩn bị kịp|có khoản tới lúc em chưa sẵn|em chưa chuẩn bị kịp
s12u|người ta giỏi giang nhưng nóng|em làm được việc nhưng dễ va chạm|em lao vào học nhưng dễ nóng|em dám làm, nhưng dễ mất|em mạnh dạn, nhưng dễ đụng chạm
s12r|vội vàng, chưa hiểu nhau đã quyết|em làm vội, chưa đủ sức|em học vội, làm ẩu|em tiêu hoang|em hấp tấp quá
s13u|có khoảng trống, nhớ nhau mà xa|em thấy đơn độc ở chỗ làm|em học một mình, hơi buồn|em thiếu thốn|em thấy trống vắng
s13r|có người nói lời cay|có người ác ý với em|có người chê làm em nản|có người gạt em chuyện tiền|có người nói lời cay với em
s14u|chuyện này nói bằng lý thì được việc|có người có quyền quyết định cho em|em học có phương pháp|chuyện tiền phải theo luật, theo giấy tờ|có người lý trí phân xử giúp
s14r|người ta lạnh, dễ thất hứa|có người trên ác ý|em bị áp lực từ người khó tính|có người thất hứa chuyện tiền|có người ác miệng, không giữ lời
p01u|tình cảm cho em cảm giác no đủ, hạnh phúc|có việc tốt, trả xứng đáng|em học được thứ dùng được thật|có một khoản tới tận tay, em vui|em đủ đầy, mãn nguyện
p01r|có điều kiện nhưng chưa chắc vui|lương ổn nhưng chưa chắc hợp|có đủ điều kiện học nhưng thiếu động lực|có tiền, mà tiền đó chưa chắc làm em vui|em có đủ nhưng chưa chắc vui
p02u|vui đấy, nhưng cũng nhiều chuyện cản|em ôm hai việc một lúc|em vừa học vừa lo chuyện khác|tiền vào rồi lại ra|em xoay nhiều thứ một lúc
p02r|cười với nhau mà gượng|em làm mà gượng|em học đối phó|em tỏ ra dư dả|em tỏ ra vui
p03u|hai bên cùng xây, người ngoài cũng nể|tay nghề em được công nhận|em có năng lực thật, được khen|em kiếm tiền bằng tay nghề|em được người ta nể
p03r|chuyện nhỏ cũng chấp nhau|việc làm ra chưa tới|bài làm ở mức thường|làm nhiều mà không được bao nhiêu|em làm chưa tới nơi
p04u|giữ nhau chặt, chắc chắn nhưng hơi ngộp|vị trí chắc, nhưng em ngại đổi|em chắc phần đã học, ngại phần mới|em giữ được của, có khi được cho thêm|em giữ chắc cái mình có
p04r|chuyện hai người bị trì hoãn|việc bị trễ, có người phản đối|em bị chậm tiến độ|tiền về trễ|chuyện bị chậm, có người cản
p05u|có lúc thấy bị bỏ rơi, dù vẫn còn tình|em thiệt thòi về quyền lợi|em thiếu điều kiện học|em đang thiếu trước hụt sau|em đang thiếu thốn
p05r|mối quan hệ lộn xộn|chỗ làm rối tung|em học không có trật tự|tiền nong lộn xộn|mọi thứ lộn xộn
p06u|người ta chịu cho đi, có quan tâm|em được thưởng, được hỗ trợ|em được giúp đúng lúc|có người cho, có khoản liền trước mắt|em được giúp đúng lúc
p06r|có ganh tị, có ảo tưởng về nhau|có người ganh với em|em ganh với bạn rồi tự nản|em tham nên dễ hụt|có người ganh với em
p07u|lúc êm lúc cãi, chưa rõ đi tới đâu|việc có tiền nhưng cũng hay cãi|công học chưa thấy rõ kết quả|có buôn bán, có tiền, nhưng cũng dễ cãi vì tiền|chuyện này có mặt được mặt chưa
p07r|chuyện tiền làm hai người căng|em lo khoản chưa được trả|em lo học phí, chi phí|em lo khoản cho mượn|em lo chuyện tiền
p08u|hai người chịu khó vun từng chút|em chăm, tay nghề lên|em cặm cụi nên lên tay|em kiếm được nhờ chăm|em chăm chỉ, đang lên tay
p08r|tính toán với nhau nhiều quá|em muốn nhiều mà chưa tới|em khôn vặt trong học hành|em ham lời nên hụt|em ham quá mà chưa tới
p09u|em vững, yêu mà không phụ thuộc|em tự làm được, chắc chắn|em chắc bài|em tự lo được, tiền an toàn|em tự lo được, vững vàng
p09r|có người không giữ lời với em|dự án dễ đổ|kế hoạch học đổ giữa chừng|dễ bị gạt tiền|dự định dễ đổ
p10u|hai bên tính tới gia đình|công việc bền, có thu nhập tốt|gia đình tạo điều kiện cho em|tiền bạc dư, có của để dành|gia đình đủ đầy
p10r|tình cảm hên xui, dễ mất|công việc bấp bênh|kết quả hên xui|tiền dễ mất, như chơi may rủi|chuyện này hên xui
p11u|người ta nghiêm túc, chịu tìm hiểu|em chịu học việc|em chăm, chịu suy nghĩ|em biết quản lý tiền|em chăm và chịu học
p11r|người ta tốn cho em nhiều nhưng chưa nghiêm túc|có tin không vui về việc|em phí thời gian|em tiêu hoang|em nhận tin không vui
p12u|người ta có trách nhiệm|em làm chắc, người ta tin|em học đều và nghiêm túc|em kiếm tiền đều|em sống có trách nhiệm
p12r|người ta ì, không chủ động|em nản, không muốn làm|em lười|tiền không nhúc nhích|em nản, không muốn nhúc nhích
p13u|người ta rộng lượng, cho em thấy an toàn|em có chỗ làm rộng rãi|em học thoải mái, đủ điều kiện|tiền dư dả|em thoải mái, được tự do
p13r|nghi ngờ, không tin nhau|em làm mà nơm nớp lo|em sợ, thiếu tin tưởng vào mình|em sợ mất tiền|em thấp thỏm
p14u|người ta có bản lĩnh, lo được cho em|em giỏi việc, dễ thành công|em sáng dạ, nhất là tính toán|em làm ăn giỏi|em có bản lĩnh, làm được việc
p14r|người ta có tật xấu khó bỏ|có người trên không tử tế|em có thói quen xấu khi học|em dính vào chỗ tiền nguy hiểm|em có thói quen xấu kéo xuống
`.trim().split('\n').map(l => { const [k, love, work, study, money, life] = l.split('|'); return [k, { love, work, study, money, life }]; }));
const meanOf = (d, topic) => MEANS[CARDS[d.c].id + (d.r ? 'r' : 'u')][topic];
