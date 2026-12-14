// Cấu hình các chuyên đề
const MODULES = [
  {
    id: 'FREE',
    tag: 'Dùng thử',
    title: 'Gói Làm Thử Nền Tảng',
    desc: '5 câu hỏi tiêu biểu giúp làm quen giao diện và cấu trúc giải thích chi tiết.',
    locked: false
  },
  {
    id: 'CHUONG1A',
    tag: 'Chương 1 • Phần 1',
    title: 'Triết học & Vấn đề cơ bản của triết học',
    desc: 'Nguồn gốc nhận thức & xã hội, khái niệm Đông – Tây, thế giới quan, duy vật – duy tâm, khả tri – bất khả tri, biện chứng – siêu hình.',
    locked: true
  },
  {
    id: 'CHUONG1B',
    tag: 'Chương 1 • Phần 2',
    title: 'Triết học Mác – Lênin & Vai trò thực tiễn',
    desc: 'Ba nguồn gốc lý luận, ba phát minh KHTN, các thời kỳ phát triển của C.Mác – Ph.Ăngghen – V.I.Lênin và vai trò đổi mới ở Việt Nam.',
    locked: true
  },
  {
    id: 'CHUONG2A',
    tag: 'Chương 2 • Phần 1',
    title: 'Vật chất và Ý thức (Chủ nghĩa duy vật biện chứng)',
    desc: 'Định nghĩa vật chất của Lênin, vận động & đứng im, không gian – thời gian, nguồn gốc – bản chất – kết cấu ý thức và quan hệ vật chất – ý thức.',
    locked: true
  },
  {
    id: 'CHUONG2B',
    tag: 'Chương 2 • Phần 2',
    title: 'Phép biện chứng duy vật (Nguyên lý & Cặp phạm trù)',
    desc: 'Biện chứng khách quan – chủ quan, hai nguyên lý cơ bản (mối liên hệ phổ biến, sự phát triển) và trọn bộ 6 cặp phạm trù cơ bản.',
    locked: true
  }
];

// Bảng mã kích hoạt nội bộ
const CODE_MAP = {
  'CHUONG1A': ['CHUONG1A'],
  'CHUONG1B': ['CHUONG1B'],
  'CHUONG2A': ['CHUONG2A'],
  'CHUONG2B': ['CHUONG2B'],
  'FULL2019': ['CHUONG1A', 'CHUONG1B', 'CHUONG2A', 'CHUONG2B'],
  'VIP360':   ['CHUONG1A', 'CHUONG1B', 'CHUONG2A', 'CHUONG2B']
};

// Ngân hàng 100 câu hỏi chuẩn Giáo trình Triết học Mác - Lênin (2019)
const QUESTIONS = [
  // ================= GÓI DÙNG THỬ (5 CÂU) =================
  {
    id: 1, mod: 'FREE', ref: 'Chương 1 • Mục I.1.a (tr. 5)',
    q: 'Triết học ra đời ở cả Phương Đông và Phương Tây vào khoảng thời gian nào?',
    opts: ['Khoảng từ thế kỷ VIII đến thế kỷ VI tr.CN', 'Khoảng từ thế kỷ III đến thế kỷ I tr.CN', 'Khoảng thế kỷ I sau Công nguyên', 'Khoảng thế kỷ XV thời Phục hưng'],
    ans: 0,
    exp: 'Triết học ra đời ở cả Phương Đông (Trung Quốc, Ấn Độ) và Phương Tây (Hy Lạp cổ đại) gần như cùng thời gian, khoảng từ thế kỷ VIII đến thế kỷ VI tr.CN (Giáo trình tr. 5).'
  },
  {
    id: 2, mod: 'FREE', ref: 'Chương 1 • Mục I.2.a (tr. 17)',
    q: 'Theo Ph.Ăngghen, vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại là gì?',
    opts: ['Vấn đề quan hệ giữa tư duy với tồn tại (giữa ý thức và vật chất)', 'Vấn đề nguồn gốc và bản chất của nhà nước', 'Vấn đề phương pháp nghiên cứu của khoa học tự nhiên', 'Vấn đề giải phóng con người khỏi áp bức bóc lột'],
    ans: 0,
    exp: 'Ph.Ăngghen khẳng định: "Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại" (Giáo trình tr. 17).'
  },
  {
    id: 3, mod: 'FREE', ref: 'Chương 1 • Mục II.1.a (tr. 29)',
    q: 'Ba phát minh lớn của khoa học tự nhiên đầu thế kỷ XIX làm tiền đề khoa học cho sự ra đời triết học Mác là gì?',
    opts: ['Định luật bảo toàn và chuyển hóa năng lượng, Thuyết tế bào, Thuyết tiến hóa của Đácuyn', 'Thuyết tương đối, Cơ học lượng tử, Phát hiện ra tia X', 'Định luật vạn vật hấp dẫn, Hình học Ơclit, Thuyết nhật tâm', 'Phát hiện điện tử, Hiện tượng phóng xạ, Thuyết nguyên tử'],
    ans: 0,
    exp: 'Ph.Ăngghen nêu bật ý nghĩa của ba phát minh lớn: định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào và thuyết tiến hóa của Charles Darwin (Giáo trình tr. 29).'
  },
  {
    id: 4, mod: 'FREE', ref: 'Chương 2 • Mục I.1.c (tr. 65)',
    q: 'Theo định nghĩa vật chất của V.I.Lênin, thuộc tính cơ bản nhất, phổ biến nhất của mọi dạng vật chất là gì?',
    opts: ['Tồn tại khách quan, độc lập với ý thức và không lệ thuộc vào cảm giác', 'Có khối lượng cơ học và chiếm một vị trí trong không gian', 'Có thể cảm nhận trực tiếp bằng năm giác quan của con người', 'Có cấu tạo từ các nguyên tử không thể phân chia'],
    ans: 0,
    exp: 'Đặc tính duy nhất của vật chất mà chủ nghĩa duy vật triết học gắn liền với việc thừa nhận đặc tính này là tồn tại với tư cách hiện thực khách quan, ở ngoài ý thức (Giáo trình tr. 65-66).'
  },
  {
    id: 5, mod: 'FREE', ref: 'Chương 2 • Mục II.2.a (tr. 95)',
    q: 'Từ nội dung nguyên lý về mối liên hệ phổ biến, phép biện chứng duy vật rút ra nguyên tắc phương pháp luận nào?',
    opts: ['Nguyên tắc toàn diện', 'Nguyên tắc thống nhất giữa lý luận và thực tiễn', 'Nguyên tắc khách quan thuần túy', 'Nguyên tắc phủ định sạch trơn'],
    ans: 0,
    exp: 'Mỗi sự vật, hiện tượng tồn tại trong nhiều mối liên hệ, tác động qua lại với nhau; do vậy, khi nghiên cứu đối tượng cụ thể cần tuân thủ nguyên tắc toàn diện (Giáo trình tr. 97-98).'
  },

  // ================= CHUYÊN ĐỀ 1: CHUONG1A (20 CÂU) =================
  {
    id: 6, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.a (tr. 5-7)',
    q: 'Nói đến nguồn gốc nhận thức của triết học là nói đến sự hình thành và phát triển của yếu tố nào?',
    opts: ['Tư duy trừu tượng và năng lực khái quát hóa trong nhận thức của con người', 'Hệ thống tín điều tôn giáo và niềm tin huyền thoại nguyên thủy', 'Các thí nghiệm vật lý hiện đại trong phòng thí nghiệm', 'Sự xuất hiện chữ viết tượng hình ở phương Đông'],
    ans: 0,
    exp: 'Nguồn gốc nhận thức của triết học là sự phát triển của tư duy trừu tượng, năng lực khái quát hóa các tri thức riêng lẻ thành khái niệm, phạm trù, quy luật phổ quát (Giáo trình tr. 7).'
  },
  {
    id: 7, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.a (tr. 8-9)',
    q: 'Về nguồn gốc xã hội, triết học chỉ ra đời khi xã hội loài người đạt đến trình độ nào?',
    opts: ['Phân công lao động xã hội phát triển, lao động trí óc tách khỏi lao động chân tay, xuất hiện giai cấp và nhà nước', 'Chế độ công xã nguyên thủy mới hình thành, mọi người bình đẳng tuyệt đối', 'Nền đại công nghiệp cơ khí hóa ra đời ở Tây Âu', 'Khoa học thực nghiệm tách hoàn toàn khỏi thần học'],
    ans: 0,
    exp: 'Triết học ra đời khi chế độ cộng sản nguyên thủy tan rã, chế độ chiếm hữu nô lệ hình thành, lao động trí óc tách khỏi lao động chân tay, xuất hiện tầng lớp trí thức và nhà nước (Giáo trình tr. 8-9).'
  },
  {
    id: 8, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.a (tr. 8)',
    q: 'Thuật ngữ "Triết gia" (Philosophos) đầu tiên xuất hiện ở nhà tư tưởng nào thời Hy Lạp Cổ đại?',
    opts: ['Heraclitus (Hêraclit)', 'Socrates (Xôcrát)', 'Plato (Platôn)', 'Aristotle (Arixtốt)'],
    ans: 0,
    exp: 'Thuật ngữ "Triết học" được dùng lần đầu trong trường phái Socrates, còn thuật ngữ "Triết gia" (Philosophos) đầu tiên xuất hiện ở Heraclitus để chỉ người nghiên cứu bản chất sự vật (Giáo trình tr. 8).'
  },
  {
    id: 9, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.b (tr. 9-10)',
    q: 'Ở Ấn Độ cổ đại, thuật ngữ "Dar’sana" (triết học) có nghĩa gốc là gì?',
    opts: ['Chiêm ngưỡng, hàm ý là tri thức dựa trên lý trí dẫn dắt con người đến với lẽ phải', 'Sự truy tìm bản chất của vũ trụ và định hướng nhân sinh quan', 'Yêu mến sự thông thái và khát vọng tìm kiếm chân lý', 'Nghệ thuật tranh luận để tìm ra chân lý khách quan'],
    ans: 0,
    exp: 'Ở Ấn Độ, thuật ngữ Dar’sana nghĩa gốc là chiêm ngưỡng, hàm ý là tri thức dựa trên lý trí, con đường suy ngẫm dẫn dắt con người đến với lẽ phải (Giáo trình tr. 10).'
  },
  {
    id: 10, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.b (tr. 10)',
    q: 'Ở Hy Lạp Cổ đại, thuật ngữ "Philosophia" mang ý nghĩa cốt lõi là gì?',
    opts: ['Yêu mến sự thông thái', 'Chiêm ngưỡng thực tại siêu nhiên', 'Tuân phục mệnh trời', 'Khoa học thực nghiệm về tự nhiên'],
    ans: 0,
    exp: 'Philo - sophia xuất hiện ở Hy Lạp Cổ đại với nghĩa là yêu mến sự thông thái, nhấn mạnh khát vọng tìm kiếm chân lý và định hướng nhận thức, hành vi (Giáo trình tr. 10).'
  },
  {
    id: 11, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.c (tr. 12)',
    q: 'Ở Tây Âu thời Trung cổ, khi quyền lực Giáo hội bao trùm đời sống xã hội, triết học mang tính chất gì?',
    opts: ['Trở thành nô lệ của thần học, biến thành nền triết học kinh viện', 'Phát triển rực rỡ thành nền triết học tự nhiên duy vật', 'Đoạn tuyệt hoàn toàn với tôn giáo để phục vụ công nghiệp', 'Tập trung nghiên cứu các quy luật kinh tế thị trường'],
    ans: 0,
    exp: 'Thời Trung cổ ở Tây Âu, triết học trở thành nô lệ của thần học; nền triết học tự nhiên bị thay bằng nền triết học kinh viện chịu sự chi phối của Kitô giáo (Giáo trình tr. 12).'
  },
  {
    id: 12, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.c (tr. 13)',
    q: 'Hệ thống triết học nào được coi là học thuyết cuối cùng mang tham vọng coi triết học là "khoa học của các khoa học"?',
    opts: ['Triết học của Hêghen (Hegel)', 'Triết học của Cantơ (Kant)', 'Triết học của Phoiơbắc (Feuerbach)', 'Triết học của Đêmôcrít'],
    ans: 0,
    exp: 'Triết học Hêghen là học thuyết cuối cùng thể hiện tham vọng coi triết học là hệ thống nhận thức phổ biến, còn các khoa học riêng biệt chỉ là lôgíc học ứng dụng phụ thuộc vào triết học (Giáo trình tr. 13).'
  },
  {
    id: 13, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.d (tr. 14)',
    q: 'Khái niệm "Thế giới quan" (Weltanschauung) lần đầu tiên được nhà triết học nào sử dụng?',
    opts: ['I. Kant (Cantơ) trong tác phẩm Phê phán năng lực phán đoán (1790)', 'G.W.F. Hegel trong tác phẩm Khoa học Lôgíc', 'F. Schelling trong Hệ thống duy tâm siêu nghiệm', 'C. Mác trong Luận cương về Phoiơbắc'],
    ans: 0,
    exp: 'Khái niệm gốc tiếng Đức "Weltanschauung" lần đầu được I.Kant sử dụng năm 1790 dùng để chỉ thế giới quan sát được trong sự cảm nhận của con người (Giáo trình tr. 14).'
  },
  {
    id: 14, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.d (tr. 15)',
    q: 'Những thành phần chủ yếu cấu thành thế giới quan là gì và yếu tố nào là trình độ phát triển cao nhất?',
    opts: ['Tri thức, niềm tin và lý tưởng; trong đó lý tưởng là trình độ phát triển cao nhất', 'Cảm giác, tri giác và biểu tượng; trong đó cảm giác là cao nhất', 'Tình cảm, ý chí và bản năng; trong đó ý chí là cao nhất', 'Tôn giáo, nghệ thuật và đạo đức; trong đó tôn giáo là cao nhất'],
    ans: 0,
    exp: 'Thành phần chủ yếu của thế giới quan gồm tri thức, niềm tin và lý tưởng. Tri thức là cơ sở trực tiếp, còn lý tưởng là trình độ phát triển cao nhất của thế giới quan (Giáo trình tr. 15).'
  },
  {
    id: 15, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.1.d (tr. 15)',
    q: 'Vì sao nói triết học là hạt nhân lý luận của thế giới quan?',
    opts: ['Bản thân triết học chính là thế giới quan và giữ vai trò cốt lõi, chi phối các thế giới quan khác', 'Triết học thay thế hoàn toàn mọi ngành khoa học cụ thể và tôn giáo', 'Chỉ những nhà triết học chuyên nghiệp mới có thế giới quan', 'Triết học giải đáp mọi câu hỏi kỹ thuật chi tiết trong sản xuất'],
    ans: 0,
    exp: 'Triết học là hạt nhân của thế giới quan vì bản thân nó là thế giới quan, là thành phần cốt lõi trong thế giới quan khoa học/dân tộc, và chi phối cả thế giới quan tôn giáo, thông thường (Giáo trình tr. 15).'
  },
  {
    id: 16, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.2.a (tr. 18)',
    q: 'Hai mặt của vấn đề cơ bản của triết học trả lời hai câu hỏi lớn nào?',
    opts: [
      'Mặt 1: Giữa ý thức và vật chất cái nào có trước, quyết định cái nào? Mặt 2: Con người có khả năng nhận thức được thế giới hay không?',
      'Mặt 1: Thế giới vận động hay đứng im? Mặt 2: Thế giới do ai sáng tạo ra?',
      'Mặt 1: Lịch sử phát triển theo quy luật nào? Mặt 2: Giai cấp nào lãnh đạo xã hội?',
      'Mặt 1: Bản chất con người là thiện hay ác? Mặt 2: Làm sao đạt hạnh phúc?'
    ],
    ans: 0,
    exp: 'Mặt thứ nhất (bản thể luận) hỏi vật chất hay ý thức có trước và quyết định; mặt thứ hai (nhận thức luận) hỏi con người có khả năng nhận thức được thế giới hay không (Giáo trình tr. 18).'
  },
  {
    id: 17, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.2.b (tr. 18-19)',
    q: 'Trong lịch sử, chủ nghĩa duy vật đã phát triển qua ba hình thức cơ bản nào?',
    opts: [
      'Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình, chủ nghĩa duy vật biện chứng',
      'Chủ nghĩa duy vật tự phát, chủ nghĩa duy vật tầm thường, chủ nghĩa duy vật kinh tế',
      'Chủ nghĩa duy vật cổ đại, chủ nghĩa duy vật nhân bản, chủ nghĩa duy vật thực chứng',
      'Chủ nghĩa duy vật chủ quan, chủ nghĩa duy vật khách quan, chủ nghĩa duy vật lịch sử'
    ],
    ans: 0,
    exp: 'Ba hình thức cơ bản của chủ nghĩa duy vật là: chủ nghĩa duy vật chất phác (thời Cổ đại), chủ nghĩa duy vật siêu hình (TK XV-XVIII) và chủ nghĩa duy vật biện chứng (do C.Mác và Ph.Ăngghen sáng lập) (Giáo trình tr. 18-19).'
  },
  {
    id: 18, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.2.b (tr. 19)',
    q: 'Điểm giống và khác nhau cơ bản giữa chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan là gì?',
    opts: [
      'Đều coi ý thức có trước vật chất; nhưng duy tâm chủ quan coi đó là cảm giác con người, còn duy tâm khách quan coi là thực thể tinh thần khách quan (ý niệm tuyệt đối)',
      'Duy tâm chủ quan thừa nhận vật chất quyết định ý thức, còn duy tâm khách quan phủ nhận điều đó',
      'Duy tâm chủ quan dựa trên tôn giáo, còn duy tâm khách quan dựa trên khoa học tự nhiên',
      'Duy tâm chủ quan thuộc nhất nguyên luận, còn duy tâm khách quan thuộc nhị nguyên luận'
    ],
    ans: 0,
    exp: 'Cả hai đều thừa nhận tính thứ nhất của ý thức/tinh thần; nhưng duy tâm chủ quan quy vạn vật thành phức hợp cảm giác cá nhân, còn duy tâm khách quan quy về tinh thần khách quan có trước con người (Giáo trình tr. 19).'
  },
  {
    id: 19, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.2.b (tr. 20)',
    q: 'Học thuyết nhị nguyên luận (tiêu biểu là Đềcáctơ) giải thích nguồn gốc thế giới như thế nào và xét đến cùng thuộc lập trường nào?',
    opts: [
      'Coi vật chất và tinh thần là hai bản nguyên song song quyết định thế giới; xét đến cùng thuộc về chủ nghĩa duy tâm',
      'Chỉ thừa nhận một bản nguyên duy nhất là vật chất; thuộc chủ nghĩa duy vật siêu hình',
      'Phủ nhận cả vật chất lẫn tinh thần; thuộc thuyết bất khả tri',
      'Thống nhất hữu cơ vật chất và ý thức; thuộc chủ nghĩa duy vật biện chứng'
    ],
    ans: 0,
    exp: 'Nhị nguyên luận giải thích thế giới bằng cả hai bản nguyên vật chất và tinh thần cùng quyết định; song xét đến cùng nhị nguyên luận rơi vào chủ nghĩa duy tâm (Giáo trình tr. 20).'
  },
  {
    id: 20, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.2.c (tr. 21)',
    q: 'Thuật ngữ "Bất khả tri" (Agnosticism) được nhà triết học tự nhiên người Anh nào đưa ra vào năm 1869?',
    opts: ['Thomas Henry Huxley', 'David Hume', 'George Berkeley', 'Francis Bacon'],
    ans: 0,
    exp: 'Thuật ngữ "bất khả tri" được Thomas Henry Huxley đưa ra năm 1869 để khái quát lập trường triết học của D. Hume và I. Cantơ (Giáo trình tr. 21).'
  },
  {
    id: 21, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.2.c (tr. 21-22)',
    q: 'Trong học thuyết của I. Cantơ, khái niệm nào thể hiện quan điểm bất khả tri về giới hạn nhận thức của trí tuệ con người?',
    opts: ['Thuyết về "Vật tự nó" (Ding an sich)', 'Thuyết "Ý niệm tuyệt đối"', 'Thuyết "Tiên thiên cảm tính"', 'Thuyết "Nguyên tử bất biến"'],
    ans: 0,
    exp: 'Với thuyết về "Vật tự nó" (Ding an sich), Cantơ cho rằng con người không thể có được tri thức bản chất về những thực tại nằm ngoài kinh nghiệm khả giác (Giáo trình tr. 21).'
  },
  {
    id: 22, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.3.a (tr. 22)',
    q: 'Nghĩa xuất phát của từ "biện chứng" (do Xôcrát dùng) và "siêu hình" (do Arixtốt dùng) trong lịch sử triết học là gì?',
    opts: [
      'Biện chứng là nghệ thuật tranh luận tìm chân lý qua phát hiện mâu thuẫn; siêu hình là triết học với tính cách khoa học siêu cảm tính, phi thực nghiệm',
      'Biện chứng là khoa học tự nhiên; siêu hình là nghệ thuật hùng biện',
      'Biện chứng là tư duy cô lập tĩnh tại; siêu hình là tư duy vận động phát triển',
      'Biện chứng là thần học Trung cổ; siêu hình là khoa học hiện đại'
    ],
    ans: 0,
    exp: 'Nghĩa xuất phát: "biện chứng" là nghệ thuật tranh luận để tìm chân lý bằng cách phát hiện mâu thuẫn trong lập luận (Xôcrát); "siêu hình" là khoa học siêu cảm tính, phi thực nghiệm (Arixtốt) (Giáo trình tr. 22).'
  },
  {
    id: 23, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.3.a (tr. 22-23)',
    q: 'Ph.Ăngghen nhận xét phương pháp tư duy siêu hình mắc phải hạn chế đặc trưng nào?',
    opts: [
      '"Chỉ nhìn thấy những sự vật riêng biệt mà không thấy mối liên hệ qua lại... chỉ nhìn thấy cây mà không thấy rừng"',
      '"Chỉ nhìn thấy rừng mà hoàn toàn phủ nhận sự tồn tại của từng cái cây riêng lẻ"',
      '"Tuyệt đối hóa sự vận động và phủ nhận mọi trạng thái đứng im tương đối"',
      '"Quy mọi hiện tượng tự nhiên về sự vận động của ý niệm tuyệt đối"'
    ],
    ans: 0,
    exp: 'Ph.Ăngghen chỉ rõ phương pháp siêu hình chỉ thấy sự vật riêng biệt mà không thấy mối liên hệ, thấy trạng thái tĩnh mà quên mất sự vận động, "chỉ nhìn thấy cây mà không thấy rừng" (Giáo trình tr. 23).'
  },
  {
    id: 24, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.3.a (tr. 23)',
    q: 'Theo phương pháp biện chứng, nguồn gốc sâu xa của sự vận động, biến đổi và phát triển của sự vật, hiện tượng nằm ở đâu?',
    opts: [
      'Sự đấu tranh của các mặt đối lập của mâu thuẫn nội tại trong bản thân sự vật',
      'Sự tác động cơ học từ một cú hích bên ngoài sự vật',
      'Sự sắp đặt của lực lượng siêu nhiên ngoài thế giới',
      'Sự tăng giảm đơn thuần về số lượng bên ngoài'
    ],
    ans: 0,
    exp: 'Phương pháp biện chứng chỉ rõ nguồn gốc của sự vận động, thay đổi là sự đấu tranh của các mặt đối lập của mâu thuẫn nội tại trong bản thân sự vật (Giáo trình tr. 23).'
  },
  {
    id: 25, mod: 'CHUONG1A', ref: 'Chương 1 • Mục I.3.b (tr. 24)',
    q: 'Phép biện chứng trong lịch sử triết học đã trải qua ba hình thức cơ bản nào?',
    opts: [
      'Phép biện chứng tự phát thời Cổ đại, phép biện chứng duy tâm (cổ điển Đức), phép biện chứng duy vật',
      'Phép biện chứng chất phác, phép biện chứng cơ giới, phép biện chứng thực chứng',
      'Phép biện chứng phương Đông, phép biện chứng Trung cổ, phép biện chứng hiện đại',
      'Phép biện chứng chủ quan, phép biện chứng khách quan, phép biện chứng tương đối'
    ],
    ans: 0,
    exp: 'Ba hình thức lịch sử của phép biện chứng là: phép biện chứng tự phát thời Cổ đại, phép biện chứng duy tâm (khởi đầu là Cantơ, hoàn thiện là Hêghen) và phép biện chứng duy vật (Giáo trình tr. 24).'
  },

  // ================= CHUYÊN ĐỀ 2: CHUONG1B (25 CÂU) =================
  {
    id: 26, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.a (tr. 25-26)',
    q: 'Nhân tố chính trị - xã hội quan trọng nhất và là cơ sở chủ yếu nhất cho sự ra đời của triết học Mác vào những năm 40 thế kỷ XIX là gì?',
    opts: [
      'Sự xuất hiện của giai cấp vô sản trên vũ đài lịch sử với tư cách lực lượng chính trị độc lập và thực tiễn cách mạng của nó',
      'Sự thắng lợi hoàn toàn của cuộc cách mạng tư sản Pháp năm 1789',
      'Sự ra đời của Quốc tế Cộng sản (Quốc tế III) tại Mátxcơva',
      'Sự sụp đổ của chế độ chiếm hữu nô lệ ở châu Âu'
    ],
    ans: 0,
    exp: 'Sự xuất hiện của giai cấp vô sản trên vũ đài lịch sử và thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất cho sự ra đời triết học Mác (Giáo trình tr. 25-26).'
  },
  {
    id: 27, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.a (tr. 26)',
    q: 'Ba phong trào đấu tranh tiêu biểu của giai cấp công nhân châu Âu những năm 30-40 thế kỷ XIX báo hiệu giai cấp vô sản đã trở thành lực lượng chính trị độc lập là gì?',
    opts: [
      'Khởi nghĩa thợ dệt ở Lyông (Pháp), Phong trào Hiến chương (Anh), Khởi nghĩa thợ dệt ở Xilêdi (Đức)',
      'Công xã Pari (Pháp), Cách mạng tháng Hai (Nga), Cách mạng Tân Hợi (Trung Quốc)',
      'Cách mạng tư sản Anh, Chiến tranh giành độc lập Mỹ, Cách mạng Hà Lan',
      'Phong trào Phục hưng Ý, Cải cách tôn giáo Đức, Khai sáng Pháp'
    ],
    ans: 0,
    exp: 'Giáo trình nêu rõ ba sự kiện: khởi nghĩa thợ dệt ở Lyông (Pháp 1831, 1834), phong trào Hiến chương ở Anh cuối những năm 30 TK XIX và đấu tranh của thợ dệt ở Xilêdi (Đức) (Giáo trình tr. 26).'
  },
  {
    id: 28, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.a (tr. 27)',
    q: 'Nguồn gốc lý luận trực tiếp của triết học Mác là gì?',
    opts: [
      'Triết học cổ điển Đức, đặc biệt là những "hạt nhân hợp lý" trong triết học Hegel và Feuerbach',
      'Kinh tế chính trị học cổ điển Anh của Adam Smith và David Ricardo',
      'Chủ nghĩa xã hội không tưởng Pháp của Saint Simon và Charles Fourier',
      'Chủ nghĩa duy vật chất phác của các nhà triết học Hy Lạp cổ đại'
    ],
    ans: 0,
    exp: 'Triết học cổ điển Đức, đặc biệt những "hạt nhân hợp lý" trong triết học của Hegel (phép biện chứng) và Feuerbach (chủ nghĩa duy vật), là nguồn gốc lý luận trực tiếp của triết học Mác (Giáo trình tr. 27).'
  },
  {
    id: 29, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.a (tr. 27)',
    q: 'Để xây dựng chủ nghĩa duy vật biện chứng, C.Mác đã cải tạo di sản của Hegel và Feuerbach như thế nào?',
    opts: [
      'Lột bỏ vỏ thần bí duy tâm để kế thừa phép biện chứng của Hegel; khắc phục tính siêu hình để kế thừa chủ nghĩa duy vật của Feuerbach, thống nhất hữu cơ cả hai',
      'Lắp ghép cơ học phép biện chứng duy tâm của Hegel với chủ nghĩa duy vật siêu hình của Feuerbach',
      'Giữ nguyên hệ thống duy tâm của Hegel và bổ sung thêm đạo đức học của Feuerbach',
      'Phủ nhận sạch trơn cả Hegel lẫn Feuerbach để xây dựng từ đầu'
    ],
    ans: 0,
    exp: 'C.Mác đã cải tạo cả hai về chất: lột bỏ cái vỏ thần bí của phép biện chứng Hegel và giải thoát chủ nghĩa duy vật Feuerbach khỏi tính siêu hình, thống nhất hữu cơ thành CNDVBC (Giáo trình tr. 27-28).'
  },
  {
    id: 30, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.a (tr. 28)',
    q: 'Việc nghiên cứu kinh tế chính trị học cổ điển Anh (A.Smith, D.Ricardo) giúp C.Mác hoàn thành trực tiếp bộ phận lý luận nào?',
    opts: [
      'Quan niệm duy vật lịch sử và học thuyết kinh tế của chủ nghĩa Mác',
      'Phép biện chứng tự nhiên và lôgíc học hình thức',
      'Lý luận về nguồn gốc tự nhiên của ý thức',
      'Học thuyết về các hình thức vận động của vật chất'
    ],
    ans: 0,
    exp: 'Chính Mác nói rằng nghiên cứu triết học về xã hội khiến ông đi vào kinh tế học và nhờ đó hoàn thành quan niệm duy vật lịch sử đồng thời xây dựng học thuyết kinh tế (Giáo trình tr. 28).'
  },
  {
    id: 31, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 32-33)',
    q: 'Tác phẩm nào xuất bản tháng 2/1844 đánh dấu bước chuyển dứt khoát của C.Mác sang lập trường chủ nghĩa duy vật và chủ nghĩa cộng sản?',
    opts: [
      'Các bài báo đăng trên tạp chí Niên giám Pháp - Đức (đặc biệt là Góp phần phê phán triết học pháp quyền của Hegel. Lời nói đầu)',
      'Luận án tiến sĩ triết học bảo vệ tại Đại học Tổng hợp Giênna năm 1841',
      'Các bài báo viết trên tờ báo Sông Ranh năm 1842',
      'Bộ Tư bản tập 1 xuất bản năm 1867'
    ],
    ans: 0,
    exp: 'Các bài báo của Mác đăng trong tạp chí Niên giám Pháp - Đức xuất bản tháng 2/1844 đánh dấu việc hoàn thành bước chuyển dứt khoát sang chủ nghĩa duy vật và chủ nghĩa cộng sản (Giáo trình tr. 32-33).'
  },
  {
    id: 32, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 33)',
    q: 'Trong "Góp phần phê phán triết học pháp quyền của Hegel. Lời nói đầu" (1844), C.Mác khẳng định mối quan hệ giữa triết học và giai cấp vô sản như thế nào?',
    opts: [
      'Triết học tìm thấy giai cấp vô sản là vũ khí vật chất của mình, đồng thời giai cấp vô sản tìm thấy triết học là vũ khí tinh thần của mình',
      'Triết học đứng trung lập bên trên mọi giai cấp trong xã hội',
      'Giai cấp vô sản chỉ cần đấu tranh kinh tế mà không cần lý luận triết học',
      'Triết học của giai cấp tư sản cũng là vũ khí tinh thần của giai cấp vô sản'
    ],
    ans: 0,
    exp: 'C.Mác viết: "Triết học đã tìm thấy giai cấp vô sản là vũ khí vật chất của mình, đồng thời giai cấp vô sản cũng tìm thấy triết học là vũ khí tinh thần của mình" (Giáo trình tr. 33).'
  },
  {
    id: 33, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 33-34)',
    q: 'Điều kiện thực tiễn nào dẫn đến bước chuyển căn bản của Ph.Ăngghen sang chủ nghĩa duy vật và chủ nghĩa cộng sản vào năm 1844?',
    opts: [
      'Gần hai năm sống ở Manchester (Anh), nghiên cứu đời sống kinh tế và trực tiếp tham gia phong trào công nhân (phong trào Hiến chương)',
      'Thời gian làm nghĩa vụ quân sự tại Béclin',
      'Thời gian viết cuốn Sêlinh và việc chúa truyền năm 1842',
      'Thời gian biên tập tờ báo Sông Ranh cùng C.Mác'
    ],
    ans: 0,
    exp: 'Gần hai năm sống ở Manchester (từ thu 1842), nghiên cứu kinh tế - chính trị nước Anh và trực tiếp tham gia phong trào Hiến chương đã dẫn đến bước chuyển căn bản ở Ph.Ăngghen (Giáo trình tr. 33).'
  },
  {
    id: 34, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 34)',
    q: 'Trong "Bản thảo kinh tế - triết học 1844", C.Mác đã phân tích sâu sắc phạm trù nào gắn liền với chế độ sở hữu tư nhân tư bản chủ nghĩa?',
    opts: ['Phạm trù "lao động tự tha hóa" (lao động bị tha hóa)', 'Phạm trù "giá trị thặng dư tương đối"', 'Phạm trù "chuyên chính vô sản"', 'Phạm trù "kinh tế thị trường"'],
    ans: 0,
    exp: 'Trong Bản thảo kinh tế - triết học 1844, C.Mác phân tích phạm trù "lao động tự tha hóa", chỉ ra sự tha hóa của lao động gắn liền với sở hữu tư nhân và cách khắc phục là xóa bỏ sở hữu tư nhân (Giáo trình tr. 34).'
  },
  {
    id: 35, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 35)',
    q: 'Văn kiện nào được Ph.Ăngghen đánh giá là "văn kiện đầu tiên chứa đựng mầm mống thiên tài của một thế giới quan mới"?',
    opts: [
      'Luận cương về Feuerbach (mùa xuân năm 1845)',
      'Gia đình thần thánh (tháng 2 năm 1845)',
      'Sự khốn cùng của triết học (năm 1847)',
      'Phê phán Cương lĩnh Gôta (năm 1875)'
    ],
    ans: 0,
    exp: 'Mùa xuân 1845, Luận cương về Feuerbach ra đời và được Ph.Ăngghen đánh giá là văn kiện đầu tiên chứa đựng mầm mống thiên tài của một thế giới quan mới (Giáo trình tr. 35).'
  },
  {
    id: 36, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 35)',
    q: 'Tác phẩm chung nào của C.Mác và Ph.Ăngghen (viết cuối 1845 - đầu 1846) đã trình bày quan điểm duy vật lịch sử một cách có hệ thống?',
    opts: ['Hệ tư tưởng Đức', 'Tuyên ngôn của Đảng Cộng sản', 'Chống Đuyrinh', 'Biện chứng của tự nhiên'],
    ans: 0,
    exp: 'Tác phẩm Hệ tư tưởng Đức (cuối 1845 - đầu 1846) trình bày quan điểm duy vật lịch sử một cách hệ thống, xuất phát từ con người hiện thực và sản xuất vật chất (Giáo trình tr. 35).'
  },
  {
    id: 37, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 36)',
    q: 'Tác phẩm nào xuất bản năm 1848 được coi là văn kiện có tính chất cương lĩnh đầu tiên của chủ nghĩa Mác?',
    opts: [
      'Tuyên ngôn của Đảng Cộng sản',
      'Góp phần phê phán kinh tế chính trị học',
      'Đấu tranh giai cấp ở Pháp',
      'Nguồn gốc của gia đình, của chế độ tư hữu và của nhà nước'
    ],
    ans: 0,
    exp: 'Năm 1848, C.Mác và Ph.Ăngghen viết Tuyên ngôn của Đảng Cộng sản — văn kiện có tính chất cương lĩnh đầu tiên trình bày chỉnh thể ba bộ phận hợp thành của chủ nghĩa Mác (Giáo trình tr. 36).'
  },
  {
    id: 38, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.b (tr. 36-37)',
    q: 'V.I.Lênin nhận xét về giá trị triết học của bộ "Tư bản" của C.Mác như thế nào?',
    opts: [
      '"Mác không để lại cho chúng ta \'Lôgíc học\' (với chữ L viết hoa), nhưng đã để lại cho chúng ta Lôgíc của Tư bản"',
      '"Bộ Tư bản chỉ là một công trình thuần túy về kinh tế học mà không có giá trị triết học"',
      '"Bộ Tư bản là sự lặp lại nguyên si phép biện chứng duy tâm của Hêghen"',
      '"Bộ Tư bản chỉ áp dụng riêng cho nước Anh thế kỷ XIX"'
    ],
    ans: 0,
    exp: 'Lênin khẳng định trong Tư bản "Mác không để lại cho chúng ta \'Lôgíc học\' (với chữ L viết hoa), nhưng đã để lại cho chúng ta Lôgíc của Tư bản" (Giáo trình tr. 36-37).'
  },
  {
    id: 39, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.c (tr. 38-39)',
    q: 'Nội dung chủ yếu của bước ngoặt cách mạng trong triết học do C.Mác và Ph.Ăngghen thực hiện là gì?',
    opts: [
      'Sáng tạo ra chủ nghĩa duy vật biện chứng và mở rộng sang nhận thức lịch sử xã hội, sáng tạo ra chủ nghĩa duy vật lịch sử',
      'Xóa bỏ hoàn toàn mọi thành tựu của triết học cổ điển Đức trước đó',
      'Biến triết học thành "khoa học của mọi khoa học" bao trùm tất cả',
      'Chỉ tập trung nghiên cứu giới tự nhiên mà không bàn đến xã hội'
    ],
    ans: 0,
    exp: 'C.Mác và Ph.Ăngghen sáng tạo ra chủ nghĩa duy vật biện chứng hoàn bị và vận dụng, mở rộng vào lịch sử xã hội để sáng tạo ra chủ nghĩa duy vật lịch sử — nội dung chủ yếu của bước ngoặt cách mạng (Giáo trình tr. 38).'
  },
  {
    id: 40, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.c (tr. 39)',
    q: 'Luận điểm nổi tiếng của C.Mác trong "Luận cương về Phoiơbắc" nêu rõ chức năng cải tạo thế giới của triết học là gì?',
    opts: [
      '"Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới"',
      '"Triết học chỉ là sự chiêm nghiệm thuần túy đứng ngoài cuộc sống hiện thực"',
      '"Thế giới tự nó vận động, con người không thể cải tạo được thế giới"',
      '"Muốn cải tạo thế giới chỉ cần thay đổi tư tưởng trong đầu óc con người"'
    ],
    ans: 0,
    exp: 'Luận điểm kinh điển của C.Mác: "Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới" (Giáo trình tr. 39).'
  },
  {
    id: 41, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.c (tr. 39-40)',
    q: 'Trong triết học Mác, mối quan hệ giữa tính đảng và tính khoa học được thể hiện như thế nào?',
    opts: [
      'Thống nhất hữu cơ với nhau: càng thể hiện tính đảng duy vật biện chứng triệt để thì càng mang bản chất khoa học và cách mạng sâu sắc',
      'Đối lập và loại trừ lẫn nhau hoàn toàn',
      'Tính đảng chỉ có trong chính trị, còn triết học Mác không có tính đảng',
      'Tính khoa học phụ thuộc vào ý muốn chủ quan của lãnh tụ'
    ],
    ans: 0,
    exp: 'Ở triết học Mác, tính đảng và tính khoa học thống nhất hữu cơ với nhau: càng thể hiện tính đảng - duy vật biện chứng triệt để thì càng mang bản chất khoa học, cách mạng sâu sắc (Giáo trình tr. 39-40).'
  },
  {
    id: 42, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.d (tr. 41-42)',
    q: 'Bối cảnh lịch sử chủ yếu nào đặt ra yêu cầu V.I.Lênin phải bảo vệ và phát triển sáng tạo triết học Mác vào cuối thế kỷ XIX - đầu thế kỷ XX?',
    opts: [
      'Chủ nghĩa tư bản chuyển sang chủ nghĩa đế quốc; cuộc khủng hoảng trong vật lý học hiện đại và sự tấn công của các trào lưu duy tâm, xét lại',
      'Chủ nghĩa tư bản tự do cạnh tranh mới bắt đầu hình thành ở Tây Âu',
      'Hệ thống xã hội chủ nghĩa thế giới đã hoàn thành xây dựng chủ nghĩa cộng sản',
      'Khoa học tự nhiên hoàn toàn ngừng phát triển'
    ],
    ans: 0,
    exp: 'Cuối TK XIX - đầu TK XX, CNTB chuyển sang chủ nghĩa đế quốc, vật lý học lâm vào khủng hoảng thế giới quan trước các phát minh mới, và các trào lưu duy tâm/xét lại tấn công chủ nghĩa Mác (Giáo trình tr. 41-42).'
  },
  {
    id: 43, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.d (tr. 43-44)',
    q: 'Trong tác phẩm nào năm 1908, V.I.Lênin đã đưa ra định nghĩa kinh điển về vật chất và phê phán chủ nghĩa Makhơ?',
    opts: [
      'Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán',
      'Bút ký triết học (1914 - 1916)',
      'Nhà nước và cách mạng (1917)',
      'Làm gì? (1902)'
    ],
    ans: 0,
    exp: 'Trong tác phẩm "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán" (1908), V.I.Lênin khái quát thành tựu KHTN, phê phán chủ nghĩa Makhơ và đưa ra định nghĩa kinh điển về vật chất (Giáo trình tr. 44).'
  },
  {
    id: 44, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.d (tr. 44)',
    q: 'Tác phẩm nào được viết trong những năm Chiến tranh thế giới thứ nhất (1914-1916), trong đó V.I.Lênin phát triển sâu sắc phép biện chứng duy vật?',
    opts: ['Bút ký triết học', 'Sáng kiến vĩ đại', 'Chính sách kinh tế mới', 'Những "người bạn dân" là thế nào...'],
    ans: 0,
    exp: 'Qua tác phẩm "Bút ký triết học" (1914 - 1916), V.I.Lênin bổ sung, phát triển phép biện chứng duy vật, quy luật, phạm trù và nguyên tắc thống nhất giữa phép biện chứng, lôgích học và lý luận nhận thức (Giáo trình tr. 44).'
  },
  {
    id: 45, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.1.d (tr. 47)',
    q: 'Tác phẩm nào năm 1922 được coi như "di chúc triết học" của V.I.Lênin?',
    opts: [
      'Về tác dụng của chủ nghĩa duy vật chiến đấu',
      'Bệnh ấu trĩ "tả khuynh" trong phong trào cộng sản',
      'Lại bàn về Công đoàn',
      'Cách mạng vô sản và tên phản bội Causky'
    ],
    ans: 0,
    exp: 'Tác phẩm "Về tác dụng của chủ nghĩa duy vật chiến đấu" được coi là di chúc triết học của Lênin, nêu phương hướng công tác của đảng cộng sản trên mặt trận triết học (Giáo trình tr. 47).'
  },
  {
    id: 46, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.2.b (tr. 49-50)',
    q: 'Đối tượng nghiên cứu của triết học Mác - Lênin là gì?',
    opts: [
      'Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy',
      'Nghiên cứu các quy luật vật lý, hóa học, sinh học cụ thể trong phòng thí nghiệm',
      'Nghiên cứu lịch sử các triều đại phong kiến phương Đông và phương Tây',
      'Chỉ nghiên cứu các quy luật tâm lý cá nhân của con người'
    ],
    ans: 0,
    exp: 'Triết học Mác - Lênin giải quyết mối quan hệ vật chất - ý thức trên lập trường CNDVBC và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy (Giáo trình tr. 49).'
  },
  {
    id: 47, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.2.c (tr. 50)',
    q: 'Hai chức năng cơ bản nhất của triết học Mác - Lênin là gì?',
    opts: [
      'Chức năng thế giới quan và chức năng phương pháp luận',
      'Chức năng sản xuất vật chất và chức năng quản lý hành chính',
      'Chức năng thẩm mỹ và chức năng giải trí',
      'Chức năng thay thế khoa học tự nhiên và chức năng tôn giáo'
    ],
    ans: 0,
    exp: 'Triết học Mác - Lênin thực hiện nhiều chức năng, trong đó chức năng thế giới quan và chức năng phương pháp luận là hai chức năng cơ bản (Giáo trình tr. 50).'
  },
  {
    id: 48, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.2.c (tr. 51-52)',
    q: 'Nếu xem thường phương pháp luận triết học hoặc ngược lại tuyệt đối hóa vai trò của nó sẽ dẫn đến những sai lầm gì?',
    opts: [
      'Xem thường sẽ rơi vào mò mẫm, mất phương hướng; tuyệt đối hóa sẽ rơi vào chủ nghĩa giáo điều, máy móc',
      'Xem thường sẽ thành chủ nghĩa giáo điều; tuyệt đối hóa sẽ thành chủ nghĩa thực dụng',
      'Cả hai thái cực đều giúp giải quyết vấn đề nhanh chóng hơn',
      'Triết học là "đơn thuốc vạn năng" nên không bao giờ có thể tuyệt đối hóa'
    ],
    ans: 0,
    exp: 'Xem thường phương pháp luận triết học sẽ sa vào mò mẫm, mất phương hướng; tuyệt đối hóa vai trò của nó sẽ sa vào chủ nghĩa giáo điều, dễ vấp váp, thất bại (Giáo trình tr. 52).'
  },
  {
    id: 49, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.3 (tr. 53-54)',
    q: 'Theo giáo trình, để khắc phục ảnh hưởng tiêu cực của tôn giáo, lập trường duy vật biện chứng đòi hỏi giải pháp căn bản nào?',
    opts: [
      'Tôn trọng tự do tín ngưỡng, đồng thời đấu tranh loại trừ những nguyên nhân vật chất, áp bức bất công xã hội sản sinh ra tôn giáo',
      'Dùng mệnh lệnh hành chính cấm đoán tuyệt đối mọi hoạt động tín ngưỡng',
      'Chỉ dùng tuyên truyền duy ý chí mà không cần cải tạo đời sống vật chất',
      'Khuyến khích phát triển tôn giáo để thay thế khoa học'
    ],
    ans: 0,
    exp: 'Xuất phát từ lập trường duy vật, một mặt chủ trương tự do tín ngưỡng, mặt khác tiến hành cách mạng XHCN loại trừ áp bức, bất công — nguồn gốc vật chất sản sinh ra tôn giáo (Giáo trình tr. 54).'
  },
  {
    id: 50, mod: 'CHUONG1B', ref: 'Chương 1 • Mục II.3 (tr. 58-60)',
    q: 'Trong sự nghiệp đổi mới toàn diện ở Việt Nam từ Đại hội VI (1986) đến nay, triết học Mác - Lênin đóng vai trò gì?',
    opts: [
      'Là nền tảng, cơ sở thế giới quan và phương pháp luận khoa học cho quá trình đổi mới tư duy lý luận và giải quyết đúng các mối quan hệ lớn',
      'Chỉ có giá trị lịch sử trong giai đoạn đấu tranh giải phóng dân tộc trước năm 1975',
      'Cung cấp sẵn mọi mô hình kinh tế chi tiết mà không cần tổng kết thực tiễn Việt Nam',
      'Chỉ áp dụng cho lĩnh vực văn hóa nghệ thuật, không liên quan đến đổi mới kinh tế'
    ],
    ans: 0,
    exp: 'Công cuộc đổi mới ở Việt Nam được mở đường bằng đổi mới tư duy lý luận trên nền tảng thế giới quan, phương pháp luận triết học Mác - Lênin (Giáo trình tr. 58-60).'
  },

  // ================= CHUYÊN ĐỀ 3: CHUONG2A (25 CÂU) =================
  {
    id: 51, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.a (tr. 61-62)',
    q: 'Điểm hạn chế chung của các nhà triết học duy vật thời Cổ đại khi quan niệm về phạm trù vật chất là gì?',
    opts: [
      'Đồng nhất vật chất với một hay một vài dạng vật thể cụ thể, hữu hình, cảm tính (như nước, lửa, không khí, nguyên tử...)',
      'Phủ nhận sự tồn tại khách quan của thế giới vật chất bên ngoài con người',
      'Coi vật chất là sản phẩm của ý niệm tuyệt đối sinh ra',
      'Đồng nhất vật chất với năng lượng phi vật chất'
    ],
    ans: 0,
    exp: 'Các nhà duy vật thời Cổ đại quy vật chất về một hay một vài dạng cụ thể của nó (nước của Thales, lửa của Heraclitus, nguyên tử của Democritus...) mang tính trực quan, chất phác (Giáo trình tr. 61-62).'
  },
  {
    id: 52, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.a (tr. 62)',
    q: 'Nhà triết học Hy Lạp cổ đại Anaximander quan niệm cơ sở đầu tiên của mọi vật trong vũ trụ là gì?',
    opts: ['Apeirôn — một dạng vật chất đơn nhất, vô định, vô hạn và tồn tại vĩnh viễn', 'Nước — khởi nguyên của vạn vật', 'Lửa — nguồn gốc biến hóa không ngừng', 'Các con số hài hòa'],
    ans: 0,
    exp: 'Anaximander cho rằng cơ sở đầu tiên của mọi vật là Apeirôn — dạng vật chất đơn nhất, vô định, vô hạn, tồn tại vĩnh viễn và luôn vận động (Giáo trình tr. 62).'
  },
  {
    id: 53, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.a (tr. 62)',
    q: 'Bước tiến quan trọng nhất của chủ nghĩa duy vật thời Cổ đại về phạm trù vật chất thuộc về học thuyết của ai?',
    opts: ['Thuyết Nguyên tử của Lơxíp và Đêmôcrít', 'Thuyết Ngũ hành của Trung Quốc cổ đại', 'Thuyết Tứ đại của Ấn Độ cổ đại', 'Thuyết Không của Phật giáo'],
    ans: 0,
    exp: 'Định nghĩa vật chất của Lơxíp và Đêmôcrít (Thuyết Nguyên tử) là bước tiến quan trọng nhất của CNDV Cổ đại, như một dự báo khoa học tài tình về cấu trúc vật chất (Giáo trình tr. 62).'
  },
  {
    id: 54, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.a (tr. 63)',
    q: 'Chủ nghĩa duy vật siêu hình thế kỷ XVII - XVIII thường đồng nhất vật chất với thuộc tính nào?',
    opts: ['Khối lượng và giải thích mọi hiện tượng theo chuẩn mực thuần túy cơ học', 'Cảm giác và ý thức cá nhân', 'Trường hấp dẫn và sóng lượng tử', 'Hoạt động thực tiễn xã hội'],
    ans: 0,
    exp: 'Các nhà duy vật cận đại chịu chi phối của cơ học cổ điển nên thường đồng nhất vật chất với khối lượng và giải thích vạn vật theo chuẩn mực thuần túy cơ học (Giáo trình tr. 63).'
  },
  {
    id: 55, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.b (tr. 63-64)',
    q: 'Những phát minh vật lý cuối thế kỷ XIX - đầu thế kỷ XX (tia X, phóng xạ, điện tử, thuyết tương đối) đã chứng minh điều gì?',
    opts: [
      'Nguyên tử không phải phần tử nhỏ nhất bất biến mà có thể phân chia, chuyển hóa; chỉ giới hạn nhận thức cũ bị vượt qua chứ vật chất không biến mất',
      'Vật chất đã tiêu tan và biến thành năng lượng phi vật chất',
      'Chủ nghĩa duy vật đã hoàn toàn lỗi thời và bị bác bỏ',
      'Không gian và thời gian hoàn toàn bất biến, tách rời vật chất'
    ],
    ans: 0,
    exp: 'Các phát minh chứng tỏ nguyên tử có thể phân chia và khối lượng, không-thời gian biến đổi cùng vận động vật chất; giới hạn nhận thức cũ mất đi chứ không phải vật chất mất đi (Giáo trình tr. 63-67).'
  },
  {
    id: 56, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.b (tr. 64)',
    q: 'Theo V.I.Lênin, thực chất của cuộc khủng hoảng vật lý học hiện đại cuối thế kỷ XIX - đầu thế kỷ XX là gì?',
    opts: [
      'Sự đảo lộn của những quy luật cũ và sự thay thế chủ nghĩa duy vật bằng chủ nghĩa duy tâm và chủ nghĩa bất khả tri (chủ nghĩa duy tâm vật lý học)',
      'Sự cạn kiệt các đề tài nghiên cứu trong vật lý học thực nghiệm',
      'Sự thắng lợi của chủ nghĩa duy vật biện chứng trong toàn bộ giới vật lý',
      'Sự sụp đổ của toán học cổ điển'
    ],
    ans: 0,
    exp: 'V.I.Lênin chỉ rõ thực chất cuộc khủng hoảng vật lý học hiện đại là sự đảo lộn các quy luật cũ và việc nhiều nhà khoa học trượt từ CNDV siêu hình sang chủ nghĩa duy tâm và bất khả tri (Giáo trình tr. 64).'
  },
  {
    id: 57, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.c (tr. 65)',
    q: 'Vì sao V.I.Lênin phải dùng phương pháp đặc biệt (định nghĩa vật chất thông qua khái niệm đối lập là ý thức) để định nghĩa phạm trù vật chất?',
    opts: [
      'Vì vật chất là phạm trù triết học rộng nhất, rộng đến cùng cực nên không có khái niệm nào rộng hơn để quy nó vào',
      'Vì vật chất không tồn tại thực tế nên phải mượn ý thức để mô tả',
      'Vì các nhà khoa học tự nhiên chưa phát hiện ra nguyên tử',
      'Vì vật chất và ý thức hoàn toàn đồng nhất với nhau'
    ],
    ans: 0,
    exp: 'Vật chất là phạm trù rộng đến cùng cực, không có khái niệm nào rộng hơn nên không thể định nghĩa theo cách thông thường mà phải đối lập với ý thức trên phương diện nhận thức luận (Giáo trình tr. 65).'
  },
  {
    id: 58, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.c (tr. 65-67)',
    q: 'Định nghĩa vật chất của V.I.Lênin bao hàm ba nội dung cơ bản nào?',
    opts: [
      'Vật chất là thực tại khách quan; tác động vào giác quan đem lại cảm giác; ý thức chẳng qua chỉ là sự phản ánh của vật chất',
      'Vật chất là nguyên tử; có khối lượng bất biến; tồn tại trong không gian rỗng',
      'Vật chất là giới tự nhiên; do ý niệm tuyệt đối sinh ra; không thể nhận thức được',
      'Vật chất là năng lượng; tồn tại lệ thuộc vào cảm giác; do con người sáng tạo'
    ],
    ans: 0,
    exp: 'Ba nội dung cơ bản: (1) Vật chất là thực tại khách quan; (2) Tác động vào giác quan con người đem lại cảm giác; (3) Ý thức chỉ là sự phản ánh của vật chất (Giáo trình tr. 65-67).'
  },
  {
    id: 59, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.c (tr. 68)',
    q: 'Định nghĩa vật chất của V.I.Lênin có ý nghĩa gì đối với khoa học xã hội và chủ nghĩa duy vật lịch sử?',
    opts: [
      'Cung cấp cơ sở khoa học để xác định vật chất trong lĩnh vực xã hội (điều kiện sinh hoạt vật chất và quan hệ vật chất xã hội), gắn kết CNDVBC với CNDVLS',
      'Chứng minh đời sống xã hội chỉ do ý thức và tư tưởng của các vĩ nhân quyết định',
      'Quy mọi quy luật xã hội về quy luật sinh học và vật lý',
      'Tách rời hoàn toàn tự nhiên và xã hội thành hai thế giới độc lập'
    ],
    ans: 0,
    exp: 'Định nghĩa của Lênin là cơ sở xác định vật chất trong xã hội (tồn tại xã hội, quan hệ vật chất xã hội), liên kết CNDVBC và CNDVLS thành một hệ thống thống nhất (Giáo trình tr. 68).'
  },
  {
    id: 60, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.d (tr. 68-69)',
    q: 'Theo chủ nghĩa duy vật biện chứng, vận động là gì?',
    opts: [
      'Là phương thức tồn tại của vật chất, thuộc tính cố hữu của vật chất, bao gồm mọi sự biến đổi nói chung trong vũ trụ',
      'Chỉ là sự dịch chuyển vị trí cơ học của vật thể trong không gian',
      'Là trạng thái tạm thời của vật chất do một lực lượng bên ngoài tác động vào',
      'Là sự vận động thuần túy của tư duy không gắn với vật chất'
    ],
    ans: 0,
    exp: 'Ph.Ăngghen định nghĩa vận động là phương thức tồn tại của vật chất, thuộc tính cố hữu của vật chất, bao gồm mọi sự thay đổi từ dịch chuyển vị trí đơn giản đến tư duy (Giáo trình tr. 68).'
  },
  {
    id: 61, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.d (tr. 70)',
    q: 'Ph.Ăngghen đã phân chia vận động của vật chất thành năm hình thức cơ bản theo trình tự từ thấp đến cao nào?',
    opts: [
      'Cơ học, vật lý, hóa học, sinh học và xã hội',
      'Vật lý, cơ học, sinh học, hóa học và tư duy',
      'Tự nhiên, kinh tế, chính trị, văn hóa và tư tưởng',
      'Đứng im, dịch chuyển, biến đổi, phát triển và tiêu vong'
    ],
    ans: 0,
    exp: 'Ph.Ăngghen chia vận động thành 5 hình thức cơ bản từ thấp đến cao: cơ học, vật lý, hóa học, sinh học và xã hội (Giáo trình tr. 70).'
  },
  {
    id: 62, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.d (tr. 70-71)',
    q: 'Sai lầm của "chủ nghĩa cơ giới" và "chủ nghĩa Đácuyn xã hội" khi xem xét các hình thức vận động của vật chất là gì?',
    opts: [
      'Quy hình thức vận động phức tạp, cao hơn về hình thức vận động giản đơn, thấp hơn (quy mọi vận động về cơ học hoặc quy vận động xã hội về sinh học)',
      'Tuyệt đối hóa sự tách rời giữa các hình thức vận động, phủ nhận mối liên hệ phát sinh giữa chúng',
      'Thừa nhận sự khác nhau về chất giữa vận động xã hội và vận động sinh học',
      'Phủ nhận hoàn toàn sự tồn tại của vận động cơ học'
    ],
    ans: 0,
    exp: 'Chủ nghĩa cơ giới quy mọi vận động thành cơ học; chủ nghĩa Đácuyn xã hội quy vận động xã hội thành sinh học — đều mắc sai lầm quy hình thức vận động cao về hình thức thấp (Giáo trình tr. 70-71).'
  },
  {
    id: 63, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.d (tr. 71-72)',
    q: 'Quan điểm của chủ nghĩa duy vật biện chứng về mối quan hệ giữa vận động và đứng im là gì?',
    opts: [
      'Vận động là tuyệt đối, vĩnh viễn; đứng im là tương đối, tạm thời và là một trạng thái đặc biệt của vận động (vận động trong thăng bằng)',
      'Đứng im là tuyệt đối, còn vận động chỉ là hiện tượng tạm thời',
      'Vận động và đứng im loại trừ nhau hoàn toàn, ở đâu có đứng im thì không có vận động',
      'Đứng im xảy ra đồng thời trong mọi mối quan hệ và đối với mọi hình thức vận động'
    ],
    ans: 0,
    exp: 'Vận động là tuyệt đối, còn đứng im là tương đối, tạm thời (chỉ xảy ra trong một quan hệ, một hình thức vận động nhất định), là biểu hiện của vận động trong thăng bằng (Giáo trình tr. 71-72).'
  },
  {
    id: 64, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.d (tr. 72-73)',
    q: 'Theo chủ nghĩa duy vật biện chứng, không gian và thời gian có tính chất gì?',
    opts: [
      'Là hình thức tồn tại khách quan của vật chất vận động, không tách rời vật chất; vô tận xét về phạm vi chung nhưng hữu hạn với từng sự vật cụ thể',
      'Là "cái thùng rỗng" bất biến chứa đựng vật chất bên trong như quan niệm của Niutơn',
      'Là sản phẩm chủ quan do cảm giác của con người sắp xếp tạo ra (như Cantơ, Makhơ)',
      'Có thể tồn tại không gian và thời gian thuần túy tách rời hoàn toàn vật chất'
    ],
    ans: 0,
    exp: 'Không gian và thời gian là hình thức tồn tại khách quan của vật chất vận động, gắn liền với vật chất (ba chiều không gian, một chiều thời gian), vô tận nói chung nhưng hữu hạn với sự vật cụ thể (Giáo trình tr. 72-73).'
  },
  {
    id: 65, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.1.e (tr. 74-76)',
    q: 'Chủ nghĩa duy vật biện chứng khẳng định thế giới thống nhất ở tính chất nào?',
    opts: [
      'Thế giới thống nhất ở tính vật chất của nó: chỉ có một thế giới duy nhất là thế giới vật chất tồn tại khách quan, vĩnh viễn',
      'Thế giới thống nhất ở sự tồn tại nói chung (bao gồm cả thế giới siêu nhiên)',
      'Thế giới thống nhất ở ý niệm tuyệt đối và tinh thần vũ trụ',
      'Thế giới thống nhất ở cảm giác chủ quan của con người'
    ],
    ans: 0,
    exp: 'Tồn tại của thế giới là tiền đề, nhưng cơ sở của sự thống nhất của thế giới là ở tính vật chất của nó — chỉ có một thế giới duy nhất và thống nhất là thế giới vật chất (Giáo trình tr. 74-76).'
  },
  {
    id: 66, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.a (tr. 77-81)',
    q: 'Theo chủ nghĩa duy vật biện chứng, sự ra đời của ý thức bắt nguồn từ những nguồn gốc nào?',
    opts: [
      'Nguồn gốc tự nhiên (bộ óc người và thế giới khách quan tác động vào bộ óc) và nguồn gốc xã hội (lao động và ngôn ngữ)',
      'Chỉ do sự tiến hóa sinh học thuần túy của bộ óc động vật bậc cao',
      'Do một lực lượng siêu nhiên ban tặng sẵn cho con người từ khi mới sinh',
      'Chỉ do ngôn ngữ và giao tiếp xã hội mà không cần bộ óc vật chất'
    ],
    ans: 0,
    exp: 'Ý thức có nguồn gốc tự nhiên (điều kiện cần: bộ óc người và sự phản ánh thế giới khách quan) và nguồn gốc xã hội (điều kiện đủ, quyết định trực tiếp: lao động và ngôn ngữ) (Giáo trình tr. 77-81).'
  },
  {
    id: 67, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.a (tr. 78)',
    q: 'Trình độ phản ánh của thế giới vật chất phát triển qua các bậc thang từ thấp đến cao nào?',
    opts: [
      'Phản ánh vật lý, hóa học (vô sinh) → Phản ánh sinh học (kích thích, phản xạ, tâm lý động vật) → Ý thức (chỉ có ở bộ óc người)',
      'Phản ánh sinh học → Phản ánh cơ học → Tâm lý động vật → Phản ánh hóa học',
      'Ý thức → Tâm lý động vật → Phản ánh sinh học → Phản ánh vật lý',
      'Kích thích → Ý thức → Phản xạ → Tâm lý'
    ],
    ans: 0,
    exp: 'Lịch sử tiến hóa của thuộc tính phản ánh đi từ phản ánh vật lý, hóa học (giới vô sinh) → phản ánh sinh học (kích thích ở thực vật, phản xạ ở động vật có hệ thần kinh, tâm lý ở động vật bậc cao) → ý thức ở con người (Giáo trình tr. 78).'
  },
  {
    id: 68, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.a (tr. 79-80)',
    q: 'Hai động lực xã hội trực tiếp thúc đẩy sự chuyển biến bộ óc vượn thành bộ óc người và hình thành ý thức là gì?',
    opts: ['Lao động và ngôn ngữ', 'Tôn giáo và nghệ thuật', 'Thương mại và tiền tệ', 'Chiến tranh và nhà nước'],
    ans: 0,
    exp: 'Ph.Ăngghen khẳng định: "Trước hết là lao động; sau lao động và đồng thời với lao động là ngôn ngữ; đó là hai sức kích thích chủ yếu..." làm nảy sinh ý thức (Giáo trình tr. 79).'
  },
  {
    id: 69, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.a (tr. 80)',
    q: 'Trong mối quan hệ với tư duy và ý thức, ngôn ngữ giữ vai trò gì?',
    opts: [
      'Là hệ thống tín hiệu vật chất mang nội dung ý thức, là "vỏ vật chất" của tư duy, vừa là phương tiện giao tiếp vừa là công cụ của tư duy',
      'Là thực thể tinh thần tồn tại độc lập bên ngoài vật chất',
      'Chỉ là phương tiện giao tiếp thuần túy, không tham gia vào quá trình tư duy trừu tượng',
      'Là sản phẩm bẩm sinh có sẵn ở mọi loài động vật có vú'
    ],
    ans: 0,
    exp: 'Ngôn ngữ là hệ thống tín hiệu vật chất mang nội dung ý thức, trở thành "vỏ vật chất" của tư duy, vừa là phương tiện giao tiếp vừa là công cụ của tư duy (Giáo trình tr. 80).'
  },
  {
    id: 70, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.b (tr. 81-83)',
    q: 'Theo chủ nghĩa duy vật biện chứng, bản chất của ý thức là gì?',
    opts: [
      'Là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo hiện thực khách quan của óc người',
      'Là một dạng vật chất đặc biệt do bộ óc tiết ra như gan tiết ra mật',
      'Là sự sao chép thụ động, máy móc y nguyên sự vật như soi gương',
      'Là thực thể tinh thần độc lập tự sinh ra toàn bộ thế giới vật chất'
    ],
    ans: 0,
    exp: 'Bản chất ý thức là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo hiện thực khách quan của óc người (Giáo trình tr. 81).'
  },
  {
    id: 71, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.c (tr. 83-84)',
    q: 'Khi xem xét các lớp cấu trúc của ý thức (tri thức, tình cảm, niềm tin, ý chí...), yếu tố nào là nhân tố cơ bản, cốt lõi nhất?',
    opts: ['Tri thức', 'Tình cảm', 'Vô thức', 'Bản năng'],
    ans: 0,
    exp: 'Trong các yếu tố hợp thành ý thức, tri thức là nhân tố cơ bản, cốt lõi nhất; ý thức mà không bao hàm tri thức thì chỉ là sự trừu tượng trống rỗng (Giáo trình tr. 83).'
  },
  {
    id: 72, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.c (tr. 84-86)',
    q: 'Khi xem xét ý thức theo chiều sâu nội tâm (tự ý thức, tiềm thức, vô thức), đâu là điểm khác biệt giữa tiềm thức và vô thức?',
    opts: [
      'Tiềm thức là những tri thức đã có từ trước chuyển thành kỹ năng, thói quen ở tầng sâu; vô thức là những hiện tượng tâm lý ngoài phạm vi lý trí điều khiển (bản năng, giấc mơ, lỡ lời...)',
      'Tiềm thức chỉ có ở động vật, còn vô thức chỉ có ở người máy',
      'Vô thức quyết định toàn bộ hành vi đạo đức và lý tưởng của con người',
      'Tiềm thức và vô thức hoàn toàn tách rời khỏi đời sống có ý thức của con người'
    ],
    ans: 0,
    exp: 'Tiềm thức là tri thức đã có trở thành kỹ năng nằm ở tầng sâu ý thức; vô thức là hiện tượng tâm lý nằm ngoài sự điều khiển của lý trí (bản năng, giấc mơ, lỡ lời...) nhưng vẫn chịu sự điều chỉnh của ý thức (Giáo trình tr. 85-86).'
  },
  {
    id: 73, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.2.c (tr. 86)',
    q: 'Về vấn đề "Trí tuệ nhân tạo" (AI) và người máy thông minh, quan điểm của triết học Mác - Lênin khẳng định điều gì?',
    opts: [
      'Máy móc chỉ là kết cấu kỹ thuật vật lý do con người lập trình; ý thức mang bản chất xã hội chỉ có ở bộ óc con người nên AI không thể có ý thức như người',
      'Trí tuệ nhân tạo hiện đại đã có đầy đủ ý thức xã hội và tình cảm như con người',
      'Bộ óc người cũng chỉ là một cỗ máy cơ học thuần túy giống máy tính điện tử',
      'Người máy thông minh sẽ sớm thay thế hoàn toàn vai trò chủ thể sáng tạo của con người'
    ],
    ans: 0,
    exp: '"Người máy thông minh" thực chất chỉ là quá trình vật lý được con người lập trình; ý thức mang bản chất xã hội chỉ có ở con người với tư cách thực thể tự nhiên - xã hội (Giáo trình tr. 86).'
  },
  {
    id: 74, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.3.b (tr. 89-92)',
    q: 'Trong mối quan hệ biện chứng giữa vật chất và ý thức, vai trò quyết định của vật chất đối với ý thức thể hiện ở những khía cạnh nào?',
    opts: [
      'Vật chất quyết định nguồn gốc, nội dung, bản chất và sự vận động, phát triển của ý thức',
      'Vật chất chỉ quyết định nguồn gốc sinh học, còn nội dung ý thức do ý thức tự sinh ra',
      'Vật chất quyết định ý thức một chiều, còn ý thức hoàn toàn thụ động không tác động lại',
      'Vật chất và ý thức ngang bằng nhau, không cái nào quyết định cái nào'
    ],
    ans: 0,
    exp: 'Vật chất quyết định ý thức trên 4 phương diện: nguồn gốc của ý thức, nội dung của ý thức, bản chất của ý thức và sự vận động, phát triển của ý thức (Giáo trình tr. 89-90).'
  },
  {
    id: 75, mod: 'CHUONG2A', ref: 'Chương 2 • Mục I.3.b (tr. 91-92)',
    q: 'Từ mối quan hệ biện chứng giữa vật chất và ý thức, triết học Mác - Lênin rút ra nguyên tắc phương pháp luận cơ bản nào?',
    opts: [
      'Tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan (chống chủ quan duy ý chí và chống thụ động, ỷ lại)',
      'Tuyệt đối hóa nhân tố chủ quan, hành động theo ý muốn bất chấp quy luật khách quan',
      'Chủ nghĩa khách quan thụ động, ngồi chờ điều kiện vật chất tự biến đổi',
      'Chỉ coi trọng giáo dục tư tưởng mà xem nhẹ phát triển kinh tế - vật chất'
    ],
    ans: 0,
    exp: 'Nguyên tắc phương pháp luận rút ra là: tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan, khắc phục cả bệnh chủ quan duy ý chí lẫn thái độ thụ động, ỷ lại (Giáo trình tr. 92).'
  },

  // ================= CHUYÊN ĐỀ 4: CHUONG2B (25 CÂU) =================
  {
    id: 76, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.1.a (tr. 93-94)',
    q: 'Sự khác nhau và mối quan hệ giữa biện chứng khách quan và biện chứng chủ quan là gì?',
    opts: [
      'Biện chứng khách quan là biện chứng của bản thân thế giới vật chất; biện chứng chủ quan là tư duy biện chứng phản ánh biện chứng khách quan và chịu sự quy định của nó',
      'Biện chứng chủ quan quyết định và tạo ra biện chứng khách quan',
      'Hai loại biện chứng này hoàn toàn trùng khít nhau 100%, không có tính độc lập tương đối',
      'Biện chứng khách quan chỉ có trong xã hội, còn biện chứng chủ quan chỉ có trong tự nhiên'
    ],
    ans: 0,
    exp: 'Biện chứng khách quan chi phối toàn bộ thế giới tồn tại độc lập với ý thức; biện chứng chủ quan là tư duy biện chứng phản ánh biện chứng khách quan và có tính độc lập tương đối (Giáo trình tr. 93-94).'
  },
  {
    id: 77, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.1.b (tr. 94-95)',
    q: 'V.I.Lênin chỉ ra đâu là "hạt nhân" của phép biện chứng duy vật?',
    opts: [
      'Học thuyết về sự thống nhất (và đấu tranh) của các mặt đối lập',
      'Học thuyết về sự chuyển hóa từ lượng sang chất',
      'Cặp phạm trù nguyên nhân và kết quả',
      'Nguyên lý về tính thống nhất vật chất của thế giới'
    ],
    ans: 0,
    exp: 'V.I.Lênin định nghĩa vắn tắt: "Có thể định nghĩa vắn tắt phép biện chứng là học thuyết về sự thống nhất của các mặt đối lập. Như thế là nắm được hạt nhân của phép biện chứng" (Giáo trình tr. 94).'
  },
  {
    id: 78, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.a (tr. 95-96)',
    q: 'Cơ sở của sự tồn tại đa dạng các mối liên hệ phổ biến giữa các sự vật, hiện tượng trong thế giới là gì?',
    opts: [
      'Tính thống nhất vật chất của thế giới',
      'Ý niệm tuyệt đối của tinh thần vũ trụ (như Hegel quan niệm)',
      'Cảm giác chủ quan của con người (như Berkeley quan niệm)',
      'Sự sắp đặt ngẫu nhiên của các nhà khoa học'
    ],
    ans: 0,
    exp: 'Cơ sở của sự tồn tại đa dạng các mối liên hệ phổ biến là tính thống nhất vật chất của thế giới; mọi sự vật đều là dạng tồn tại khác nhau của một thế giới vật chất duy nhất (Giáo trình tr. 96-97).'
  },
  {
    id: 79, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.a (tr. 97)',
    q: 'Mối liên hệ phổ biến có những tính chất cơ bản nào?',
    opts: [
      'Tính khách quan, tính phổ biến và tính đa dạng, phong phú',
      'Tính chủ quan, tính bất biến và tính đơn nhất',
      'Tính tĩnh tại, tính cô lập và tính ngẫu nhiên thuần túy',
      'Tính siêu nhiên, tính thần bí và tính vĩnh cửu bất biến'
    ],
    ans: 0,
    exp: 'Phép biện chứng duy vật khẳng định ba tính chất của mối liên hệ phổ biến: tính khách quan, tính phổ biến và tính đa dạng, phong phú (Giáo trình tr. 97).'
  },
  {
    id: 80, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.a (tr. 98)',
    q: 'Nguyên tắc toàn diện đối lập với những sai lầm nào trong nhận thức và thực tiễn?',
    opts: [
      'Quan điểm phiến diện một chiều, thuật ngụy biện (đánh tráo cơ bản thành không cơ bản) và chủ nghĩa chiết trung (lắp ghép vô nguyên tắc)',
      'Nguyên tắc lịch sử - cụ thể và nguyên tắc phát triển',
      'Phương pháp phân tích và tổng hợp khoa học',
      'Quan điểm khách quan và quan điểm thực tiễn'
    ],
    ans: 0,
    exp: 'Quan điểm toàn diện đối lập với quan điểm phiến diện, một chiều, thuật ngụy biện và chủ nghĩa chiết trung (Giáo trình tr. 98).'
  },
  {
    id: 81, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.a (tr. 98-99)',
    q: 'Theo phép biện chứng duy vật, khái niệm "phát triển" khác với "vận động" nói chung ở điểm căn bản nào?',
    opts: [
      'Phát triển chỉ khái quát khuynh hướng vận động đi lên — từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới cao hơn',
      'Mọi sự vận động, kể cả thụt lùi hay tuần hoàn khép kín, đều là phát triển',
      'Phát triển chỉ là sự tăng giảm đơn thuần về số lượng mà không đổi về chất',
      'Phát triển diễn ra bên ngoài không gian và thời gian'
    ],
    ans: 0,
    exp: 'Phát triển là vận động nhưng không phải mọi vận động đều là phát triển, mà chỉ vận động theo khuynh hướng đi lên, tạo ra chất mới cao hơn mới là phát triển (Giáo trình tr. 98).'
  },
  {
    id: 82, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.a (tr. 99-100)',
    q: 'Hình thức và khuynh hướng chung của sự phát triển diễn ra như thế nào?',
    opts: [
      'Tiến lên theo đường xoáy ốc, có kế thừa, quanh co, phức tạp, thậm chí có bước thụt lùi tương đối nhưng xu hướng chung là đi lên',
      'Đi lên theo một đường thẳng tắp, đều đặn và không bao giờ có bước thụt lùi tạm thời',
      'Vận động theo vòng tròn khép kín, lặp lại nguyên si cái cũ',
      'Phủ định sạch trơn mọi yếu tố của cái cũ để sinh ra từ hư vô'
    ],
    ans: 0,
    exp: 'Đặc điểm chung của sự phát triển là tính tiến lên theo đường xoáy ốc, có kế thừa, vừa dần dần vừa có bước nhảy vọt, mang tính quanh co, phức tạp (Giáo trình tr. 99).'
  },
  {
    id: 83, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.a (tr. 100)',
    q: 'Nguyên tắc phát triển đòi hỏi chủ thể nhận thức và hành động phải tuân thủ yêu cầu nào?',
    opts: [
      'Đặt đối tượng trong sự vận động để dự báo xu hướng, sớm phát hiện và ủng hộ cái mới hợp quy luật, chống bảo thủ trì trệ và biết kế thừa có chọn lọc',
      'Chỉ nhìn nhận sự vật ở trạng thái tĩnh hiện tại, kiên quyết giữ nguyên cái cũ',
      'Phủ định sạch trơn toàn bộ quá khứ để xây dựng cái mới một cách nóng vội',
      'Áp dụng một biện pháp duy nhất cho mọi giai đoạn phát triển khác nhau'
    ],
    ans: 0,
    exp: 'Nguyên tắc phát triển yêu cầu xem xét sự vật trong sự vận động đi lên, phân chia giai đoạn phù hợp, ủng hộ cái mới hợp quy luật, chống bảo thủ trì trệ và kế thừa tích cực (Giáo trình tr. 100).'
  },
  {
    id: 84, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 101)',
    q: 'Trong cặp phạm trù Cái riêng và Cái chung, "Cái đơn nhất" được định nghĩa là gì?',
    opts: [
      'Phạm trù dùng để chỉ các mặt, các đặc điểm chỉ vốn có ở một sự vật, hiện tượng (một cái riêng) nào đó mà không lặp lại ở sự vật, hiện tượng nào khác',
      'Phạm trù dùng để chỉ một sự vật, hiện tượng nhất định tồn tại độc lập',
      'Phạm trù dùng để chỉ những thuộc tính lặp lại ở nhiều sự vật, hiện tượng khác nhau',
      'Phạm trù chỉ khái niệm trừu tượng tồn tại độc lập bên ngoài sự vật'
    ],
    ans: 0,
    exp: 'Cái đơn nhất chỉ các mặt, đặc điểm chỉ vốn có ở một cái riêng nào đó mà không lặp lại ở cái riêng nào khác; còn cái chung là mặt lặp lại ở nhiều cái riêng (Giáo trình tr. 101).'
  },
  {
    id: 85, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 101-102)',
    q: 'Chủ nghĩa duy vật biện chứng giải quyết mối quan hệ giữa Cái riêng, Cái chung và Cái đơn nhất như thế nào?',
    opts: [
      'Cái chung chỉ tồn tại trong cái riêng, thông qua cái riêng biểu hiện sự tồn tại của mình; cái riêng là cái toàn bộ còn cái chung là bộ phận',
      'Cái chung tồn tại độc lập bên ngoài cái riêng như một thực thể tinh thần (quan điểm duy thực)',
      'Cái chung không tồn tại thực, chỉ là tên gọi chủ quan do con người đặt ra (quan điểm duy danh)',
      'Cái đơn nhất và cái chung không bao giờ có thể chuyển hóa cho nhau'
    ],
    ans: 0,
    exp: 'Cái chung và cái đơn nhất đều chỉ tồn tại trong cái riêng; cái riêng là cái toàn bộ, cái chung là bộ phận; trong điều kiện nhất định cái đơn nhất và cái chung có thể chuyển hóa cho nhau (Giáo trình tr. 102).'
  },
  {
    id: 86, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 103)',
    q: 'Ý nghĩa phương pháp luận quan trọng rút ra từ sự chuyển hóa giữa Cái đơn nhất và Cái chung là gì?',
    opts: [
      'Tạo điều kiện thuận lợi để "cái đơn nhất" có lợi cho con người trở thành "cái chung" và "cái chung" bất lợi trở thành "cái đơn nhất"',
      'Áp dụng rập khuôn nguyên xi một kinh nghiệm từ nơi này sang nơi khác mà không cần cá biệt hóa',
      'Xóa bỏ mọi cái đơn nhất để tất cả các sự vật trở nên giống hệt nhau',
      'Chỉ nghiên cứu cái chung mà bỏ qua hoàn toàn cái riêng'
    ],
    ans: 0,
    exp: 'Vì cái đơn nhất và cái chung có thể chuyển hóa lẫn nhau, trong thực tiễn cần tạo điều kiện biến cái đơn nhất có lợi thành cái chung và cái chung bất lợi thành cái đơn nhất (Giáo trình tr. 103).'
  },
  {
    id: 87, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 103)',
    q: 'Phân biệt chính xác phạm trù "Nguyên nhân" và "Nguyên cớ" / "Điều kiện" theo phép biện chứng duy vật là gì?',
    opts: [
      'Nguyên nhân là sự tác động lẫn nhau giữa các mặt trong một sự vật hoặc giữa các sự vật gây ra biến đổi nhất định; còn điều kiện là yếu tố giúp nguyên nhân phát huy tác dụng',
      'Bất cứ cái gì xuất hiện trước về mặt thời gian đều là nguyên nhân của cái xuất hiện sau',
      'Nguyên nhân và kết quả không bao giờ có thể đổi chỗ, chuyển hóa cho nhau',
      'Một kết quả bao giờ cũng chỉ do một nguyên nhân duy nhất sinh ra'
    ],
    ans: 0,
    exp: 'Nguyên nhân là sự tác động lẫn nhau gây ra biến đổi nhất định (kết quả); không được đồng nhất sự kế tiếp về thời gian (ngày và đêm) với quan hệ nhân quả (Giáo trình tr. 103-104).'
  },
  {
    id: 88, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 104)',
    q: 'Khi một sự vật, hiện tượng do nhiều nguyên nhân sinh ra, ý nghĩa phương pháp luận đòi hỏi chúng ta phải dựa vào loại nguyên nhân nào là trước hết?',
    opts: [
      'Nguyên nhân chủ yếu và nguyên nhân bên trong',
      'Nguyên nhân thứ yếu và nguyên nhân ngẫu nhiên bên ngoài',
      'Bất kỳ nguyên nhân nào xuất hiện gần nhất về thời gian',
      'Chỉ dựa vào nguyên nhân bên ngoài để cải tạo sự vật'
    ],
    ans: 0,
    exp: 'Trong số các nguyên nhân sinh ra sự vật, có nguyên nhân chủ yếu và thứ yếu, bên trong và bên ngoài; trong nhận thức và hành động cần dựa vào nguyên nhân chủ yếu và nguyên nhân bên trong (Giáo trình tr. 105).'
  },
  {
    id: 89, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 105)',
    q: 'Phạm trù "Tất nhiên" và "Ngẫu nhiên" khác nhau ở nguồn gốc quy định như thế nào?',
    opts: [
      'Tất nhiên do nguyên nhân cơ bản bên trong sự vật quy định, nhất định phải xảy ra như thế; ngẫu nhiên do hoàn cảnh bên ngoài quy định, có thể xảy ra hoặc không',
      'Tất nhiên là cái có nguyên nhân, còn ngẫu nhiên là hiện tượng hoàn toàn không có nguyên nhân',
      'Tất nhiên chỉ tồn tại trong tự nhiên, còn ngẫu nhiên chỉ tồn tại trong xã hội',
      'Tất nhiên tồn tại thuần túy tách rời khỏi mọi cái ngẫu nhiên'
    ],
    ans: 0,
    exp: 'Tất nhiên chỉ mối liên hệ bản chất do nguyên nhân cơ bản bên trong quy định; ngẫu nhiên do nguyên nhân bên ngoài quy định (vẫn có nguyên nhân chứ không phải vô nguyên nhân) (Giáo trình tr. 105).'
  },
  {
    id: 90, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 105-106)',
    q: 'Mối quan hệ biện chứng giữa Tất nhiên và Ngẫu nhiên được thể hiện như thế nào?',
    opts: [
      'Tất nhiên bao giờ cũng vạch đường đi cho mình thông qua vô số ngẫu nhiên, còn ngẫu nhiên là hình thức biểu hiện của tất nhiên, bổ sung cho tất nhiên',
      'Tất nhiên và ngẫu nhiên tách rời nhau tuyệt đối, ranh giới giữa chúng là bất biến',
      'Ngẫu nhiên quyết định chiều hướng phát triển chủ đạo của sự vật',
      'Chỉ cần dựa vào ngẫu nhiên trong hoạt động thực tiễn mà không cần tìm tất nhiên'
    ],
    ans: 0,
    exp: 'Tất nhiên và ngẫu nhiên thống nhất hữu cơ: tất nhiên vạch đường đi qua vô số ngẫu nhiên, ngẫu nhiên là hình thức biểu hiện và làm nhịp độ phát triển nhanh hoặc chậm (Giáo trình tr. 105-106).'
  },
  {
    id: 91, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 106)',
    q: 'Ý nghĩa phương pháp luận từ cặp phạm trù Tất nhiên và Ngẫu nhiên yêu cầu điều gì trong hoạt động thực tiễn?',
    opts: [
      'Hoạt động thực tiễn phải dựa vào tất nhiên, nhưng không được bỏ qua ngẫu nhiên mà phải có phương án dự phòng trước các sự cố ngẫu nhiên bất ngờ',
      'Bỏ qua hoàn toàn mọi yếu tố ngẫu nhiên vì chúng không ảnh hưởng gì đến sự vật',
      'Chỉ trông chờ vào may rủi ngẫu nhiên để hành động',
      'Coi mọi cái chung đều đồng nhất tuyệt đối với cái tất nhiên'
    ],
    ans: 0,
    exp: 'Trong thực tiễn cần dựa vào tất nhiên, tìm ra tất nhiên thông qua nghiên cứu các ngẫu nhiên, đồng thời không bỏ qua ngẫu nhiên và phải có phương án dự phòng (Giáo trình tr. 106).'
  },
  {
    id: 92, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 106)',
    q: 'Theo phép biện chứng duy vật, phạm trù "Hình thức" của sự vật, hiện tượng được hiểu đầy đủ là gì?',
    opts: [
      'Phương thức tồn tại, biểu hiện và phát triển của sự vật; là hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung (cả cấu trúc bên trong lẫn biểu hiện bên ngoài)',
      'Chỉ là dáng vẻ bề ngoài có thể nhìn thấy bằng mắt thường của sự vật',
      'Là tổng thể tất cả các mặt, yếu tố tạo nên sự vật',
      'Là cái quyết định hoàn toàn nội dung và biến đổi trước nội dung'
    ],
    ans: 0,
    exp: 'Hình thức là phương thức tồn tại, biểu hiện và phát triển của sự vật, là hệ thống liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung — bao gồm cả cấu trúc bên trong chứ không chỉ vẻ bề ngoài (Giáo trình tr. 106).'
  },
  {
    id: 93, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 106-107)',
    q: 'Trong mối quan hệ biện chứng giữa Nội dung và Hình thức, yếu tố nào giữ vai trò quyết định và yếu tố nào tác động trở lại?',
    opts: [
      'Nội dung giữ vai trò quyết định hình thức; hình thức có tính độc lập tương đối, thúc đẩy nội dung khi phù hợp và kìm hãm nội dung khi không phù hợp',
      'Hình thức quyết định nội dung trong mọi giai đoạn phát triển',
      'Một nội dung chỉ có thể tồn tại dưới một hình thức duy nhất không bao giờ thay đổi',
      'Nội dung và hình thức luôn biến đổi đồng thời với tốc độ bằng nhau'
    ],
    ans: 0,
    exp: 'Nội dung quyết định hình thức; khi hình thức phù hợp với nội dung nó thúc đẩy nội dung phát triển, khi lạc hậu không phù hợp nó kìm hãm nội dung và tất yếu bị nội dung mới phá bỏ (Giáo trình tr. 106-107).'
  },
  {
    id: 94, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 107)',
    q: 'Ý nghĩa phương pháp luận của cặp phạm trù Nội dung và Hình thức đòi hỏi điều gì khi muốn biến đổi sự vật?',
    opts: [
      'Trước hết phải tác động làm thay đổi nội dung; đồng thời chủ động cải biến hình thức cho phù hợp với nội dung mới, sử dụng linh hoạt nhiều hình thức',
      'Chỉ cần thay đổi hình thức bên ngoài mà không cần quan tâm đến nội dung bên trong',
      'Bảo thủ giữ nguyên hình thức cũ hoặc thay đổi hình thức một cách nóng vội, tùy tiện',
      'Phủ nhận sạch trơn mọi hình thức cũ trong hoàn cảnh mới'
    ],
    ans: 0,
    exp: 'Muốn biến đổi sự vật trước hết phải làm thay đổi nội dung; theo dõi sự phù hợp giữa nội dung và hình thức để kịp thời đổi mới hình thức, tránh bảo thủ hoặc nóng vội tùy tiện (Giáo trình tr. 107).'
  },
  {
    id: 95, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 108)',
    q: 'Sự khác nhau về đặc điểm biến đổi giữa "Bản chất" và "Hiện tượng" là gì?',
    opts: [
      'Bản chất là cái tương đối ổn định, ít biến đổi hơn, gắn với cái phổ biến; hiện tượng "động" hơn, thường xuyên biến đổi và thể hiện bản chất ra bên ngoài',
      'Bản chất thường xuyên thay đổi từng giây, còn hiện tượng hoàn toàn bất biến',
      'Bản chất và hiện tượng luôn đồng nhất trực tiếp với nhau nên khoa học trở nên thừa',
      'Hiện tượng có thể tồn tại độc lập mà không thể hiện bất kỳ bản chất nào'
    ],
    ans: 0,
    exp: 'Bản chất là tổng thể các mối liên hệ khách quan, tất nhiên, tương đối ổn định bên trong; hiện tượng là biểu hiện bên ngoài, dễ biến đổi hơn và có thể cải biến, xuyên tạc bản chất (Giáo trình tr. 108).'
  },
  {
    id: 96, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 108-109)',
    q: 'Vì sao C.Mác viết: "Nếu hình thái biểu hiện và bản chất sự vật trực tiếp đồng nhất với nhau, thì mọi khoa học sẽ trở nên thừa"?',
    opts: [
      'Vì hiện tượng thường biểu hiện bản chất dưới hình thức đã bị cải biến, thậm chí xuyên tạc bởi hoàn cảnh ngẫu nhiên, nên nhận thức phải đi sâu xuyên qua hiện tượng để tìm bản chất',
      'Vì bản chất là cái thần bí con người vĩnh viễn không thể nhận thức được',
      'Vì khoa học chỉ cần dừng lại ở việc mô tả các hiện tượng bề ngoài',
      'Vì hiện tượng chỉ là ảo giác không có thật trong thế giới khách quan'
    ],
    ans: 0,
    exp: 'Hiện tượng không đồng nhất trực tiếp với bản chất mà thường biểu hiện bản chất dưới dạng cải biến; do đó nhiệm vụ của khoa học và thực tiễn là đi sâu vào bên trong làm sáng tỏ bản chất (Giáo trình tr. 108).'
  },
  {
    id: 97, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 109)',
    q: 'Phạm trù "Khả năng" và "Hiện thực" phản ánh mối quan hệ giữa các phương diện nào của sự vật?',
    opts: [
      'Khả năng phản ánh tổng thể các tiền đề của sự biến đổi, cái hiện chưa xảy ra nhưng sẽ xảy ra khi có điều kiện thích hợp; hiện thực là cái đang có, đang tồn tại',
      'Khả năng là những mong muốn viển vông không có cơ sở trong hiện thực',
      'Hiện thực chỉ bao gồm hiện thực khách quan, không bao gồm hiện thực chủ quan trong ý thức',
      'Khả năng và hiện thực tách rời nhau, hiện thực không bao chứa khả năng'
    ],
    ans: 0,
    exp: 'Khả năng phản ánh tổng thể các tiền đề hình thành hiện thực mới (cái chưa có nhưng sẽ có khi đủ điều kiện); hiện thực là cái đang tồn tại (cả hiện thực khách quan và chủ quan) (Giáo trình tr. 109).'
  },
  {
    id: 98, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 110)',
    q: 'Sự phân biệt giữa "Khả năng thực" và "Khả năng hình thức" dựa trên cơ sở nào?',
    opts: [
      'Khả năng thực bị quy định bởi những thuộc tính và mối liên hệ tất nhiên của đối tượng; khả năng hình thức bị quy định bởi các thuộc tính và mối liên hệ ngẫu nhiên',
      'Khả năng thực đã xảy ra rồi, còn khả năng hình thức chưa bao giờ xảy ra',
      'Khả năng thực thuộc về tự nhiên, còn khả năng hình thức thuộc về tư duy',
      'Khả năng hình thức là cơ sở chắc chắn nhất để lập kế hoạch hành động'
    ],
    ans: 0,
    exp: 'Khả năng thực do các thuộc tính, mối liên hệ tất nhiên quy định nên tất yếu thực hiện khi đủ điều kiện; khả năng hình thức do mối liên hệ ngẫu nhiên quy định, có thể thực hiện hoặc không (Giáo trình tr. 110).'
  },
  {
    id: 99, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.b (tr. 110-111)',
    q: 'Để lập các kế hoạch hành động trước mắt, giải quyết nhiệm vụ thực tiễn đã chín muồi, ta phải căn cứ vào loại khả năng nào?',
    opts: [
      'Khả năng cụ thể (những khả năng mà hiện tại đã có đủ điều kiện để thực hiện) và khả năng thực',
      'Khả năng trừu tượng (chưa có điều kiện thực hiện ở hiện tại)',
      'Khả năng hình thức dựa trên các yếu tố ngẫu nhiên',
      'Chỉ dựa vào khả năng mà bỏ qua hiện thực đang có'
    ],
    ans: 0,
    exp: 'Để lập kế hoạch trước mắt, cần xuất phát từ hiện thực, chú ý đến khả năng thực và khả năng cụ thể (đã có đủ điều kiện thực hiện), đồng thời chủ động tạo điều kiện chuyển hóa khả năng thành hiện thực (Giáo trình tr. 110-111).'
  },
  {
    id: 100, mod: 'CHUONG2B', ref: 'Chương 2 • Mục II.2.c (tr. 111-112)',
    q: 'Theo phép biện chứng duy vật, "Quy luật khách quan" khác với "Quy luật khoa học" ở điểm nào?',
    opts: [
      'Quy luật khách quan là mối liên hệ phổ biến, bản chất, tất yếu vốn có của thế giới tồn tại độc lập với ý thức; quy luật khoa học là sự khái quát quy luật khách quan bằng lý thuyết của con người',
      'Con người có thể tự ý xóa bỏ hoặc sáng tạo ra quy luật khách quan theo ý muốn',
      'Quy luật khoa học luôn trùng khít tuyệt đối 100% với quy luật khách quan ngay từ đầu',
      'Quy luật khách quan chỉ tồn tại khi con người đã phát hiện và đặt tên cho nó'
    ],
    ans: 0,
    exp: 'Quy luật khách quan tồn tại độc lập với ý thức con người; quy luật khoa học là sự phản ánh, khái quát quy luật khách quan trong các lý thuyết khoa học (chỉ gần đúng với quy luật khách quan) (Giáo trình tr. 111-112).'
  }
];

// State
let unlockedModules = JSON.parse(localStorage.getItem('tct_unlocked') || '["FREE"]');
let currentQuiz = [];
let currentIndex = 0;
let userAnswers = {};
let flaggedSet = new Set();
let activeModuleId = 'FREE';
let lastQuizConfig = { modId: 'FREE', count: 5, shuffle: true, customList: null };

// Init
function init() {
  const savedTheme = localStorage.getItem('tct_theme') || 'emerald';
  setTheme(savedTheme, false);
  renderModules();
  updateUnlockedBadge();
}

function setTheme(theme, save = true) {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setTheme === theme);
  });
  if (save) localStorage.setItem('tct_theme', theme);
}

function isUnlocked(modId) {
  return unlockedModules.includes(modId);
}

function updateUnlockedBadge() {
  const count = MODULES.filter(m => isUnlocked(m.id)).length;
  document.getElementById('unlockedCountBadge').textContent = `${count}/${MODULES.length}`;
}

function renderModules() {
  const container = document.getElementById('modulesContainer');
  const select = document.getElementById('customTopicSelect');
  container.innerHTML = '';
  select.innerHTML = '<option value="ALL_UNLOCKED">Tất cả chuyên đề đã mở khóa</option>';

  MODULES.forEach(mod => {
    const unlocked = isUnlocked(mod.id);
    const modQuestions = QUESTIONS.filter(q => q.mod === mod.id);

    if (unlocked) {
      const opt = document.createElement('option');
      opt.value = mod.id;
      opt.textContent = `${mod.title} (${modQuestions.length} câu)`;
      select.appendChild(opt);
    }

    const card = document.createElement('div');
    card.className = 'module-card';
    card.innerHTML = `
      <div>
        <div class="module-top">
          <span class="chapter-tag">${mod.tag}</span>
          <span class="status-pill ${unlocked ? 'status-unlocked' : 'status-locked'}">
            ${unlocked ? '✓ Đã mở khóa' : '🔒 Đang khóa'}
          </span>
        </div>
        <h3>${mod.title}</h3>
        <p class="module-desc">${mod.desc}</p>
      </div>
      <div class="module-meta">
        <span><strong>${modQuestions.length}</strong> câu hỏi chi tiết</span>
        ${unlocked
          ? `<button class="btn btn-primary btn-sm" onclick="startQuiz('${mod.id}', ${modQuestions.length}, false)">Ôn chuyên đề →</button>`
          : `<button class="btn btn-outline btn-sm" onclick="openModal()">Nhập mã mở khóa</button>`
        }
      </div>
    `;
    container.appendChild(card);
  });
}

// Modal handling
function openModal() {
  document.getElementById('codeInput').value = '';
  document.getElementById('codeFeedback').textContent = '';
  document.getElementById('accessModal').classList.add('open');
  setTimeout(() => document.getElementById('codeInput').focus(), 60);
}
function closeModal() {
  document.getElementById('accessModal').classList.remove('open');
}
function submitCode() {
  const raw = document.getElementById('codeInput').value.trim().toUpperCase();
  const fb = document.getElementById('codeFeedback');
  if (!raw) {
    fb.style.color = 'var(--danger)';
    fb.textContent = 'Vui lòng nhập mã khóa.';
    return;
  }
  const targets = CODE_MAP[raw];
  if (!targets) {
    fb.style.color = 'var(--danger)';
    fb.textContent = 'Mã truy cập không hợp lệ. Vui lòng kiểm tra lại.';
    return;
  }
  let added = 0;
  targets.forEach(id => {
    if (!unlockedModules.includes(id)) {
      unlockedModules.push(id);
      added++;
    }
  });
  localStorage.setItem('tct_unlocked', JSON.stringify(unlockedModules));
  updateUnlockedBadge();
  renderModules();
  fb.style.color = 'var(--success)';
  fb.textContent = added > 0
    ? `Mở khóa thành công ${added} chuyên đề mới!`
    : 'Các chuyên đề thuộc mã này đã được mở khóa từ trước.';
  setTimeout(closeModal, 900);
}

function resetLocks() {
  unlockedModules = ['FREE'];
  localStorage.setItem('tct_unlocked', JSON.stringify(unlockedModules));
  updateUnlockedBadge();
  renderModules();
}

// Quiz Engine
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestion(rawQ) {
  const indexed = rawQ.opts.map((text, idx) => ({ text, isCorrect: idx === rawQ.ans }));
  const shuffled = shuffleArray(indexed);
  return {
    ...rawQ,
    shuffledOpts: shuffled.map(item => item.text),
    correctIndex: shuffled.findIndex(item => item.isCorrect)
  };
}

function startQuiz(modId, count, shuffle = true, customList = null) {
  lastQuizConfig = { modId, count, shuffle, customList };
  let pool = [];
  if (customList) {
    pool = customList;
  } else if (modId === 'ALL_UNLOCKED') {
    pool = QUESTIONS.filter(q => isUnlocked(q.mod));
  } else {
    if (!isUnlocked(modId)) { openModal(); return; }
    pool = QUESTIONS.filter(q => q.mod === modId);
  }

  if (shuffle) pool = shuffleArray(pool);
  currentQuiz = pool.slice(0, count).map(prepareQuestion);
  currentIndex = 0;
  userAnswers = {};
  flaggedSet = new Set();
  activeModuleId = modId;

  const modObj = MODULES.find(m => m.id === modId);
  document.getElementById('quizModuleTitle').textContent =
    customList ? 'Luyện tập lại các câu sai' : (modObj ? modObj.title : 'Đề tổng hợp đã mở khóa');

  showView('quizView');
  renderQuestion();
  renderPalette();
}

function startCustomQuiz() {
  const topic = document.getElementById('customTopicSelect').value;
  const count = parseInt(document.getElementById('customCountSelect').value, 10);
  startQuiz(topic, count, true);
}

function restartSameQuiz() {
  startQuiz(lastQuizConfig.modId, lastQuizConfig.count, lastQuizConfig.shuffle, lastQuizConfig.customList);
}

function renderQuestion() {
  const q = currentQuiz[currentIndex];
  const total = currentQuiz.length;
  document.getElementById('quizCounterText').textContent = `Câu ${currentIndex + 1} / ${total}`;
  document.getElementById('progressBar').style.width = `${((currentIndex + 1) / total) * 100}%`;
  document.getElementById('qRefTag').textContent = q.ref;
  document.getElementById('questionText').textContent = `${currentIndex + 1}. ${q.q}`;

  const flagBtn = document.getElementById('flagBtn');
  flagBtn.textContent = flaggedSet.has(currentIndex) ? '🟠 Đã đánh dấu' : '🚩 Đánh dấu';

  const optsContainer = document.getElementById('optionsContainer');
  optsContainer.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  const chosen = userAnswers[currentIndex];
  const answered = chosen !== undefined;

  q.shuffledOpts.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.disabled = answered;
    if (answered) {
      if (idx === q.correctIndex) btn.classList.add('correct');
      else if (idx === chosen) btn.classList.add('wrong');
    }
    btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${optText}</span>`;
    btn.onclick = () => selectAnswer(idx);
    optsContainer.appendChild(btn);
  });

  const expBox = document.getElementById('explanationBox');
  if (answered) {
    expBox.classList.remove('hidden');
    document.getElementById('explanationText').textContent = q.exp;
  } else {
    expBox.classList.add('hidden');
  }

  document.getElementById('prevBtn').disabled = currentIndex === 0;
  document.getElementById('nextBtn').textContent = currentIndex === total - 1 ? 'Hoàn thành & Xem điểm' : 'Câu tiếp theo →';
  updateLiveScore();
  renderPalette();
}

function selectAnswer(optIdx) {
  if (userAnswers[currentIndex] !== undefined) return;
  userAnswers[currentIndex] = optIdx;
  renderQuestion();
}

function updateLiveScore() {
  let correct = 0;
  Object.entries(userAnswers).forEach(([idx, ans]) => {
    if (currentQuiz[idx].correctIndex === ans) correct++;
  });
  document.getElementById('liveScoreBadge').textContent = `Đúng: ${correct}/${currentQuiz.length}`;
}

function renderPalette() {
  const grid = document.getElementById('paletteGrid');
  grid.innerHTML = '';
  currentQuiz.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'pal-btn';
    btn.textContent = idx + 1;
    if (idx === currentIndex) btn.classList.add('current');
    if (flaggedSet.has(idx)) btn.classList.add('flagged');
    const chosen = userAnswers[idx];
    if (chosen !== undefined) {
      btn.classList.add(chosen === q.correctIndex ? 'ans-ok' : 'ans-bad');
    }
    btn.onclick = () => {
      currentIndex = idx;
      renderQuestion();
    };
    grid.appendChild(btn);
  });
}

function toggleFlag() {
  if (flaggedSet.has(currentIndex)) flaggedSet.delete(currentIndex);
  else flaggedSet.add(currentIndex);
  renderQuestion();
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (currentIndex < currentQuiz.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  let correct = 0, wrong = 0, skipped = 0;
  currentQuiz.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    if (chosen === undefined) skipped++;
    else if (chosen === q.correctIndex) correct++;
    else wrong++;
  });

  const pct = Math.round((correct / currentQuiz.length) * 100);
  document.getElementById('scorePercent').textContent = `${pct}%`;
  document.getElementById('statCorrect').textContent = correct;
  document.getElementById('statWrong').textContent = wrong;
  document.getElementById('statSkipped').textContent = skipped;

  const retryBtn = document.getElementById('retryWrongBtn');
  retryBtn.style.display = wrong > 0 ? 'inline-flex' : 'none';

  showView('resultView');
}

function retryWrongQuestions() {
  const wrongRaw = [];
  currentQuiz.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    if (chosen !== undefined && chosen !== q.correctIndex) {
      wrongRaw.push(QUESTIONS.find(item => item.id === q.id));
    }
  });
  if (wrongRaw.length > 0) {
    startQuiz('RETRY', wrongRaw.length, true, wrongRaw);
  }
}

function showView(viewId) {
  ['homeView', 'quizView', 'resultView'].forEach(id => {
    document.getElementById(id).classList.toggle('hidden', id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  showView('homeView');
}

init();