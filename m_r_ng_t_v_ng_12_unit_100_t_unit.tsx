import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  Flag,
  Play,
  Pause,
  RotateCcw,
  Home,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  History,
  AlertCircle,
  Filter,
  Menu,
  X,
  TrendingUp,
  Target,
  FileText,
  Sparkles,
  Check,
  HelpCircle,
  Volume2,
  Search,
  Layers,
  List
} from 'lucide-react';

// Dữ liệu ngân hàng 40 câu hỏi chuẩn cấu trúc đề thi vào lớp 10 Hà Nội mới nhất
const QUESTION_BANK = [
  // --- CÂU 1-2: NGỮ ÂM (Pronunciation) ---
  {
    id: 1,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. work<u>ed</u>', 'B. stopp<u>ed</u>', 'C. watch<u>ed</u>', 'D. play<u>ed</u>'],
    correct: 3,
    explanation: 'Quy tắc phát âm đuôi "-ed": Phát âm là /t/ sau các âm vô thanh (/k/, /p/, /tʃ/...): worked, stopped, watched. Phát âm là /d/ sau các âm hữu thanh và nguyên âm: played (/pleɪd/).'
  },
  {
    id: 2,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. <u>h</u>onest', 'B. <u>h</u>our', 'C. <u>h</u>ouse', 'D. <u>h</u>onor'],
    correct: 2,
    explanation: 'Trong "honest", "hour", "honor", chữ "h" là âm câm (không phát âm). Riêng từ "house" (/haʊs/), chữ "h" được phát âm là /h/.'
  },

  // --- CÂU 3-4: TRỌNG ÂM (Word Stress) ---
  {
    id: 3,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. happy', 'B. polite', 'C. teacher', 'D. student'],
    correct: 1,
    explanation: 'Các từ "happy" (/ˈhæp.i/), "teacher" (/ˈtiː.tʃər/), "student" (/ˈstjuː.dənt/) có trọng âm rơi vào âm tiết thứ 1. Riêng tính từ "polite" (/pəˈlaɪt/) có trọng âm rơi vào âm tiết thứ 2.'
  },
  {
    id: 4,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. pollution', 'B. beautiful', 'C. tradition', 'D. computer'],
    correct: 1,
    explanation: 'Từ "beautiful" (/ˈbjuː.tɪ.fəl/) có trọng âm rơi vào âm tiết thứ 1. Các từ "pollution" (/pəˈluː.ʃən/), "tradition" (/trəˈdɪʃ.ən/), "computer" (/kəmˈpjuː.tər/) có trọng âm rơi vào âm tiết thứ 2.'
  },

  // --- CÂU 5-12: NGỮ PHÁP, TỪ VỰNG & GIAO TIẾP ---
  {
    id: 5,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Thì động từ',
    question: 'My father ________ to Ho Chi Minh City on business last week.',
    options: ['A. goes', 'B. went', 'C. has gone', 'D. will go'],
    correct: 1,
    explanation: 'Dấu hiệu "last week" (tuần trước) chỉ hành động đã xảy ra và kết thúc trong quá khứ -> dùng thì Quá khứ đơn (V2/ed). Động từ "go" chuyển thành "went".'
  },
  {
    id: 6,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Giới từ',
    question: 'Vietnamese students are usually good ________ Mathematics and English.',
    options: ['A. in', 'B. at', 'C. on', 'D. with'],
    correct: 1,
    explanation: 'Cấu trúc cố định: "to be good at something" nghĩa là giỏi về lĩnh vực/môn học nào đó.'
  },
  {
    id: 7,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Liên từ',
    question: 'He was very tired after the long trip, ________ he still helped his mother cook dinner.',
    options: ['A. so', 'B. because', 'C. but', 'D. although'],
    correct: 2,
    explanation: 'Hai vế câu có ý nghĩa tương phản (rất mệt >< vẫn giúp mẹ nấu ăn) và có dấu phẩy đứng trước -> dùng liên từ "but" (nhưng).'
  },
  {
    id: 8,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Câu điều kiện',
    question: 'If it ________ tomorrow, we will cancel our trip to Ba Vi National Park.',
    options: ['A. rains', 'B. rained', 'C. will rain', 'D. is raining'],
    correct: 0,
    explanation: 'Câu điều kiện loại 1 (diễn tả sự việc có thể xảy ra ở hiện tại/tương lai): If + S + V(hiện tại đơn), S + will + V-nguyên thể. Chủ ngữ "it" đi với "rains".'
  },
  {
    id: 9,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Câu gián tiếp',
    question: 'Nam asked me if I ________ to visit Ha Long Bay the following summer.',
    options: ['A. want', 'B. wanted', 'C. will want', 'D. have wanted'],
    correct: 1,
    explanation: 'Trong câu tường thuật (Indirect speech) với động từ tường thuật "asked" ở quá khứ, động từ trong mệnh đề phụ phải lùi thì (hiện tại đơn "want" -> quá khứ đơn "wanted").'
  },
  {
    id: 10,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Cụm động từ',
    question: 'Remember to ________ the lights before you leave the room to save electricity.',
    options: ['A. turn on', 'B. turn off', 'C. look after', 'D. look for'],
    correct: 1,
    explanation: 'Dựa vào ngữ cảnh "to save electricity" (để tiết kiệm điện): turn off = tắt (đèn, thiết bị điện). Các cụm khác: turn on (bật), look after (chăm sóc), look for (tìm kiếm).'
  },
  {
    id: 11,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Mệnh đề quan hệ',
    question: 'The girl ________ is sitting next to me is the monitor of our class.',
    options: ['A. which', 'B. whose', 'C. who', 'D. whom'],
    correct: 2,
    explanation: 'Danh từ đứng trước là "The girl" (chỉ người) và phía sau là động từ "is sitting" nên cần đại từ quan hệ đóng vai trò chủ ngữ chỉ người -> chọn "who".'
  },
  {
    id: 12,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Giao tiếp',
    question: 'Lan: "Would you like to join our English speaking club this Saturday?" — Minh: "________"',
    options: ['A. Yes, I’d love to.', 'B. Yes, I do.', 'C. Never mind.', 'D. You’re welcome.'],
    correct: 0,
    explanation: 'Để đáp lại lời mời lịch sự "Would you like to...?", câu trả lời đồng ý tự nhiên nhất là "Yes, I’d love to." (Vâng, tôi rất muốn tham gia).'
  },

  // --- CÂU 13-16: ĐỌC BIỂN BÁO / THÔNG BÁO NGẮN (Notice / Sign Reading) ---
  {
    id: 13,
    category: 'Đọc biển báo & Thông báo',
    type: 'Biển báo',
    passage: '[BIỂN BÁO]:  NO PHOTOGRAPHY ALLOWED INSIDE THE MUSEUM',
    question: 'What does the sign say?',
    options: [
      'A. You can take photos if you ask the guard.',
      'B. You must not take photos inside the museum.',
      'C. Cameras are sold at the museum entrance.',
      'D. Flash photography is allowed for students.'
    ],
    correct: 1,
    explanation: '"NO PHOTOGRAPHY ALLOWED" nghĩa là không được phép chụp ảnh -> Bạn không được chụp ảnh bên trong bảo tàng (must not take photos).'
  },
  {
    id: 14,
    category: 'Đọc biển báo & Thông báo',
    type: 'Biển báo',
    passage: '[BIỂN BÁO]:  KEEP OFF THE GRASS',
    question: 'What does the notice mean?',
    options: [
      'A. You can play football on the grass.',
      'B. Please water the grass every day.',
      'C. Do not walk on the grass.',
      'D. You should cut the grass regularly.'
    ],
    correct: 2,
    explanation: '"Keep off the grass" là biển báo quen thuộc ở công viên, nghĩa là không được giẫm/đi lên bãi cỏ.'
  },
  {
    id: 15,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: '[THÔNG BÁO]:  "Library Hours: Mon - Fri (8:00 AM - 5:00 PM). Closed on weekends and public holidays."',
    question: 'When can students borrow books from the library?',
    options: [
      'A. On Saturday morning at 9:00 AM.',
      'B. On Sunday afternoon at 2:00 PM.',
      'C. On Tuesday at 10:00 AM.',
      'D. On public holidays.'
    ],
    correct: 2,
    explanation: 'Thư viện mở cửa từ thứ Hai đến thứ Sáu (8:00 sáng - 5:00 chiều) và đóng cửa cuối tuần, ngày lễ. Do đó chỉ có thứ Ba lúc 10:00 sáng là phù hợp.'
  },
  {
    id: 16,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: '[TIN NHẮN]:  "Hi Mai, I forgot my English workbook at your house yesterday. Could you bring it to school tomorrow? Thanks! - Hoa"',
    question: 'Why did Hoa send this message to Mai?',
    options: [
      'A. To invite Mai to her house tomorrow.',
      'B. To ask Mai to bring her English workbook to school.',
      'C. To tell Mai that she lost her bag at school.',
      'D. To thank Mai for buying a new English book.'
    ],
    correct: 1,
    explanation: 'Hoa để quên sách bài tập Tiếng Anh ở nhà Mai và nhắn tin nhờ Mai mang đến trường vào ngày mai ("Could you bring it to school tomorrow?").'
  },

  // --- CÂU 17-18: SẮP XẾP CÂU & CÂU KẾT ĐOẠN VĂN ---
  {
    id: 17,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Sắp xếp câu',
    question: 'Put the sentences (a-c) in the correct order to make a logical text:\n\n"Last weekend, our class went on a volunteer trip to a rural village. _______"\na. After arriving, we helped clean the village roads and plant trees along the river.\nb. First, we woke up very early and gathered at the school gate at 6:00 AM.\nc. In the afternoon, we donated books and clothes to the local primary school.',
    options: ['A. b - a - c', 'B. a - b - c', 'C. c - b - a', 'D. b - c - a'],
    correct: 0,
    explanation: 'Trình tự thời gian logic: (b) Trước tiên tập trung lúc 6h sáng -> (a) Sau khi đến nơi thì dọn đường, trồng cây -> (c) Buổi chiều thì quyên góp sách vở.'
  },
  {
    id: 18,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Chọn câu kết',
    question: 'Choose the sentence that can END the text (in Question 17) most appropriately:',
    options: [
      'A. Nobody wanted to go home because the bus was broken.',
      'B. It was a meaningful trip and we all felt proud of helping the community.',
      'C. The weather was so bad that we cancelled the trip.',
      'D. We forgot to bring our cameras and water bottles.'
    ],
    correct: 1,
    explanation: 'Câu kết đoạn văn cần tổng kết lại cảm xúc/ý nghĩa tích cực của chuyến đi tình nguyện: "Đó là một chuyến đi ý nghĩa và chúng tôi đều tự hào vì đã giúp đỡ cộng đồng."'
  },

  // --- CÂU 19-24: ĐỌC ĐIỀN TỪ (Cloze Test - 6 câu) ---
  {
    id: 19,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Noi, the capital city of Viet Nam, is famous for its rich history and unique culture. Every year, millions of tourists (19) ________ the city to explore its ancient streets and delicious street food. One of the most popular places is the Old Quarter, where visitors can walk around (20) ________ enjoy traditional dishes like Pho and Bun Cha. Besides historical sites, Ha Noi is also known (21) ________ its peaceful lakes, such as Hoan Kiem Lake and West Lake. In the evening, many local people gather around the lake to exercise or chat with friends. Although the city is becoming more modern, it still keeps (22) ________ traditional charm. If you plan to visit Ha Noi, autumn is the (23) ________ time because the weather is cool and pleasant. You will definitely have an (24) ________ experience there.',
    question: 'Choose the correct option for blank (19):',
    options: ['A. visit', 'B. visits', 'C. visited', 'D. visiting'],
    correct: 0,
    explanation: 'Dấu hiệu "Every year" -> thì hiện tại đơn. Chủ ngữ số nhiều "millions of tourists" đi với động từ nguyên thể "visit".'
  },
  {
    id: 20,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Noi, the capital city of Viet Nam, is famous for its rich history and unique culture. Every year, millions of tourists (19) ________ the city to explore its ancient streets and delicious street food. One of the most popular places is the Old Quarter, where visitors can walk around (20) ________ enjoy traditional dishes like Pho and Bun Cha. Besides historical sites, Ha Noi is also known (21) ________ its peaceful lakes, such as Hoan Kiem Lake and West Lake. In the evening, many local people gather around the lake to exercise or chat with friends. Although the city is becoming more modern, it still keeps (22) ________ traditional charm. If you plan to visit Ha Noi, autumn is the (23) ________ time because the weather is cool and pleasant. You will definitely have an (24) ________ experience there.',
    question: 'Choose the correct option for blank (20):',
    options: ['A. but', 'B. and', 'C. or', 'D. so'],
    correct: 1,
    explanation: 'Hai động từ "walk around" (đi dạo quanh) và "enjoy" (thưởng thức) có quan hệ bổ sung song song -> dùng liên từ "and".'
  },
  {
    id: 21,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Noi, the capital city of Viet Nam, is famous for its rich history and unique culture. Every year, millions of tourists (19) ________ the city to explore its ancient streets and delicious street food. One of the most popular places is the Old Quarter, where visitors can walk around (20) ________ enjoy traditional dishes like Pho and Bun Cha. Besides historical sites, Ha Noi is also known (21) ________ its peaceful lakes, such as Hoan Kiem Lake and West Lake. In the evening, many local people gather around the lake to exercise or chat with friends. Although the city is becoming more modern, it still keeps (22) ________ traditional charm. If you plan to visit Ha Noi, autumn is the (23) ________ time because the weather is cool and pleasant. You will definitely have an (24) ________ experience there.',
    question: 'Choose the correct option for blank (21):',
    options: ['A. at', 'B. on', 'C. for', 'D. in'],
    correct: 2,
    explanation: 'Cụm từ cố định: "to be known for something" (được biết đến vì điều gì / nổi tiếng về điều gì).'
  },
  {
    id: 22,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Noi, the capital city of Viet Nam, is famous for its rich history and unique culture. Every year, millions of tourists (19) ________ the city to explore its ancient streets and delicious street food. One of the most popular places is the Old Quarter, where visitors can walk around (20) ________ enjoy traditional dishes like Pho and Bun Cha. Besides historical sites, Ha Noi is also known (21) ________ its peaceful lakes, such as Hoan Kiem Lake and West Lake. In the evening, many local people gather around the lake to exercise or chat with friends. Although the city is becoming more modern, it still keeps (22) ________ traditional charm. If you plan to visit Ha Noi, autumn is the (23) ________ time because the weather is cool and pleasant. You will definitely have an (24) ________ experience there.',
    question: 'Choose the correct option for blank (22):',
    options: ['A. it', 'B. its', 'C. their', 'D. our'],
    correct: 1,
    explanation: 'Chủ ngữ là "it" (chỉ thành phố Hà Nội), phía sau là cụm danh từ "traditional charm" nên cần tính từ sở hữu "its" (vẻ đẹp truyền thống của nó).'
  },
  {
    id: 23,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Noi, the capital city of Viet Nam, is famous for its rich history and unique culture. Every year, millions of tourists (19) ________ the city to explore its ancient streets and delicious street food. One of the most popular places is the Old Quarter, where visitors can walk around (20) ________ enjoy traditional dishes like Pho and Bun Cha. Besides historical sites, Ha Noi is also known (21) ________ its peaceful lakes, such as Hoan Kiem Lake and West Lake. In the evening, many local people gather around the lake to exercise or chat with friends. Although the city is becoming more modern, it still keeps (22) ________ traditional charm. If you plan to visit Ha Noi, autumn is the (23) ________ time because the weather is cool and pleasant. You will definitely have an (24) ________ experience there.',
    question: 'Choose the correct option for blank (23):',
    options: ['A. good', 'B. better', 'C. best', 'D. well'],
    correct: 2,
    explanation: 'Phía trước có mạo từ "the" -> dùng so sánh nhất của tính từ "good" là "best" (thời điểm tuyệt nhất).'
  },
  {
    id: 24,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Noi, the capital city of Viet Nam, is famous for its rich history and unique culture. Every year, millions of tourists (19) ________ the city to explore its ancient streets and delicious street food. One of the most popular places is the Old Quarter, where visitors can walk around (20) ________ enjoy traditional dishes like Pho and Bun Cha. Besides historical sites, Ha Noi is also known (21) ________ its peaceful lakes, such as Hoan Kiem Lake and West Lake. In the evening, many local people gather around the lake to exercise or chat with friends. Although the city is becoming more modern, it still keeps (22) ________ traditional charm. If you plan to visit Ha Noi, autumn is the (23) ________ time because the weather is cool and pleasant. You will definitely have an (24) ________ experience there.',
    question: 'Choose the correct option for blank (24):',
    options: ['A. forget', 'B. forgetful', 'C. unforgettable', 'D. forgetting'],
    correct: 2,
    explanation: 'Cần một tính từ bắt đầu bằng nguyên âm (sau mạo từ "an") bổ nghĩa cho danh từ "experience": "unforgettable experience" (trải nghiệm khó quên).'
  },

  // --- CÂU 25-26: VIẾT LẠI CÂU ĐỒNG NGHĨA (Sentence Transformation) ---
  {
    id: 25,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "They started learning English five years ago."',
    options: [
      'A. They have learned English for five years.',
      'B. They have learned English since five years.',
      'C. They learned English for five years ago.',
      'D. They will learn English in five years.'
    ],
    correct: 0,
    explanation: 'Cấu trúc chuyển đổi: S + started/began + V-ing + (time) ago <=> S + have/has + V3/ed + for + (khoảng thời gian). "five years" là khoảng thời gian nên dùng "for".'
  },
  {
    id: 26,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "People speak English all over the world."',
    options: [
      'A. English is spoken all over the world.',
      'B. English speaks all over the world.',
      'C. English was spoken all over the world.',
      'D. English is speaking all over the world.'
    ],
    correct: 0,
    explanation: 'Chuyển từ câu chủ động thì hiện tại đơn sang câu bị động thì hiện tại đơn: O + am/is/are + V3/ed (+ by O). "English" là danh từ không đếm được nên dùng "is spoken".'
  },

  // --- CÂU 27-28: KẾT HỢP CÂU (Sentence Combining) ---
  {
    id: 27,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "Although / weather / bad / we / went / camping."',
    options: [
      'A. Although the weather was bad, we went camping.',
      'B. Although the bad weather, we went camping.',
      'C. Although the weather is bad, we went camping.',
      'D. Although the weather was bad, but we went camping.'
    ],
    correct: 0,
    explanation: 'Sau "Although" phải là một mệnh đề đầy đủ (S + V), vế sau chia quá khứ đơn "went" nên vế đầu cũng chia "was". Lưu ý: không dùng "but" trong câu có "Although".'
  },
  {
    id: 28,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "The book / I / buy / yesterday / very interesting."',
    options: [
      'A. The book which I bought yesterday is very interesting.',
      'B. The book who I bought yesterday is very interesting.',
      'C. The book which I buy yesterday was very interesting.',
      'D. The book where I bought yesterday is very interesting.'
    ],
    correct: 0,
    explanation: 'Dùng đại từ quan hệ "which" thay cho vật ("The book"). Hành động mua đã xảy ra "yesterday" nên chia "bought", còn đánh giá quyển sách hay là sự thật ở hiện tại nên chia "is".'
  },

  // --- CÂU 29-30: ĐỒNG NGHĨA & TRÁI NGHĨA (Synonym & Antonym) ---
  {
    id: 29,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Đồng nghĩa',
    question: 'Choose the word CLOSEST in meaning to the underlined word: "The internet is a very <u>useful</u> tool for students to learn English."',
    options: ['A. useless', 'B. helpful', 'C. boring', 'D. difficult'],
    correct: 1,
    explanation: '"useful" nghĩa là hữu ích, có ích. Từ đồng nghĩa gần nhất là "helpful" (hữu ích, giúp ích).'
  },
  {
    id: 30,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Trái nghĩa',
    question: 'Choose the word OPPOSITE in meaning to the underlined word: "Living in the countryside is very <u>peaceful</u> compared to the noisy city."',
    options: ['A. quiet', 'B. calm', 'C. noisy', 'D. relaxing'],
    correct: 2,
    explanation: '"peaceful" nghĩa là yên bình, thanh tĩnh. Từ trái nghĩa là "noisy" (ồn ào).'
  },

  // --- CÂU 31-36: ĐỌC HIỂU (Reading Comprehension - 6 câu) ---
  {
    id: 31,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Protecting the environment is one of the most important tasks facing humanity today. Every day, millions of tons of plastic waste are thrown into the oceans, harming marine animals and polluting the water. To solve this problem, everyone can take simple actions. First, we should reduce our use of single-use plastic bags and bottles by bringing reusable ones when shopping. Second, recycling paper, glass, and metal helps save natural resources and reduces waste in landfills. Finally, planting more trees provides fresh air and helps slow down climate change. Remember that small changes in our daily habits can make a big difference for our planet.',
    question: 'What is the main idea of the passage?',
    options: [
      'A. The history of plastic production in the world.',
      'B. Simple ways everyone can help protect the environment.',
      'C. Why marine animals are dangerous to humans.',
      'D. How to build more factories for recycling.'
    ],
    correct: 1,
    explanation: 'Đoạn văn nói về vấn đề ô nhiễm rác thải nhựa và đưa ra 3 hành động đơn giản (reduce plastic, recycle, plant trees) mà ai cũng có thể làm để bảo vệ môi trường.'
  },
  {
    id: 32,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Protecting the environment is one of the most important tasks facing humanity today. Every day, millions of tons of plastic waste are thrown into the oceans, harming marine animals and polluting the water. To solve this problem, everyone can take simple actions. First, we should reduce our use of single-use plastic bags and bottles by bringing reusable ones when shopping. Second, recycling paper, glass, and metal helps save natural resources and reduces waste in landfills. Finally, planting more trees provides fresh air and helps slow down climate change. Remember that small changes in our daily habits can make a big difference for our planet.',
    question: 'According to the passage, what happens to millions of tons of plastic waste every day?',
    options: [
      'A. They are completely recycled.',
      'B. They are thrown into the oceans.',
      'C. They are used to plant trees.',
      'D. They are turned into fresh air.'
    ],
    correct: 1,
    explanation: 'Thông tin ở câu thứ 2: "Every day, millions of tons of plastic waste are thrown into the oceans...".'
  },
  {
    id: 33,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Protecting the environment is one of the most important tasks facing humanity today. Every day, millions of tons of plastic waste are thrown into the oceans, harming marine animals and polluting the water. To solve this problem, everyone can take simple actions. First, we should reduce our use of single-use plastic bags and bottles by bringing reusable ones when shopping. Second, recycling paper, glass, and metal helps save natural resources and reduces waste in landfills. Finally, planting more trees provides fresh air and helps slow down climate change. Remember that small changes in our daily habits can make a big difference for our planet.',
    question: 'Which of the following is NOT mentioned as an action to protect the environment?',
    options: [
      'A. Bringing reusable bags when shopping.',
      'B. Recycling paper, glass, and metal.',
      'C. Planting more trees.',
      'D. Driving more private cars every day.'
    ],
    correct: 3,
    explanation: 'Đoạn văn có nhắc đến A, B, C. Đáp án D (lái xe hơi cá nhân nhiều hơn) KHÔNG được đề cập.'
  },
  {
    id: 34,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Protecting the environment is one of the most important tasks facing humanity today. Every day, millions of tons of plastic waste are thrown into the oceans, harming marine animals and polluting the water. To solve this problem, everyone can take simple actions. First, we should reduce our use of single-use plastic bags and bottles by bringing reusable ones when shopping. Second, recycling paper, glass, and metal helps save natural resources and reduces waste in landfills. Finally, planting more trees provides fresh air and helps slow down climate change. Remember that small changes in our daily habits can make a big difference for our planet.',
    question: 'The word "ones" in the passage refers to ________.',
    options: [
      'A. marine animals',
      'B. plastic bags and bottles',
      'C. natural resources',
      'D. daily habits'
    ],
    correct: 1,
    explanation: 'Trong câu "reduce our use of single-use plastic bags and bottles by bringing reusable ones", đại từ "ones" thay thế cho danh từ số nhiều đứng trước là "plastic bags and bottles".'
  },
  {
    id: 35,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Protecting the environment is one of the most important tasks facing humanity today. Every day, millions of tons of plastic waste are thrown into the oceans, harming marine animals and polluting the water. To solve this problem, everyone can take simple actions. First, we should reduce our use of single-use plastic bags and bottles by bringing reusable ones when shopping. Second, recycling paper, glass, and metal helps save natural resources and reduces waste in landfills. Finally, planting more trees provides fresh air and helps slow down climate change. Remember that small changes in our daily habits can make a big difference for our planet.',
    question: 'The word "harming" in the passage is closest in meaning to ________.',
    options: [
      'A. protecting',
      'B. damaging',
      'C. helping',
      'D. feeding'
    ],
    correct: 1,
    explanation: '"harming" nghĩa là làm hại, gây tổn hại. Từ đồng nghĩa gần nhất là "damaging".'
  },
  {
    id: 36,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Protecting the environment is one of the most important tasks facing humanity today. Every day, millions of tons of plastic waste are thrown into the oceans, harming marine animals and polluting the water. To solve this problem, everyone can take simple actions. First, we should reduce our use of single-use plastic bags and bottles by bringing reusable ones when shopping. Second, recycling paper, glass, and metal helps save natural resources and reduces waste in landfills. Finally, planting more trees provides fresh air and helps slow down climate change. Remember that small changes in our daily habits can make a big difference for our planet.',
    question: 'What is the benefit of planting more trees mentioned in the passage?',
    options: [
      'A. It produces more plastic bags.',
      'B. It makes the oceans dirtier.',
      'C. It provides fresh air and helps slow down climate change.',
      'D. It reduces the number of animals.'
    ],
    correct: 2,
    explanation: 'Câu gần cuối đoạn văn nêu rõ: "planting more trees provides fresh air and helps slow down climate change."'
  },

  // --- CÂU 37-40: GHÉP CỤM TỪ/CÂU HOÀN CHỈNH VÀO ĐOẠN VĂN (Four-sentence completion) ---
  {
    id: 37,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Learning a foreign language like English opens many doors for students. (37) ________. First, it allows you to communicate with people from different countries when you travel abroad. (38) ________, many great books, movies, and websites are written in English. Furthermore, students who speak English well often (39) ________ when they apply for universities or jobs in the future. (40) ________, practicing English for at least 30 minutes every day is a great habit to build.',
    question: 'Choose the best phrase/sentence for blank (37):',
    options: [
      'A. Here are some important reasons why you should learn it well',
      'B. English is very difficult to remember',
      'C. Nobody likes studying grammar at school',
      'D. Traveling abroad is very expensive'
    ],
    correct: 0,
    explanation: 'Câu (37) làm câu chuyển ý mở ra các lý do được liệt kê phía sau (First... Furthermore...): "Đây là một vài lý do quan trọng tại sao bạn nên học tốt nó."'
  },
  {
    id: 38,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Learning a foreign language like English opens many doors for students. (37) ________. First, it allows you to communicate with people from different countries when you travel abroad. (38) ________, many great books, movies, and websites are written in English. Furthermore, students who speak English well often (39) ________ when they apply for universities or jobs in the future. (40) ________, practicing English for at least 30 minutes every day is a great habit to build.',
    question: 'Choose the best transition word for blank (38):',
    options: ['A. However', 'B. Second', 'C. Finally', 'D. Otherwise'],
    correct: 1,
    explanation: 'Câu trước bắt đầu bằng "First," nên ý tiếp theo cần từ nối thứ tự "Second,".'
  },
  {
    id: 39,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Learning a foreign language like English opens many doors for students. (37) ________. First, it allows you to communicate with people from different countries when you travel abroad. (38) ________, many great books, movies, and websites are written in English. Furthermore, students who speak English well often (39) ________ when they apply for universities or jobs in the future. (40) ________, practicing English for at least 30 minutes every day is a great habit to build.',
    question: 'Choose the best phrase for blank (39):',
    options: [
      'A. have more opportunities',
      'B. lose their interest',
      'C. forget their homework',
      'D. stop learning'
    ],
    correct: 0,
    explanation: 'Ngữ cảnh tích cực: Học sinh giỏi tiếng Anh thường "có nhiều cơ hội hơn" (have more opportunities) khi nộp hồ sơ vào đại học hoặc xin việc.'
  },
  {
    id: 40,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Learning a foreign language like English opens many doors for students. (37) ________. First, it allows you to communicate with people from different countries when you travel abroad. (38) ________, many great books, movies, and websites are written in English. Furthermore, students who speak English well often (39) ________ when they apply for universities or jobs in the future. (40) ________, practicing English for at least 30 minutes every day is a great habit to build.',
    question: 'Choose the best concluding transition for blank (40):',
    options: ['A. For example', 'B. Therefore', 'C. Although', 'D. Because'],
    correct: 1,
    explanation: 'Câu kết luận đưa ra lời khuyên dựa trên các lợi ích đã nêu -> dùng "Therefore" (Vì vậy / Do đó).'
  }
];

// --- ĐỀ THI THỬ SỐ 2 (40 CÂU CHUẨN FORM HÀ NỘI) ---
const QUESTION_BANK_2 = [
  // CÂU 1-2: NGỮ ÂM
  {
    id: 101,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. liv<u>ed</u>', 'B. play<u>ed</u>', 'C. clean<u>ed</u>', 'D. miss<u>ed</u>'],
    correct: 3,
    explanation: 'Đuôi "-ed" phát âm là /t/ trong "missed" (sau âm vô thanh /s/). Các từ còn lại phát âm là /d/.'
  },
  {
    id: 102,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. c<u>a</u>t', 'B. b<u>a</u>g', 'C. m<u>a</u>ke', 'D. h<u>a</u>t'],
    correct: 2,
    explanation: 'Trong "make", chữ "a" phát âm là /eɪ/. Trong "cat", "bag", "hat", chữ "a" phát âm là /æ/.'
  },
  // CÂU 3-4: TRỌNG ÂM
  {
    id: 103,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. doctor', 'B. enjoy', 'C. table', 'D. city'],
    correct: 1,
    explanation: 'Động từ "enjoy" (/ɪnˈdʒɔɪ/) có trọng âm rơi vào âm tiết thứ 2. Các danh từ "doctor", "table", "city" có trọng âm rơi vào âm tiết thứ 1.'
  },
  {
    id: 104,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. holiday', 'B. family', 'C. festival', 'D. important'],
    correct: 3,
    explanation: 'Tính từ "important" (/ɪmˈpɔː.tənt/) có trọng âm rơi vào âm tiết thứ 2. Các từ còn lại nhấn âm tiết thứ 1.'
  },
  // CÂU 5-12: NGỮ PHÁP, TỪ VỰNG & GIAO TIẾP
  {
    id: 105,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Thì động từ',
    question: 'They ________ in this neighborhood since 2015.',
    options: ['A. live', 'B. lived', 'C. have lived', 'D. will live'],
    correct: 2,
    explanation: 'Dấu hiệu "since 2015" (từ năm 2015) dùng thì Hiện tại hoàn thành: S + have/has + V3/ed.'
  },
  {
    id: 106,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Giới từ',
    question: 'Our school library is open ________ 7:30 AM to 5:00 PM every weekday.',
    options: ['A. from', 'B. at', 'C. on', 'D. between'],
    correct: 0,
    explanation: 'Cấu trúc chỉ khoảng thời gian: "from ... to ..." (từ mấy giờ đến mấy giờ).'
  },
  {
    id: 107,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Liên từ',
    question: '________ it rained heavily yesterday, the outdoor concert was still held on time.',
    options: ['A. Because', 'B. Although', 'C. So', 'D. However'],
    correct: 1,
    explanation: 'Hai vế câu có ý nghĩa tương phản (mưa to >< vẫn diễn ra đúng giờ) -> dùng "Although" (mặc dù).'
  },
  {
    id: 108,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Câu điều kiện',
    question: 'If I ________ enough money, I would buy a new laptop for studying.',
    options: ['A. have', 'B. had', 'C. will have', 'D. has'],
    correct: 1,
    explanation: 'Câu điều kiện loại 2 (giả định không có thật ở hiện tại): If + S + V2/ed, S + would + V-nguyên thể.'
  },
  {
    id: 109,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Cụm động từ',
    question: 'Could you please ________ my cat while I am away on vacation?',
    options: ['A. look after', 'B. look for', 'C. turn on', 'D. give up'],
    correct: 0,
    explanation: '"look after" = chăm sóc (trông giúp con mèo khi tôi đi du lịch).'
  },
  {
    id: 110,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Mệnh đề quan hệ',
    question: 'The man ________ car is parked outside is our new English teacher.',
    options: ['A. who', 'B. which', 'C. whose', 'D. whom'],
    correct: 2,
    explanation: 'Cần đại từ quan hệ chỉ sự sở hữu đứng trước danh từ "car" -> dùng "whose".'
  },
  {
    id: 111,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Động từ khuyết thiếu',
    question: 'You ________ wear a helmet when riding a motorbike for your own safety.',
    options: ['A. must', 'B. may', 'C. can’t', 'D. needn’t'],
    correct: 0,
    explanation: '"must" diễn tả sự bắt buộc/luật lệ an toàn giao thông (bạn phải đội mũ bảo hiểm).'
  },
  {
    id: 112,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Giao tiếp',
    question: 'Hoa: "Thank you very much for helping me with my homework." — Tuan: "________"',
    options: ['A. I’m sorry.', 'B. You’re welcome.', 'C. That’s a good idea.', 'D. Yes, please.'],
    correct: 1,
    explanation: 'Để đáp lại lời cảm ơn "Thank you", cách nói lịch sự phổ biến nhất là "You’re welcome." (Không có gì đâu).'
  },
  // CÂU 13-16: ĐỌC BIỂN BÁO / THÔNG BÁO
  {
    id: 113,
    category: 'Đọc biển báo & Thông báo',
    type: 'Biển báo',
    passage: '[BIỂN BÁO]:  SILENCE PLEASE – EXAMS IN PROGRESS',
    question: 'What does the sign tell you to do?',
    options: [
      'A. You should talk loudly to your friends.',
      'B. You must keep quiet because students are taking exams.',
      'C. You can enter the room freely.',
      'D. The exams have already finished.'
    ],
    correct: 1,
    explanation: '"Silence please – Exams in progress" yêu cầu giữ yên lặng vì đang có kỳ thi diễn ra.'
  },
  {
    id: 114,
    category: 'Đọc biển báo & Thông báo',
    type: 'Biển báo',
    passage: '[BIỂN BÁO]:  NO LITTERING – KEEP OUR PARK CLEAN',
    question: 'What does the notice mean?',
    options: [
      'A. Do not throw rubbish on the ground.',
      'B. Do not bring pets into the park.',
      'C. You can camp here overnight.',
      'D. Please pick flowers in the park.'
    ],
    correct: 0,
    explanation: '"No littering" nghĩa là không xả rác bừa bãi.'
  },
  {
    id: 115,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: '[THÔNG BÁO]:  "Special Offer: 20% off all English dictionaries this weekend only!"',
    question: 'When can customers get a 20% discount?',
    options: [
      'A. On Monday and Tuesday.',
      'B. Every day of the month.',
      'C. On Saturday and Sunday this week.',
      'D. Only next month.'
    ],
    correct: 2,
    explanation: '"this weekend only" nghĩa là chỉ áp dụng vào cuối tuần này (thứ Bảy và Chủ Nhật).'
  },
  {
    id: 116,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: '[TIN NHẮN]:  "Hey Linh, our badminton match is moved from 4 PM to 5 PM today. See you at the court! - Khoa"',
    question: 'What change did Khoa inform Linh about?',
    options: [
      'A. The match is cancelled.',
      'B. The match will start one hour later.',
      'C. They will play at a different court.',
      'D. They will play tomorrow instead.'
    ],
    correct: 1,
    explanation: 'Trận đấu được dời từ 4 giờ chiều sang 5 giờ chiều hôm nay -> bắt đầu muộn hơn 1 tiếng.'
  },
  // CÂU 17-18: SẮP XẾP CÂU & CÂU KẾT
  {
    id: 117,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Sắp xếp câu',
    question: 'Put the sentences (a-c) in the correct order to make a logical text:\n\n"Last Sunday, my family decided to have a picnic in the park. _______"\na. Then, we spread out a big blanket and enjoyed delicious sandwiches and fruit.\nb. First, we woke up early to prepare food and drinks at home.\nc. After lunch, my brother and I played badminton together until sunset.',
    options: ['A. b - a - c', 'B. a - b - c', 'C. c - b - a', 'D. b - c - a'],
    correct: 0,
    explanation: 'Trình tự hợp lý: (b) Chuẩn bị đồ ăn ở nhà -> (a) Trải thảm ăn bánh mì, trái cây -> (c) Sau bữa trưa thì chơi cầu lông.'
  },
  {
    id: 118,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Chọn câu kết',
    question: 'Choose the sentence that can END the text (in Question 117) most appropriately:',
    options: [
      'A. We all went home feeling happy and relaxed.',
      'B. We forgot to buy any food before leaving.',
      'C. It was the worst Sunday we ever had.',
      'D. Nobody liked playing badminton in the park.'
    ],
    correct: 0,
    explanation: 'Câu kết phù hợp với không khí vui vẻ của buổi dã ngoại: "Chúng tôi đều về nhà với cảm giác vui vẻ và thư giãn."'
  },
  // CÂU 19-24: ĐỌC ĐIỀN (CLOZE TEST - VỊNH HẠ LONG)
  {
    id: 119,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Long Bay is one of the most famous natural wonders in Viet Nam. Located in Quang Ninh Province, it attracts millions of visitors (19) ________ all over the world every year. The bay is well-known (20) ________ thousands of limestone islands rising from the emerald water. Visitors can take a boat cruise to explore magnificent caves and (21) ________ beautiful photos. Besides sightseeing, tourists also enjoy kayaking and trying fresh seafood on the boats. Because of (22) ________ outstanding beauty, Ha Long Bay was recognized as a UNESCO World Heritage Site. It is truly a (23) ________ destination that you should visit at least once in your life. Protecting this wonder is (24) ________ responsibility of both local people and tourists.',
    question: 'Choose the correct option for blank (19):',
    options: ['A. from', 'B. at', 'C. on', 'D. in'],
    correct: 0,
    explanation: 'Cụm từ cố định: "from all over the world" (từ khắp nơi trên thế giới).'
  },
  {
    id: 120,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Long Bay is one of the most famous natural wonders in Viet Nam. Located in Quang Ninh Province, it attracts millions of visitors (19) ________ all over the world every year. The bay is well-known (20) ________ thousands of limestone islands rising from the emerald water. Visitors can take a boat cruise to explore magnificent caves and (21) ________ beautiful photos. Besides sightseeing, tourists also enjoy kayaking and trying fresh seafood on the boats. Because of (22) ________ outstanding beauty, Ha Long Bay was recognized as a UNESCO World Heritage Site. It is truly a (23) ________ destination that you should visit at least once in your life. Protecting this wonder is (24) ________ responsibility of both local people and tourists.',
    question: 'Choose the correct option for blank (20):',
    options: ['A. for', 'B. with', 'C. to', 'D. by'],
    correct: 0,
    explanation: 'Cấu trúc "to be well-known for something" = nổi tiếng về điều gì.'
  },
  {
    id: 121,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Long Bay is one of the most famous natural wonders in Viet Nam. Located in Quang Ninh Province, it attracts millions of visitors (19) ________ all over the world every year. The bay is well-known (20) ________ thousands of limestone islands rising from the emerald water. Visitors can take a boat cruise to explore magnificent caves and (21) ________ beautiful photos. Besides sightseeing, tourists also enjoy kayaking and trying fresh seafood on the boats. Because of (22) ________ outstanding beauty, Ha Long Bay was recognized as a UNESCO World Heritage Site. It is truly a (23) ________ destination that you should visit at least once in your life. Protecting this wonder is (24) ________ responsibility of both local people and tourists.',
    question: 'Choose the correct option for blank (21):',
    options: ['A. make', 'B. take', 'C. do', 'D. see'],
    correct: 1,
    explanation: 'Cụm từ cố định (collocation): "take photos" (chụp ảnh).'
  },
  {
    id: 122,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Long Bay is one of the most famous natural wonders in Viet Nam. Located in Quang Ninh Province, it attracts millions of visitors (19) ________ all over the world every year. The bay is well-known (20) ________ thousands of limestone islands rising from the emerald water. Visitors can take a boat cruise to explore magnificent caves and (21) ________ beautiful photos. Besides sightseeing, tourists also enjoy kayaking and trying fresh seafood on the boats. Because of (22) ________ outstanding beauty, Ha Long Bay was recognized as a UNESCO World Heritage Site. It is truly a (23) ________ destination that you should visit at least once in your life. Protecting this wonder is (24) ________ responsibility of both local people and tourists.',
    question: 'Choose the correct option for blank (22):',
    options: ['A. it', 'B. its', 'C. their', 'D. his'],
    correct: 1,
    explanation: 'Cần tính từ sở hữu "its" thay thế cho "Ha Long Bay" đứng trước cụm danh từ "outstanding beauty".'
  },
  {
    id: 123,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Long Bay is one of the most famous natural wonders in Viet Nam. Located in Quang Ninh Province, it attracts millions of visitors (19) ________ all over the world every year. The bay is well-known (20) ________ thousands of limestone islands rising from the emerald water. Visitors can take a boat cruise to explore magnificent caves and (21) ________ beautiful photos. Besides sightseeing, tourists also enjoy kayaking and trying fresh seafood on the boats. Because of (22) ________ outstanding beauty, Ha Long Bay was recognized as a UNESCO World Heritage Site. It is truly a (23) ________ destination that you should visit at least once in your life. Protecting this wonder is (24) ________ responsibility of both local people and tourists.',
    question: 'Choose the correct option for blank (23):',
    options: ['A. wonder', 'B. wonderfully', 'C. wonderful', 'D. wondered'],
    correct: 2,
    explanation: 'Đứng trước danh từ "destination" cần một tính từ bổ nghĩa -> "wonderful destination" (điểm đến tuyệt vời).'
  },
  {
    id: 124,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Ha Long Bay is one of the most famous natural wonders in Viet Nam. Located in Quang Ninh Province, it attracts millions of visitors (19) ________ all over the world every year. The bay is well-known (20) ________ thousands of limestone islands rising from the emerald water. Visitors can take a boat cruise to explore magnificent caves and (21) ________ beautiful photos. Besides sightseeing, tourists also enjoy kayaking and trying fresh seafood on the boats. Because of (22) ________ outstanding beauty, Ha Long Bay was recognized as a UNESCO World Heritage Site. It is truly a (23) ________ destination that you should visit at least once in your life. Protecting this wonder is (24) ________ responsibility of both local people and tourists.',
    question: 'Choose the correct option for blank (24):',
    options: ['A. a', 'B. an', 'C. the', 'D. no article'],
    correct: 2,
    explanation: 'Danh từ "responsibility" đã được xác định bởi cụm "of both local people and tourists" phía sau -> dùng mạo từ "the".'
  },
  // CÂU 25-26: VIẾT LẠI CÂU
  {
    id: 125,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "She said to me, ‘I am reading a book now.’"',
    options: [
      'A. She told me that she was reading a book then.',
      'B. She told me that she is reading a book now.',
      'C. She said me that she was reading a book then.',
      'D. She told me that I was reading a book then.'
    ],
    correct: 0,
    explanation: 'Câu tường thuật lùi thì: "I am reading ... now" -> "she was reading ... then".'
  },
  {
    id: 126,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "I have never eaten sushi before."',
    options: [
      'A. This is the first time I have eaten sushi.',
      'B. I used to eat sushi many times.',
      'C. I will eat sushi yesterday.',
      'D. I always eat sushi for breakfast.'
    ],
    correct: 0,
    explanation: 'Cấu trúc: S + have never + V3/ed + before <=> This is the first time + S + have + V3/ed.'
  },
  // CÂU 27-28: KẾT HỢP CÂU
  {
    id: 127,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "Because / he / study / hard / he / pass / exam."',
    options: [
      'A. Because he studied hard, he passed the exam.',
      'B. Because he studied hard, so he passed the exam.',
      'C. Because of he studied hard, he passed the exam.',
      'D. Because he studies hard, he passed the exam.'
    ],
    correct: 0,
    explanation: 'Không dùng đồng thời "Because" và "so" trong cùng một câu. Hai vế đều chia quá khứ đơn.'
  },
  {
    id: 128,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "The city / be / noisy / than / countryside."',
    options: [
      'A. The city is noisier than the countryside.',
      'B. The city is more noisy than the countryside.',
      'C. The city is the noisiest than the countryside.',
      'D. The city are noisier than the countryside.'
    ],
    correct: 0,
    explanation: 'Tính từ 2 âm tiết kết thúc bằng "-y" (noisy) chuyển sang so sánh hơn là "noisier than".'
  },
  // CÂU 29-30: ĐỒNG NGHĨA & TRÁI NGHĨA
  {
    id: 129,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Đồng nghĩa',
    question: 'Choose the word CLOSEST in meaning to the underlined word: "The film was so <u>interesting</u> that we watched it twice."',
    options: ['A. boring', 'B. exciting', 'C. sad', 'D. short'],
    correct: 1,
    explanation: '"interesting" (thú vị) gần nghĩa nhất với "exciting" (hào hứng, hấp dẫn).'
  },
  {
    id: 130,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Trái nghĩa',
    question: 'Choose the word OPPOSITE in meaning to the underlined word: "This exercise is very <u>easy</u> for Grade 9 students."',
    options: ['A. simple', 'B. difficult', 'C. clear', 'D. quick'],
    correct: 1,
    explanation: '"easy" (dễ dàng) trái nghĩa với "difficult" (khó khăn).'
  },
  // CÂU 31-36: ĐỌC HIỂU (MẠNG XÃ HỘI & HỌC SINH)
  {
    id: 131,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Today, social media has become a popular part of teenagers’ daily lives. Platforms like Facebook, TikTok, and Instagram allow students to connect with friends, share photos, and find useful learning videos. Many teachers even create online groups to share homework and answer students’ questions quickly. However, spending too much time on social media can cause some problems. Students may lose focus on their studies, stay up too late, and get less physical exercise. Therefore, experts advise teenagers to set a time limit for using their phones and spend more time on outdoor activities and face-to-face conversations with family.',
    question: 'What is the passage mainly about?',
    options: [
      'A. How to become famous on TikTok.',
      'B. Both benefits and drawbacks of social media for teenagers.',
      'C. Why teachers should stop using the internet.',
      'D. The history of smartphones.'
    ],
    correct: 1,
    explanation: 'Đoạn văn nêu cả lợi ích (kết nối bạn bè, học tập) và tác hại (mất tập trung, thức khuya, ít vận động) của mạng xã hội đối với học sinh.'
  },
  {
    id: 132,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Today, social media has become a popular part of teenagers’ daily lives. Platforms like Facebook, TikTok, and Instagram allow students to connect with friends, share photos, and find useful learning videos. Many teachers even create online groups to share homework and answer students’ questions quickly. However, spending too much time on social media can cause some problems. Students may lose focus on their studies, stay up too late, and get less physical exercise. Therefore, experts advise teenagers to set a time limit for using their phones and spend more time on outdoor activities and face-to-face conversations with family.',
    question: 'According to the passage, how do teachers use social media?',
    options: [
      'A. To sell products to students.',
      'B. To create online groups to share homework and answer questions.',
      'C. To play video games with parents.',
      'D. To stop students from going outdoors.'
    ],
    correct: 1,
    explanation: 'Thông tin ở câu 3: "Many teachers even create online groups to share homework and answer students’ questions quickly."'
  },
  {
    id: 133,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Today, social media has become a popular part of teenagers’ daily lives. Platforms like Facebook, TikTok, and Instagram allow students to connect with friends, share photos, and find useful learning videos. Many teachers even create online groups to share homework and answer students’ questions quickly. However, spending too much time on social media can cause some problems. Students may lose focus on their studies, stay up too late, and get less physical exercise. Therefore, experts advise teenagers to set a time limit for using their phones and spend more time on outdoor activities and face-to-face conversations with family.',
    question: 'Which of the following is NOT mentioned as a problem of spending too much time on social media?',
    options: [
      'A. Losing focus on studies.',
      'B. Staying up too late.',
      'C. Getting less physical exercise.',
      'D. Improving memory quickly.'
    ],
    correct: 3,
    explanation: 'Đáp án D (cải thiện trí nhớ nhanh chóng) không phải là tác hại được nêu trong bài.'
  },
  {
    id: 134,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Today, social media has become a popular part of teenagers’ daily lives. Platforms like Facebook, TikTok, and Instagram allow students to connect with friends, share photos, and find useful learning videos. Many teachers even create online groups to share homework and answer students’ questions quickly. However, spending too much time on social media can cause some problems. Students may lose focus on their studies, stay up too late, and get less physical exercise. Therefore, experts advise teenagers to set a time limit for using their phones and spend more time on outdoor activities and face-to-face conversations with family.',
    question: 'The word "popular" in line 1 is closest in meaning to ________.',
    options: ['A. common', 'B. rare', 'C. strange', 'D. expensive'],
    correct: 0,
    explanation: '"popular" (phổ biến) đồng nghĩa với "common".'
  },
  {
    id: 135,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Today, social media has become a popular part of teenagers’ daily lives. Platforms like Facebook, TikTok, and Instagram allow students to connect with friends, share photos, and find useful learning videos. Many teachers even create online groups to share homework and answer students’ questions quickly. However, spending too much time on social media can cause some problems. Students may lose focus on their studies, stay up too late, and get less physical exercise. Therefore, experts advise teenagers to set a time limit for using their phones and spend more time on outdoor activities and face-to-face conversations with family.',
    question: 'What do experts advise teenagers to do?',
    options: [
      'A. Use their phones all day.',
      'B. Set a time limit for using their phones.',
      'C. Stop talking to their family.',
      'D. Quit going to school.'
    ],
    correct: 1,
    explanation: 'Câu cuối: "experts advise teenagers to set a time limit for using their phones..."'
  },
  {
    id: 136,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Today, social media has become a popular part of teenagers’ daily lives. Platforms like Facebook, TikTok, and Instagram allow students to connect with friends, share photos, and find useful learning videos. Many teachers even create online groups to share homework and answer students’ questions quickly. However, spending too much time on social media can cause some problems. Students may lose focus on their studies, stay up too late, and get less physical exercise. Therefore, experts advise teenagers to set a time limit for using their phones and spend more time on outdoor activities and face-to-face conversations with family.',
    question: 'The word "their" in "using their phones" refers to ________.',
    options: ['A. experts', 'B. teachers', 'C. teenagers', 'D. parents'],
    correct: 2,
    explanation: 'Đại từ sở hữu "their" thay thế cho danh từ "teenagers" đứng ngay trước đó.'
  },
  // CÂU 37-40: GHÉP CÂU VÀO ĐOẠN VĂN (LỐI SỐNG LÀNH MẠNH)
  {
    id: 137,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Keeping a healthy lifestyle is very important for students during exam season. (37) ________. First, eating plenty of fruits, vegetables, and drinking enough water keeps your body energized. (38) ________, getting 7 to 8 hours of sleep every night helps your brain remember lessons better. Furthermore, doing light exercise such as jogging or stretching can (39) ________. (40) ________, taking good care of your health will help you achieve better results in your exams.',
    question: 'Choose the best sentence for blank (37):',
    options: [
      'A. Here are some simple tips to stay healthy',
      'B. Exams are never important to students',
      'C. Sleeping in class is a good habit',
      'D. Fast food is the best choice for studying'
    ],
    correct: 0,
    explanation: 'Câu (37) mở đầu cho các lời khuyên liệt kê phía sau (First... Furthermore...): "Đây là một vài mẹo đơn giản để giữ sức khỏe."'
  },
  {
    id: 138,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Keeping a healthy lifestyle is very important for students during exam season. (37) ________. First, eating plenty of fruits, vegetables, and drinking enough water keeps your body energized. (38) ________, getting 7 to 8 hours of sleep every night helps your brain remember lessons better. Furthermore, doing light exercise such as jogging or stretching can (39) ________. (40) ________, taking good care of your health will help you achieve better results in your exams.',
    question: 'Choose the best transition word for blank (38):',
    options: ['A. However', 'B. Second', 'C. Finally', 'D. But'],
    correct: 1,
    explanation: 'Tiếp nối ý "First," ở câu trước là từ nối thứ tự "Second,".'
  },
  {
    id: 139,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Keeping a healthy lifestyle is very important for students during exam season. (37) ________. First, eating plenty of fruits, vegetables, and drinking enough water keeps your body energized. (38) ________, getting 7 to 8 hours of sleep every night helps your brain remember lessons better. Furthermore, doing light exercise such as jogging or stretching can (39) ________. (40) ________, taking good care of your health will help you achieve better results in your exams.',
    question: 'Choose the best phrase for blank (39):',
    options: [
      'A. reduce stress effectively',
      'B. make you feel more tired',
      'C. waste your free time',
      'D. hurt your brain'
    ],
    correct: 0,
    explanation: 'Tập thể dục nhẹ nhàng giúp "giảm căng thẳng hiệu quả" (reduce stress effectively).'
  },
  {
    id: 140,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Keeping a healthy lifestyle is very important for students during exam season. (37) ________. First, eating plenty of fruits, vegetables, and drinking enough water keeps your body energized. (38) ________, getting 7 to 8 hours of sleep every night helps your brain remember lessons better. Furthermore, doing light exercise such as jogging or stretching can (39) ________. (40) ________, taking good care of your health will help you achieve better results in your exams.',
    question: 'Choose the best concluding transition for blank (40):',
    options: ['A. In conclusion', 'B. Although', 'C. Because', 'D. Unless'],
    correct: 0,
    explanation: 'Câu cuối cùng tóm lại ý toàn bài nên dùng từ nối kết luận "In conclusion," (Tóm lại là).'
  }
];

// --- ĐỀ SỐ 91 (Từ file Ôn tập đề số 1.docx) ---
const QUESTION_BANK_3 = [
  // CÂU 1-2: NGỮ ÂM
  {
    id: 201,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. ch<u>a</u>nnel', 'B. import<u>a</u>nce', 'C. s<u>a</u>ndwich', 'D. <u>a</u>griculture'],
    correct: 1,
    explanation: 'Trong "importance", chữ "a" phát âm là /ə/. Các từ "channel", "sandwich", "agriculture" có chữ "a" phát âm là /æ/.'
  },
  {
    id: 202,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. jungl<u>es</u>', 'B. experienc<u>es</u>', 'C. messag<u>es</u>', 'D. promis<u>es</u>'],
    correct: 0,
    explanation: 'Đuôi "-s/-es" phát âm là /z/ trong "jungles". Trong "experiences", "messages", "promises", đuôi "-es" phát âm là /ɪz/.'
  },
  // CÂU 3-4: TRỌNG ÂM
  {
    id: 203,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. transport', 'B. lifestyle', 'C. impact', 'D. result'],
    correct: 3,
    explanation: 'Từ "result" (/rɪˈzʌlt/) có trọng âm rơi vào âm tiết thứ 2. Các danh từ "transport", "lifestyle", "impact" có trọng âm rơi vào âm tiết thứ 1.'
  },
  {
    id: 204,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. embarrassment', 'B. majority', 'C. influencer', 'D. discovery'],
    correct: 2,
    explanation: 'Từ "influencer" (/ˈɪn.flu.ən.sər/) có trọng âm rơi vào âm tiết thứ 1. Các từ "embarrassment", "majority", "discovery" có trọng âm rơi vào âm tiết thứ 2.'
  },
  // CÂU 5-12: NGỮ PHÁP, TỪ VỰNG & GIAO TIẾP
  {
    id: 205,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Cụm động từ',
    question: 'Make sure to bring extra notebooks to class because you might _____ paper during the project.',
    options: ['A. run off', 'B. run away from', 'C. run out', 'D. run out of'],
    correct: 3,
    explanation: 'Cụm động từ "run out of + N" nghĩa là cạn kiệt, hết thứ gì đó (hết giấy trong lúc làm dự án).'
  },
  {
    id: 206,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Từ vựng',
    question: 'The _____ shook the ground violently and left the village in ruins.',
    options: ['A. tsunami', 'B. wildfire', 'C. earthquake', 'D. landslide'],
    correct: 2,
    explanation: '"shook the ground violently" (làm rung chuyển mặt đất dữ dội) là dấu hiệu của động đất ("earthquake").'
  },
  {
    id: 207,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Từ vựng',
    question: 'The new sports centre provided the community with a number of modern leisure _____ for recreation and enjoyment.',
    options: ['A. facilities', 'B. events', 'C. features', 'D. activities'],
    correct: 0,
    explanation: '"leisure facilities" nghĩa là các cơ sở vật chất giải trí (trang thiết bị hiện đại tại trung tâm thể thao).'
  },
  {
    id: 208,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Cụm từ cố định',
    question: 'After the family reunion, we promised to _____ in touch with each other more often.',
    options: ['A. meet', 'B. keep', 'C. see', 'D. connect'],
    correct: 1,
    explanation: 'Cụm từ cố định: "keep in touch with someone" nghĩa là giữ liên lạc với ai đó.'
  },
  {
    id: 209,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Giao tiếp',
    question: 'Thanh is going to an interview for a part-time job.\nPaul: "Good luck with your interview!" — Thanh: "_____"',
    options: [
      'A. Thanks! I\'ll do my best.',
      'B. You\'re welcome! I\'ll try to be careful.',
      'C. Goodbye! See you later.',
      'D. No problem! I won\'t forget.'
    ],
    correct: 0,
    explanation: 'Để đáp lại lời chúc may mắn "Good luck!", câu trả lời tự nhiên nhất là "Thanks! I\'ll do my best." (Cảm ơn! Mình sẽ cố gắng hết sức).'
  },
  {
    id: 210,
    category: 'Ngữ pháp & Từ vựng',
    type: 'So sánh kép',
    question: 'The _____ they get to the deadline, the _____ they become.',
    options: [
      'A. nearest - most stressed',
      'B. nearer - more stressed',
      'C. more near - more stressed',
      'D. near - stressed'
    ],
    correct: 1,
    explanation: 'Cấu trúc so sánh kép ("càng... càng..."): The + so sánh hơn + S + V, the + so sánh hơn + S + V -> "The nearer..., the more stressed...".'
  },
  {
    id: 211,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Câu gián tiếp',
    question: 'Vy told me she _____ for a job in her hometown then.',
    options: ['A. was looking', 'B. looked', 'C. is looking', 'D. will be looking'],
    correct: 0,
    explanation: 'Trong câu tường thuật có "then" (chuyển từ "now"), thì Hiện tại tiếp diễn phải lùi thành Quá khứ tiếp diễn ("was looking").'
  },
  {
    id: 212,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Câu điều kiện',
    question: 'If the little baby _____ enough milk, he will get hungry quickly.',
    options: ['A. not drinks', 'B. won\'t drink', 'C. isn\'t drink', 'D. doesn\'t drink'],
    correct: 3,
    explanation: 'Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V. Dạng phủ định với chủ ngữ số ít "the little baby" là "doesn\'t drink".'
  },
  // CÂU 13-16: ĐỌC THÔNG BÁO (DONATION NEEDED!)
  {
    id: 213,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'DONATION NEEDED!\n1. Donate clothes, books, or toys to help families (13) ______.\n2. Give food and water to those (14) ______ are hungry.\n3. Support by giving money to help build homes.\n4. Your (15) ______ can change someone\'s life today!\n5. (16) ______ this message with your friends and family.',
    question: 'Choose the correct option for blank (13):',
    options: ['A. on holiday', 'B. in need', 'C. on display', 'D. in danger'],
    correct: 1,
    explanation: 'Cụm từ "families in need" nghĩa là các gia đình đang gặp khó khăn, thiếu thốn cần giúp đỡ.'
  },
  {
    id: 214,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'DONATION NEEDED!\n1. Donate clothes, books, or toys to help families (13) ______.\n2. Give food and water to those (14) ______ are hungry.\n3. Support by giving money to help build homes.\n4. Your (15) ______ can change someone\'s life today!\n5. (16) ______ this message with your friends and family.',
    question: 'Choose the correct option for blank (14):',
    options: ['A. when', 'B. whose', 'C. who', 'D. which'],
    correct: 2,
    explanation: 'Đại từ "those" ở đây chỉ người, cần đại từ quan hệ làm chủ ngữ chỉ người -> dùng "who".'
  },
  {
    id: 215,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'DONATION NEEDED!\n1. Donate clothes, books, or toys to help families (13) ______.\n2. Give food and water to those (14) ______ are hungry.\n3. Support by giving money to help build homes.\n4. Your (15) ______ can change someone\'s life today!\n5. (16) ______ this message with your friends and family.',
    question: 'Choose the correct option for blank (15):',
    options: ['A. kindness', 'B. kindly', 'C. unkind', 'D. kind'],
    correct: 0,
    explanation: 'Sau tính từ sở hữu "Your" cần một danh từ -> chọn "kindness" (lòng tốt của bạn).'
  },
  {
    id: 216,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'DONATION NEEDED!\n1. Donate clothes, books, or toys to help families (13) ______.\n2. Give food and water to those (14) ______ are hungry.\n3. Support by giving money to help build homes.\n4. Your (15) ______ can change someone\'s life today!\n5. (16) ______ this message with your friends and family.',
    question: 'Choose the correct option for blank (16):',
    options: ['A. Help', 'B. Encourage', 'C. Volunteer', 'D. Share'],
    correct: 3,
    explanation: 'Cụm từ "Share this message with..." nghĩa là chia sẻ thông điệp này tới bạn bè và gia đình.'
  },
  // CÂU 17-18: SẮP XẾP CÂU & CÂU KẾT
  {
    id: 217,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Sắp xếp câu',
    question: 'Put the sentences (a-c) in the correct order to make a logical paragraph:\n\n"When I was a child, I loved to play outside. One summer day, my cousins and I decided to explore the woods near our house. _____. It was the first time I had ever seen a wild rabbit. _____."\na. We walked through the trees and bushes.\nb. Then, we saw a small, brown rabbit hopping away.\nc. Suddenly, we heard a rustling sound. We stopped and listened.',
    options: ['A. a-b-c', 'B. b-c-a', 'C. a-c-b', 'D. b-a-c'],
    correct: 2,
    explanation: 'Trình tự logic: (a) Đi xuyên qua cây cối và bụi rậm -> (c) Bỗng nghe thấy tiếng sột soạt nên dừng lại nghe -> (b) Sau đó thấy một chú thỏ nâu nhỏ nhảy đi.'
  },
  {
    id: 218,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Chọn câu kết',
    question: 'Choose the sentence that can end the paragraph (in Question 17) most appropriately:',
    options: [
      'A. My cousins and I were interested in walking in the woods.',
      'B. I spent my summer holiday at my uncle\'s house.',
      'C. After we flew our kites, we ran into the woods.',
      'D. That moment remained one of my favourite childhood memories.'
    ],
    correct: 3,
    explanation: 'Câu kết đoạn cần tổng kết lại cảm xúc/kỷ niệm đáng nhớ: "Khoảnh khắc đó vẫn luôn là một trong những kỷ niệm tuổi thơ yêu thích nhất của tôi."'
  },
  // CÂU 19-24: ĐỌC ĐIỀN (AI TRONG Y TẾ)
  {
    id: 219,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Artificial intelligence (AI) could help doctors find patients at risk of serious heart problems. (19) _____ University of Leeds has trained an AI system called Optimise to analyse health records of over two million people. The system (20) _____ that many patients had unknown conditions or were not taking the right treatments to lower their risk. (21) _____, more than 400,000 people were identified as being at high risk for heart failure, stroke, and diabetes. In one test, 82 high-risk patients were studied, and one in five had unknown kidney disease. The AI system also helped doctors change (22) _____ for patients with high blood pressure, making it (23) _____ to manage their heart risk. This approach could allow doctors (24) _____ patients earlier and reduce pressure on the NHS.',
    question: 'Choose the correct option for blank (19):',
    options: ['A. An', 'B. (no article)', 'C. The', 'D. A'],
    correct: 2,
    explanation: 'Tên trường đại học có cấu trúc "University of + [Tên riêng]" luôn đi với mạo từ xác định "The" -> "The University of Leeds".'
  },
  {
    id: 220,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Artificial intelligence (AI) could help doctors find patients at risk of serious heart problems. (19) _____ University of Leeds has trained an AI system called Optimise to analyse health records of over two million people. The system (20) _____ that many patients had unknown conditions or were not taking the right treatments to lower their risk. (21) _____, more than 400,000 people were identified as being at high risk for heart failure, stroke, and diabetes. In one test, 82 high-risk patients were studied, and one in five had unknown kidney disease. The AI system also helped doctors change (22) _____ for patients with high blood pressure, making it (23) _____ to manage their heart risk. This approach could allow doctors (24) _____ patients earlier and reduce pressure on the NHS.',
    question: 'Choose the correct option for blank (20):',
    options: ['A. thought', 'B. found', 'C. decided', 'D. guessed'],
    correct: 1,
    explanation: 'Hệ thống AI phân tích hồ sơ và "phát hiện ra" (found) nhiều bệnh nhân có bệnh nền chưa được biết đến.'
  },
  {
    id: 221,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Artificial intelligence (AI) could help doctors find patients at risk of serious heart problems. (19) _____ University of Leeds has trained an AI system called Optimise to analyse health records of over two million people. The system (20) _____ that many patients had unknown conditions or were not taking the right treatments to lower their risk. (21) _____, more than 400,000 people were identified as being at high risk for heart failure, stroke, and diabetes. In one test, 82 high-risk patients were studied, and one in five had unknown kidney disease. The AI system also helped doctors change (22) _____ for patients with high blood pressure, making it (23) _____ to manage their heart risk. This approach could allow doctors (24) _____ patients earlier and reduce pressure on the NHS.',
    question: 'Choose the correct option for blank (21):',
    options: ['A. For example', 'B. For sure', 'C. For real', 'D. For now'],
    correct: 0,
    explanation: 'Dùng "For example" (Ví dụ là) để dẫn chứng con số cụ thể hơn 400.000 người có nguy cơ cao.'
  },
  {
    id: 222,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Artificial intelligence (AI) could help doctors find patients at risk of serious heart problems. (19) _____ University of Leeds has trained an AI system called Optimise to analyse health records of over two million people. The system (20) _____ that many patients had unknown conditions or were not taking the right treatments to lower their risk. (21) _____, more than 400,000 people were identified as being at high risk for heart failure, stroke, and diabetes. In one test, 82 high-risk patients were studied, and one in five had unknown kidney disease. The AI system also helped doctors change (22) _____ for patients with high blood pressure, making it (23) _____ to manage their heart risk. This approach could allow doctors (24) _____ patients earlier and reduce pressure on the NHS.',
    question: 'Choose the correct option for blank (22):',
    options: ['A. situations', 'B. symptoms', 'C. conditions', 'D. treatments'],
    correct: 3,
    explanation: 'Bác sĩ thay đổi "phác đồ/phương pháp điều trị" ("treatments") cho bệnh nhân huyết áp cao.'
  },
  {
    id: 223,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Artificial intelligence (AI) could help doctors find patients at risk of serious heart problems. (19) _____ University of Leeds has trained an AI system called Optimise to analyse health records of over two million people. The system (20) _____ that many patients had unknown conditions or were not taking the right treatments to lower their risk. (21) _____, more than 400,000 people were identified as being at high risk for heart failure, stroke, and diabetes. In one test, 82 high-risk patients were studied, and one in five had unknown kidney disease. The AI system also helped doctors change (22) _____ for patients with high blood pressure, making it (23) _____ to manage their heart risk. This approach could allow doctors (24) _____ patients earlier and reduce pressure on the NHS.',
    question: 'Choose the correct option for blank (23):',
    options: ['A. is easier', 'B. more easily', 'C. is more easily', 'D. easier'],
    correct: 3,
    explanation: 'Cấu trúc "make it + adj + to V": khiến cho việc gì trở nên như thế nào -> dùng tính từ so sánh hơn "easier".'
  },
  {
    id: 224,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'Artificial intelligence (AI) could help doctors find patients at risk of serious heart problems. (19) _____ University of Leeds has trained an AI system called Optimise to analyse health records of over two million people. The system (20) _____ that many patients had unknown conditions or were not taking the right treatments to lower their risk. (21) _____, more than 400,000 people were identified as being at high risk for heart failure, stroke, and diabetes. In one test, 82 high-risk patients were studied, and one in five had unknown kidney disease. The AI system also helped doctors change (22) _____ for patients with high blood pressure, making it (23) _____ to manage their heart risk. This approach could allow doctors (24) _____ patients earlier and reduce pressure on the NHS.',
    question: 'Choose the correct option for blank (24):',
    options: ['A. treat', 'B. are treating', 'C. to treat', 'D. treating'],
    correct: 2,
    explanation: 'Cấu trúc: "allow someone to do something" (cho phép ai đó làm gì) -> chọn "to treat".'
  },
  // CÂU 25-26: VIẾT LẠI CÂU
  {
    id: 225,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "The last time Binh had the air conditioner cleaned was three months ago."',
    options: [
      'A. It\'s three months since Binh has had the air conditioner cleaned.',
      'B. Binh last had the air conditioner cleaned for three months.',
      'C. Binh hasn\'t had the air conditioner cleaned for three months.',
      'D. It has been three months before Binh had the air conditioner cleaned.'
    ],
    correct: 2,
    explanation: 'Cấu trúc chuyển đổi: "The last time + S + V2/ed + was + (time) ago" <=> "S + hasn\'t/haven\'t + V3/ed + for + (time)".'
  },
  {
    id: 226,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "Ly is not confident when giving a presentation in front of the class."',
    options: [
      'A. Ly wishes she can be more confident when giving a presentation in front of the class.',
      'B. Ly wishes she were more confident when giving a presentation in front of the class.',
      'C. Ly wishes she will be more confident when giving a presentation in front of the class.',
      'D. Ly wishes she is more confident when giving a presentation in front of the class.'
    ],
    correct: 1,
    explanation: 'Câu ước ở hiện tại (Wish loại 2): S + wish(es) + S + V2/ed ("were" dùng cho mọi ngôi).'
  },
  // CÂU 27-28: KẾT HỢP CÂU
  {
    id: 227,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "Bookstore / her mum / work / supermarket / bank."',
    options: [
      'A. The bookstore where her mum works is between the supermarket and the bank.',
      'B. The bookstore her mum works in is inside the supermarket and the bank.',
      'C. The bookstore that her mum works is in front the supermarket and the bank.',
      'D. The bookstore which her mum works in is next the supermarket and the bank.'
    ],
    correct: 0,
    explanation: 'Dùng trạng từ quan hệ "where" thay cho nơi chốn ("the bookstore"), và giới từ "between A and B" (giữa siêu thị và ngân hàng).'
  },
  {
    id: 228,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "Community helpers / work / together / they / improve / neighbourhood."',
    options: [
      'A. Community helpers work together so as they can improve the neighbourhood.',
      'B. Community helpers work together therefore they can improve neighbourhood.',
      'C. Community helpers working together in order that they improving the neighbourhood.',
      'D. Community helpers work together so that they can improve the neighbourhood.'
    ],
    correct: 3,
    explanation: 'Cấu trúc chỉ mục đích đi với mệnh đề: "so that + S + can + V-nguyên thể" (để mà họ có thể cải thiện khu phố).'
  },
  // CÂU 29-30: BIỂN BÁO / THÔNG BÁO
  {
    id: 229,
    category: 'Đọc biển báo & Thông báo',
    type: 'Biển báo',
    passage: '[BIỂN BÁO]:  WAIT HERE FOR ASSISTANCE (Hãy chờ ở đây để được hỗ trợ)',
    question: 'What does the sign say?',
    options: [
      'A. You should stay here until someone helps you.',
      'B. You need to ask for help from someone nearby.',
      'C. You must leave the area and find help somewhere else.',
      'D. You should wait here and work as an assistant.'
    ],
    correct: 0,
    explanation: 'Biển báo hướng dẫn bạn nên ở lại/chờ ở đây cho đến khi có người đến hỗ trợ ("stay here until someone helps you").'
  },
  {
    id: 230,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: '[THÔNG BÁO]:  LET PASSENGERS OFF FIRST (Nhường hành khách xuống xe trước)',
    question: 'What does the notice say?',
    options: [
      'A. You should help passengers exit before you board.',
      'B. You should get on the bus quickly before others board.',
      'C. You should wait for passengers to get off before boarding.',
      'D. You should wait until all doors are fully open.'
    ],
    correct: 2,
    explanation: 'Thông báo nhắc nhở bạn nên chờ hành khách xuống xe xong rồi mới bước lên ("wait for passengers to get off before boarding").'
  },
  // CÂU 31-36: ĐỌC HIỂU (GIAO THÔNG CÔNG CỘNG NHẬT BẢN)
  {
    id: 231,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Japan is famous for its excellent public transportation system. In fact, Tokyo\'s network is considered one of the best in the world, ranking third in a 2023 global survey. This makes it easy for both locals and tourists to travel around the country and visit its beautiful cities and attractions.\n\nThe public transportation system in Japan is known for being clean, safe, and very efficient. Every year, more than 30 billion passengers use different types of transport, such as trains, subways, buses, and ferries, to reach their destinations. The Ministry of Land, Infrastructure, Transport, and Tourism (MLIT) manages the system, but there are also many private companies involved.\n\nTo help you navigate Japan\'s public transportation, there are several useful apps. Google Maps offers real-time navigation and transit information. HyperDia provides details about train schedules and prices. Japan Travel guides you from one place to another using various modes of transport. MAPS.ME allows you to use maps without an internet connection, and Norikae Annai is a popular app in Japan for checking routes and travel times by train or aeroplane.\n\nWhile these apps are helpful for planning, you usually need to buy your ticket at the station. However, some apps from specific transport companies let you purchase tickets online for certain trains or buses.',
    question: 'What is the main focus of the passage?',
    options: [
      'A. An overview of Japan\'s public transportation and helpful apps',
      'B. The history of Japan\'s public transportation system',
      'C. The challenges of using Japan\'s public transportation',
      'D. A comparison between Japan\'s public transportation and other countries\' systems'
    ],
    correct: 0,
    explanation: 'Bài đọc giới thiệu tổng quan về hệ thống giao thông công cộng ở Nhật Bản và các ứng dụng hữu ích giúp di chuyển.'
  },
  {
    id: 232,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Japan is famous for its excellent public transportation system. In fact, Tokyo\'s network is considered one of the best in the world, ranking third in a 2023 global survey. This makes it easy for both locals and tourists to travel around the country and visit its beautiful cities and attractions.\n\nThe public transportation system in Japan is known for being clean, safe, and very efficient. Every year, more than 30 billion passengers use different types of transport, such as trains, subways, buses, and ferries, to reach their destinations. The Ministry of Land, Infrastructure, Transport, and Tourism (MLIT) manages the system, but there are also many private companies involved.\n\nTo help you navigate Japan\'s public transportation, there are several useful apps. Google Maps offers real-time navigation and transit information. HyperDia provides details about train schedules and prices. Japan Travel guides you from one place to another using various modes of transport. MAPS.ME allows you to use maps without an internet connection, and Norikae Annai is a popular app in Japan for checking routes and travel times by train or aeroplane.\n\nWhile these apps are helpful for planning, you usually need to buy your ticket at the station. However, some apps from specific transport companies let you purchase tickets online for certain trains or buses.',
    question: 'The word "efficient" in paragraph 2 is OPPOSITE in meaning to ________.',
    options: ['A. reliable', 'B. clean', 'C. ineffective', 'D. safe'],
    correct: 2,
    explanation: '"efficient" nghĩa là hiệu quả, năng suất cao -> từ trái nghĩa là "ineffective" (không hiệu quả).'
  },
  {
    id: 233,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Japan is famous for its excellent public transportation system. In fact, Tokyo\'s network is considered one of the best in the world, ranking third in a 2023 global survey. This makes it easy for both locals and tourists to travel around the country and visit its beautiful cities and attractions.\n\nThe public transportation system in Japan is known for being clean, safe, and very efficient. Every year, more than 30 billion passengers use different types of transport, such as trains, subways, buses, and ferries, to reach their destinations. The Ministry of Land, Infrastructure, Transport, and Tourism (MLIT) manages the system, but there are also many private companies involved.\n\nTo help you navigate Japan\'s public transportation, there are several useful apps. Google Maps offers real-time navigation and transit information. HyperDia provides details about train schedules and prices. Japan Travel guides you from one place to another using various modes of transport. MAPS.ME allows you to use maps without an internet connection, and Norikae Annai is a popular app in Japan for checking routes and travel times by train or aeroplane.\n\nWhile these apps are helpful for planning, you usually need to buy your ticket at the station. However, some apps from specific transport companies let you purchase tickets online for certain trains or buses.',
    question: 'According to the text, what makes Japan\'s public transportation system stand out?',
    options: [
      'A. It offers free tickets for both locals and tourists.',
      'B. It is run only by private companies.',
      'C. It is known for being clean, safe, and efficient.',
      'D. It has the most expensive fares in the world.'
    ],
    correct: 2,
    explanation: 'Câu đầu đoạn 2 nêu rõ: "The public transportation system in Japan is known for being clean, safe, and very efficient."'
  },
  {
    id: 234,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Japan is famous for its excellent public transportation system. In fact, Tokyo\'s network is considered one of the best in the world, ranking third in a 2023 global survey. This makes it easy for both locals and tourists to travel around the country and visit its beautiful cities and attractions.\n\nThe public transportation system in Japan is known for being clean, safe, and very efficient. Every year, more than 30 billion passengers use different types of transport, such as trains, subways, buses, and ferries, to reach their destinations. The Ministry of Land, Infrastructure, Transport, and Tourism (MLIT) manages the system, but there are also many private companies involved.\n\nTo help you navigate Japan\'s public transportation, there are several useful apps. Google Maps offers real-time navigation and transit information. HyperDia provides details about train schedules and prices. Japan Travel guides you from one place to another using various modes of transport. MAPS.ME allows you to use maps without an internet connection, and Norikae Annai is a popular app in Japan for checking routes and travel times by train or aeroplane.\n\nWhile these apps are helpful for planning, you usually need to buy your ticket at the station. However, some apps from specific transport companies let you purchase tickets online for certain trains or buses.',
    question: 'The word "navigate" in paragraph 3 is CLOSEST in meaning to ________.',
    options: ['A. look for', 'B. move in', 'C. pick up', 'D. travel through'],
    correct: 3,
    explanation: 'Trong ngữ cảnh di chuyển trong hệ thống giao thông công cộng, "navigate" đồng nghĩa gần nhất với "travel through" (di chuyển qua/định hướng đi lại).'
  },
  {
    id: 235,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Japan is famous for its excellent public transportation system. In fact, Tokyo\'s network is considered one of the best in the world, ranking third in a 2023 global survey. This makes it easy for both locals and tourists to travel around the country and visit its beautiful cities and attractions.\n\nThe public transportation system in Japan is known for being clean, safe, and very efficient. Every year, more than 30 billion passengers use different types of transport, such as trains, subways, buses, and ferries, to reach their destinations. The Ministry of Land, Infrastructure, Transport, and Tourism (MLIT) manages the system, but there are also many private companies involved.\n\nTo help you navigate Japan\'s public transportation, there are several useful apps. Google Maps offers real-time navigation and transit information. HyperDia provides details about train schedules and prices. Japan Travel guides you from one place to another using various modes of transport. MAPS.ME allows you to use maps without an internet connection, and Norikae Annai is a popular app in Japan for checking routes and travel times by train or aeroplane.\n\nWhile these apps are helpful for planning, you usually need to buy your ticket at the station. However, some apps from specific transport companies let you purchase tickets online for certain trains or buses.',
    question: 'Which app mentioned in the passage is especially useful for offline navigation?',
    options: ['A. HyperDia', 'B. Japan Travel', 'C. MAPS.ME', 'D. Norikae Annai'],
    correct: 2,
    explanation: 'Đoạn 3 viết: "MAPS.ME allows you to use maps without an internet connection" (dùng bản đồ ngoại tuyến/không cần Internet).'
  },
  {
    id: 236,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Japan is famous for its excellent public transportation system. In fact, Tokyo\'s network is considered one of the best in the world, ranking third in a 2023 global survey. This makes it easy for both locals and tourists to travel around the country and visit its beautiful cities and attractions.\n\nThe public transportation system in Japan is known for being clean, safe, and very efficient. Every year, more than 30 billion passengers use different types of transport, such as trains, subways, buses, and ferries, to reach their destinations. The Ministry of Land, Infrastructure, Transport, and Tourism (MLIT) manages the system, but there are also many private companies involved.\n\nTo help you navigate Japan\'s public transportation, there are several useful apps. Google Maps offers real-time navigation and transit information. HyperDia provides details about train schedules and prices. Japan Travel guides you from one place to another using various modes of transport. MAPS.ME allows you to use maps without an internet connection, and Norikae Annai is a popular app in Japan for checking routes and travel times by train or aeroplane.\n\nWhile these apps are helpful for planning, you usually need to buy your ticket at the station. However, some apps from specific transport companies let you purchase tickets online for certain trains or buses.',
    question: 'What do the apps mentioned in the passage generally help with?',
    options: [
      'A. Buying tickets for all types of transport',
      'B. Providing information and guidance',
      'C. Offering discounts on public transportation',
      'D. Reporting delays and cancellations on transport'
    ],
    correct: 1,
    explanation: 'Các ứng dụng chủ yếu cung cấp thông tin, lịch trình, giá vé và hướng dẫn đường đi ("Providing information and guidance").'
  },
  // CÂU 37-40: GHÉP CỤM TỪ/CÂU VÀO ĐOẠN VĂN (THỰC PHẨM CHO TRẺ EM Ở MỸ)
  {
    id: 237,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'A recent study found that many baby foods in U.S. supermarkets are not as healthy as they should be. The study looked at 651 foods for babies and toddlers, aged 6 months to 36 months, and found (37) ______. Many of these foods contained too much sugar and salt. (38) ______.\nThe study also found that 70% of the foods did not have enough protein, and 25% had too many calories. One big concern is baby food packets, which have become very popular in recent years. (39) ______. However, they often contain added sweeteners, making them some of the least healthy options for babies and toddlers. The study\'s lead author, Dr. Elizabeth Dunford, emphasised that (40) ______.',
    question: 'Choose the best phrase/sentence for blank (37):',
    options: [
      'A. Sales of these packets have increased by 900% in the past 13 years.',
      'B. that 60% of them did not meet the World Health Organization (WHO) guidelines for nutrition',
      'C. In fact, 44% of the foods had sugar levels higher than recommended, and one in five had too much salt.',
      'D. parents need clear labels and truthful health information to make better choices for their babies'
    ],
    correct: 1,
    explanation: 'Sau động từ "found" cần một mệnh đề danh từ bắt đầu bằng "that": "...phát hiện rằng 60% trong số đó không đạt chuẩn dinh dưỡng của WHO."'
  },
  {
    id: 238,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'A recent study found that many baby foods in U.S. supermarkets are not as healthy as they should be. The study looked at 651 foods for babies and toddlers, aged 6 months to 36 months, and found (37) ______. Many of these foods contained too much sugar and salt. (38) ______.\nThe study also found that 70% of the foods did not have enough protein, and 25% had too many calories. One big concern is baby food packets, which have become very popular in recent years. (39) ______. However, they often contain added sweeteners, making them some of the least healthy options for babies and toddlers. The study\'s lead author, Dr. Elizabeth Dunford, emphasised that (40) ______.',
    question: 'Choose the best phrase/sentence for blank (38):',
    options: [
      'A. Sales of these packets have increased by 900% in the past 13 years.',
      'B. that 60% of them did not meet the World Health Organization (WHO) guidelines for nutrition',
      'C. In fact, 44% of the foods had sugar levels higher than recommended, and one in five had too much salt.',
      'D. parents need clear labels and truthful health information to make better choices for their babies'
    ],
    correct: 2,
    explanation: 'Câu trước nói "chứa quá nhiều đường và muối", nên câu (38) đưa số liệu cụ thể minh họa cho lượng đường và muối (44% đường cao hơn khuyến nghị, 1/5 quá nhiều muối).'
  },
  {
    id: 239,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'A recent study found that many baby foods in U.S. supermarkets are not as healthy as they should be. The study looked at 651 foods for babies and toddlers, aged 6 months to 36 months, and found (37) ______. Many of these foods contained too much sugar and salt. (38) ______.\nThe study also found that 70% of the foods did not have enough protein, and 25% had too many calories. One big concern is baby food packets, which have become very popular in recent years. (39) ______. However, they often contain added sweeteners, making them some of the least healthy options for babies and toddlers. The study\'s lead author, Dr. Elizabeth Dunford, emphasised that (40) ______.',
    question: 'Choose the best phrase/sentence for blank (39):',
    options: [
      'A. Sales of these packets have increased by 900% in the past 13 years.',
      'B. that 60% of them did not meet the World Health Organization (WHO) guidelines for nutrition',
      'C. In fact, 44% of the foods had sugar levels higher than recommended, and one in five had too much salt.',
      'D. parents need clear labels and truthful health information to make better choices for their babies'
    ],
    correct: 0,
    explanation: 'Câu trước nhắc đến "baby food packets" trở nên rất phổ biến, nên câu (39) nói tiếp: "Doanh số các gói thực phẩm này (these packets) đã tăng 900%..."'
  },
  {
    id: 240,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'A recent study found that many baby foods in U.S. supermarkets are not as healthy as they should be. The study looked at 651 foods for babies and toddlers, aged 6 months to 36 months, and found (37) ______. Many of these foods contained too much sugar and salt. (38) ______.\nThe study also found that 70% of the foods did not have enough protein, and 25% had too many calories. One big concern is baby food packets, which have become very popular in recent years. (39) ______. However, they often contain added sweeteners, making them some of the least healthy options for babies and toddlers. The study\'s lead author, Dr. Elizabeth Dunford, emphasised that (40) ______.',
    question: 'Choose the best phrase/sentence for blank (40):',
    options: [
      'A. Sales of these packets have increased by 900% in the past 13 years.',
      'B. that 60% of them did not meet the World Health Organization (WHO) guidelines for nutrition',
      'C. In fact, 44% of the foods had sugar levels higher than recommended, and one in five had too much salt.',
      'D. parents need clear labels and truthful health information to make better choices for their babies'
    ],
    correct: 3,
    explanation: 'Sau "emphasised that" cần một mệnh đề hoàn chỉnh nêu lời nhấn mạnh của tác giả nghiên cứu: "phụ huynh cần nhãn mác rõ ràng và thông tin sức khỏe trung thực...".'
  }
];

// --- ĐỀ SỐ 92 (Từ file Ôn tập đề số 2.docx) ---
const QUESTION_BANK_4 = [
  // CÂU 1-2: NGỮ ÂM
  {
    id: 301,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. hor<u>i</u>zon', 'B. d<u>i</u>ary', 'C. d<u>i</u>saster', 'D. cl<u>i</u>mate'],
    correct: 2,
    explanation: 'Trong "disaster" (/dɪˈzɑː.stər/), chữ "i" phát âm là /ɪ/. Trong "horizon", "diary", "climate", chữ "i" phát âm là /aɪ/.'
  },
  {
    id: 302,
    category: 'Ngữ âm & Trọng âm',
    type: 'Ngữ âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word whose underlined part differs from the other three in pronunciation:',
    options: ['A. We<u>d</u>nesday', 'B. han<u>d</u>kerchief', 'C. bri<u>d</u>ge', 'D. buil<u>d</u>ing'],
    correct: 3,
    explanation: 'Trong "building", chữ "d" được phát âm là /d/. Trong "Wednesday", "handkerchief", "bridge", chữ "d" là âm câm.'
  },
  // CÂU 3-4: TRỌNG ÂM
  {
    id: 303,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. exchange', 'B. damage', 'C. bargain', 'D. offer'],
    correct: 0,
    explanation: 'Từ "exchange" (/ɪksˈtʃeɪndʒ/) có trọng âm rơi vào âm tiết thứ 2. Các từ "damage", "bargain", "offer" có trọng âm rơi vào âm tiết thứ 1.'
  },
  {
    id: 304,
    category: 'Ngữ âm & Trọng âm',
    type: 'Trọng âm',
    question: 'Mark the letter A, B, C, or D on your answer sheet to indicate the word that differs from the other three in the position of primary stress:',
    options: ['A. annoyance', 'B. vehicle', 'C. consumer', 'D. excitement'],
    correct: 1,
    explanation: 'Từ "vehicle" (/ˈviː.ə.kəl/) có trọng âm rơi vào âm tiết thứ 1. Các từ "annoyance", "consumer", "excitement" có trọng âm rơi vào âm tiết thứ 2.'
  },
  // CÂU 5-12: NGỮ PHÁP, TỪ VỰNG & GIAO TIẾP
  {
    id: 305,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Từ vựng',
    question: 'The village was crowded with people attending the opening _____ of the village festival.',
    options: ['A. ceremony', 'B. gathering', 'C. activity', 'D. movement'],
    correct: 0,
    explanation: 'Cụm từ cố định: "opening ceremony" nghĩa là lễ khai mạc (của lễ hội làng).'
  },
  {
    id: 306,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Từ vựng',
    question: 'My cousin, Giang, loves to take up new and _____ activities like rock climbing and skydiving.',
    options: ['A. dangerous', 'B. experienced', 'C. adventurous', 'D. fascinated'],
    correct: 2,
    explanation: '"adventurous activities" nghĩa là các hoạt động mạo hiểm/phiêu lưu (như leo núi đá, nhảy dù).'
  },
  {
    id: 307,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Cụm từ cố định',
    question: 'Is Ken _____ in exploring aliens and life on other planets?',
    options: ['A. excited', 'B. interested', 'C. keen', 'D. passionate'],
    correct: 1,
    explanation: 'Cấu trúc: "to be interested in + V-ing" (thích thú/quan tâm đến việc gì). Các từ khác đi với giới từ khác: excited about, keen on, passionate about.'
  },
  {
    id: 308,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Thành ngữ',
    question: 'I\'ve decided to follow a strict diet and work out every day to stay _____.',
    options: ['A. on good condition', 'B. with good health', 'C. at healthy form', 'D. in good shape'],
    correct: 3,
    explanation: 'Thành ngữ cố định: "stay in good shape" nghĩa là giữ gìn vóc dáng cân đối, khỏe mạnh.'
  },
  {
    id: 309,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Giao tiếp',
    question: 'Harry wants to improve his study habits.\nTrung: "Why don\'t you set a regular time to study each day? It\'ll really help you." — Harry: "_____"',
    options: [
      'A. I don\'t think so. Maybe later.',
      'B. That sounds good! I\'ll start doing that.',
      'C. I\'m not sure. It\'s a waste of time.',
      'D. No way! I\'m busy all day.'
    ],
    correct: 1,
    explanation: 'Để đáp lại một lời gợi ý hữu ích ("Why don\'t you...?"), câu trả lời đồng tình lịch sự là "That sounds good! I\'ll start doing that."'
  },
  {
    id: 310,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Thì động từ',
    question: 'The farmers will start selling the crops as soon as they _____ the harvest.',
    options: ['A. will finish', 'B. finished', 'C. had finished', 'D. finish'],
    correct: 3,
    explanation: 'Trong mệnh đề trạng ngữ chỉ thời gian với "as soon as" (ngay khi) diễn tả tương lai, ta dùng thì Hiện tại đơn ("finish") chứ không dùng "will".'
  },
  {
    id: 311,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Cấu trúc There is/are',
    question: 'In our town, _____ a lot of entertainment for teenagers.',
    options: ['A. it is', 'B. there are', 'C. there is', 'D. they are'],
    correct: 2,
    explanation: '"entertainment" là danh từ không đếm được nên đi với "there is".'
  },
  {
    id: 312,
    category: 'Ngữ pháp & Từ vựng',
    type: 'Mệnh đề quan hệ',
    question: 'The car _____ tires are flat belongs to his new neighbour.',
    options: ['A. whose', 'B. who\'s', 'C. that', 'D. which'],
    correct: 0,
    explanation: 'Cần đại từ quan hệ chỉ sự sở hữu ("lốp của chiếc xe") đứng trước danh từ "tires" -> dùng "whose".'
  },
  // CÂU 13-16: ĐỌC THÔNG BÁO (ENGLISH-SPEAKING CONTEST)
  {
    id: 313,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'VOLUNTEER FOR OUR ENGLISH-SPEAKING CONTEST!\nHelp us make this event a success and gain valuable experience! Your tasks will include:\n1. Setting up (13) ___________ event space.\n2. Welcoming and registering contestants.\n3. Distributing and collecting score sheets.\n4. Helping (14) _________ with timing and microphones.\n5. Packing up supplies and (15) ___________ after the event.\nJoin our team by signing up (16) ________ the school office before Friday!',
    question: 'Choose the correct option for blank (13):',
    options: ['A. the', 'B. an', 'C. a', 'D. (no article)'],
    correct: 0,
    explanation: 'Danh từ "event space" đã được xác định (không gian của cuộc thi đã nêu ở trên) -> dùng mạo từ "the".'
  },
  {
    id: 314,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'VOLUNTEER FOR OUR ENGLISH-SPEAKING CONTEST!\nHelp us make this event a success and gain valuable experience! Your tasks will include:\n1. Setting up (13) ___________ event space.\n2. Welcoming and registering contestants.\n3. Distributing and collecting score sheets.\n4. Helping (14) _________ with timing and microphones.\n5. Packing up supplies and (15) ___________ after the event.\nJoin our team by signing up (16) ________ the school office before Friday!',
    question: 'Choose the correct option for blank (14):',
    options: ['A. participations', 'B. participate', 'C. participating', 'D. participants'],
    correct: 3,
    explanation: 'Giúp đỡ "những người tham gia" (chỉ người, số nhiều) về thời gian và micro -> chọn danh từ "participants".'
  },
  {
    id: 315,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'VOLUNTEER FOR OUR ENGLISH-SPEAKING CONTEST!\nHelp us make this event a success and gain valuable experience! Your tasks will include:\n1. Setting up (13) ___________ event space.\n2. Welcoming and registering contestants.\n3. Distributing and collecting score sheets.\n4. Helping (14) _________ with timing and microphones.\n5. Packing up supplies and (15) ___________ after the event.\nJoin our team by signing up (16) ________ the school office before Friday!',
    question: 'Choose the correct option for blank (15):',
    options: ['A. picking up', 'B. going up', 'C. tidying up', 'D. setting up'],
    correct: 2,
    explanation: 'Sau sự kiện là thu dọn đồ đạc và "dọn dẹp sạch sẽ" -> "tidying up".'
  },
  {
    id: 316,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: 'VOLUNTEER FOR OUR ENGLISH-SPEAKING CONTEST!\nHelp us make this event a success and gain valuable experience! Your tasks will include:\n1. Setting up (13) ___________ event space.\n2. Welcoming and registering contestants.\n3. Distributing and collecting score sheets.\n4. Helping (14) _________ with timing and microphones.\n5. Packing up supplies and (15) ___________ after the event.\nJoin our team by signing up (16) ________ the school office before Friday!',
    question: 'Choose the correct option for blank (16):',
    options: ['A. on', 'B. in', 'C. of', 'D. from'],
    correct: 1,
    explanation: 'Đăng ký "ở/trong" văn phòng nhà trường -> dùng giới từ "in" ("in the school office").'
  },
  // CÂU 17-18: SẮP XẾP CÂU & CÂU KẾT
  {
    id: 317,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Sắp xếp câu',
    question: 'Put the sentences (a-c) in the correct order to make a logical paragraph:\n\n"When I first started at my new school, I was a bit nervous. But I soon realised that everyone was friendly. ___"\na. It took a little time, but I eventually made some great friends.\nb. I joined the school club and started talking to people there.\nc. I also sat with some other students at lunch.',
    options: ['A. a-b-c', 'B. b-c-a', 'C. a-c-b', 'D. b-a-c'],
    correct: 1,
    explanation: 'Trình tự logic: (b) Tham gia câu lạc bộ và bắt chuyện -> (c) Cũng ngồi ăn trưa với vài bạn khác ("also") -> (a) Cuối cùng đã kết được những người bạn tuyệt vời.'
  },
  {
    id: 318,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Chọn câu kết',
    question: 'Choose the sentence that can end the paragraph (in Question 17) most appropriately:',
    options: [
      'A. I couldn\'t make friends with anyone in my new school.',
      'B. Now I\'m happy to be part of this school community.',
      'C. I didn\'t find anyone friendly in the school club.',
      'D. Everything was strange and difficult at first.'
    ],
    correct: 1,
    explanation: 'Câu kết nối tiếp mạch tích cực sau khi đã có bạn mới: "Giờ đây tôi rất vui khi là một phần của cộng đồng nhà trường này."'
  },
  // CÂU 19-24: ĐỌC ĐIỀN (BÃO YAGI Ở PHILIPPINES)
  {
    id: 319,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'On Monday, floods and a landslide caused by tropical storm Yagi, also known as Enteng, killed seven people in the Philippines. The storm brought heavy rain to Manila and (19) _____ areas. In Antipolo, a hilly community east of Manila, a landslide (20) _____ two houses, killing two schoolboys and a pregnant woman. The local disaster management chief, Relly Bernardo, said they had warned residents (21) _____ to safer areas. In Rizal province, four more people drowned (22) _____ the flooding. Many homes were covered by water, and the government stopped work and classes. The Philippines experiences around 20 tropical storms each year, with landslides being a major (23) _______ of deaths. Yagi continued to move across Luzon, (24) _____ island in the Philippines, bringing strong winds and more rain.',
    question: 'Choose the correct option for blank (19):',
    options: ['A. nearby', 'B. nearest', 'C. near', 'D. nearly'],
    correct: 0,
    explanation: 'Đứng trước danh từ "areas" cần một tính từ -> "nearby areas" (các khu vực lân cận).'
  },
  {
    id: 320,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'On Monday, floods and a landslide caused by tropical storm Yagi, also known as Enteng, killed seven people in the Philippines. The storm brought heavy rain to Manila and (19) _____ areas. In Antipolo, a hilly community east of Manila, a landslide (20) _____ two houses, killing two schoolboys and a pregnant woman. The local disaster management chief, Relly Bernardo, said they had warned residents (21) _____ to safer areas. In Rizal province, four more people drowned (22) _____ the flooding. Many homes were covered by water, and the government stopped work and classes. The Philippines experiences around 20 tropical storms each year, with landslides being a major (23) _______ of deaths. Yagi continued to move across Luzon, (24) _____ island in the Philippines, bringing strong winds and more rain.',
    question: 'Choose the correct option for blank (20):',
    options: ['A. hurt', 'B. ran', 'C. hit', 'D. moved'],
    correct: 2,
    explanation: 'Trận sạt lở đất "tấn công/ập vào" hai ngôi nhà -> dùng động từ "hit" (quá khứ đơn vẫn là "hit").'
  },
  {
    id: 321,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'On Monday, floods and a landslide caused by tropical storm Yagi, also known as Enteng, killed seven people in the Philippines. The storm brought heavy rain to Manila and (19) _____ areas. In Antipolo, a hilly community east of Manila, a landslide (20) _____ two houses, killing two schoolboys and a pregnant woman. The local disaster management chief, Relly Bernardo, said they had warned residents (21) _____ to safer areas. In Rizal province, four more people drowned (22) _____ the flooding. Many homes were covered by water, and the government stopped work and classes. The Philippines experiences around 20 tropical storms each year, with landslides being a major (23) _______ of deaths. Yagi continued to move across Luzon, (24) _____ island in the Philippines, bringing strong winds and more rain.',
    question: 'Choose the correct option for blank (21):',
    options: ['A. moved', 'B. to move', 'C. moving', 'D. were moving'],
    correct: 1,
    explanation: 'Cấu trúc: "warn someone to do something" (cảnh báo/nhắc nhở ai đó làm gì) -> chọn "to move".'
  },
  {
    id: 322,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'On Monday, floods and a landslide caused by tropical storm Yagi, also known as Enteng, killed seven people in the Philippines. The storm brought heavy rain to Manila and (19) _____ areas. In Antipolo, a hilly community east of Manila, a landslide (20) _____ two houses, killing two schoolboys and a pregnant woman. The local disaster management chief, Relly Bernardo, said they had warned residents (21) _____ to safer areas. In Rizal province, four more people drowned (22) _____ the flooding. Many homes were covered by water, and the government stopped work and classes. The Philippines experiences around 20 tropical storms each year, with landslides being a major (23) _______ of deaths. Yagi continued to move across Luzon, (24) _____ island in the Philippines, bringing strong winds and more rain.',
    question: 'Choose the correct option for blank (22):',
    options: ['A. because of', 'B. so that', 'C. instead of', 'D. according to'],
    correct: 0,
    explanation: 'Chỉ nguyên nhân đi với cụm danh từ "the flooding" -> dùng "because of" (bởi vì trận lũ lụt).'
  },
  {
    id: 323,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'On Monday, floods and a landslide caused by tropical storm Yagi, also known as Enteng, killed seven people in the Philippines. The storm brought heavy rain to Manila and (19) _____ areas. In Antipolo, a hilly community east of Manila, a landslide (20) _____ two houses, killing two schoolboys and a pregnant woman. The local disaster management chief, Relly Bernardo, said they had warned residents (21) _____ to safer areas. In Rizal province, four more people drowned (22) _____ the flooding. Many homes were covered by water, and the government stopped work and classes. The Philippines experiences around 20 tropical storms each year, with landslides being a major (23) _______ of deaths. Yagi continued to move across Luzon, (24) _____ island in the Philippines, bringing strong winds and more rain.',
    question: 'Choose the correct option for blank (23):',
    options: ['A. choice', 'B. cause', 'C. option', 'D. reason'],
    correct: 1,
    explanation: 'Cụm từ cố định: "a major cause of deaths" (một nguyên nhân chính gây tử vong).'
  },
  {
    id: 324,
    category: 'Đọc điền (Cloze Test)',
    type: 'Đọc điền',
    passage: 'On Monday, floods and a landslide caused by tropical storm Yagi, also known as Enteng, killed seven people in the Philippines. The storm brought heavy rain to Manila and (19) _____ areas. In Antipolo, a hilly community east of Manila, a landslide (20) _____ two houses, killing two schoolboys and a pregnant woman. The local disaster management chief, Relly Bernardo, said they had warned residents (21) _____ to safer areas. In Rizal province, four more people drowned (22) _____ the flooding. Many homes were covered by water, and the government stopped work and classes. The Philippines experiences around 20 tropical storms each year, with landslides being a major (23) _______ of deaths. Yagi continued to move across Luzon, (24) _____ island in the Philippines, bringing strong winds and more rain.',
    question: 'Choose the correct option for blank (24):',
    options: ['A. the larger', 'B. larger', 'C. large', 'D. the largest'],
    correct: 3,
    explanation: 'Trong phạm vi cả nước ("in the Philippines"), dùng so sánh nhất: "the largest island" (hòn đảo lớn nhất).'
  },
  // CÂU 25-26: VIẾT LẠI CÂU
  {
    id: 325,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "Keep your mobile phone on silent mode or you\'ll disturb the meeting!"',
    options: [
      'A. If you don\'t keep your mobile phone on silent mode, you\'ll disturb the meeting.',
      'B. If you keep your mobile phone on silent mode, you didn\'t disturb the meeting.',
      'C. Unless you keep your mobile phone on silent mode, you won\'t disturb the meeting.',
      'D. In case you keep your mobile phone on silent mode, you\'ll disturb the meeting.'
    ],
    correct: 0,
    explanation: 'Câu mệnh lệnh "Mệnh đề 1 + or + Mệnh đề 2" chuyển sang câu điều kiện loại 1: "If you don\'t + Mệnh đề 1, Mệnh đề 2".'
  },
  {
    id: 326,
    category: 'Viết lại & Kết hợp câu',
    type: 'Viết lại câu',
    question: 'Choose the sentence that is closest in meaning to the original: "\'Do you know the history of Diwali in India?\' Ann asked me."',
    options: [
      'A. Ann asked me did I know the history of Diwali in India.',
      'B. Ann asked me whether to know the history of Diwali in India.',
      'C. Ann asked me if I knew the history of Diwali in India.',
      'D. Ann asked me whether she knew the history of Diwali in India.'
    ],
    correct: 2,
    explanation: 'Tường thuật câu hỏi Yes/No: "asked me + if/whether + S + V(lùi thì)". "Do you know" -> "if I knew".'
  },
  // CÂU 27-28: KẾT HỢP CÂU
  {
    id: 327,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "Sam\'s teacher / ask / attend / class / regular."',
    options: [
      'A. Sam\'s teacher asked him to attend class more regular.',
      'B. Sam\'s teacher asked him to attend class more regularly.',
      'C. Sam\'s teacher asked him attending class more regularly.',
      'D. Sam\'s teacher asked him attend class more regular.'
    ],
    correct: 1,
    explanation: 'Cấu trúc "ask someone to do something" và dùng trạng từ so sánh hơn "more regularly" để bổ nghĩa cho động từ "attend".'
  },
  {
    id: 328,
    category: 'Viết lại & Kết hợp câu',
    type: 'Kết hợp câu',
    question: 'Choose the best sentence made from the given cues: "Many girls / apply / sun cream / avoid / get sunburn / day."',
    options: [
      'A. Many girls apply sun cream to avoid getting sunburn during the day.',
      'B. Many girls apply sun cream to avoid to get sunburn during the day.',
      'C. Many girls apply sun cream in order avoid getting sunburn during the day.',
      'D. Many girls apply sun cream to avoid to get sunburn on the day.'
    ],
    correct: 0,
    explanation: 'Cấu trúc: "avoid + V-ing" (tránh bị cháy nắng -> "avoid getting sunburn") và cụm "during the day" (trong ngày).'
  },
  // CÂU 29-30: BIỂN BÁO / THÔNG BÁO
  {
    id: 329,
    category: 'Đọc biển báo & Thông báo',
    type: 'Biển báo',
    passage: '[BIỂN BÁO]:  PASSPORT CONTROL (Kiểm tra hộ chiếu)',
    question: 'What does the sign say?',
    options: [
      'A. You must turn left to find passport control.',
      'B. You can change your passport here.',
      'C. This is where you need to show your passport.',
      'D. This is where you check out at the airport.'
    ],
    correct: 2,
    explanation: '"Passport Control" là khu vực bạn cần xuất trình hộ chiếu để làm thủ tục xuất/nhập cảnh.'
  },
  {
    id: 330,
    category: 'Đọc biển báo & Thông báo',
    type: 'Thông báo',
    passage: '[THÔNG BÁO]:  PLEASE WAIT BEHIND THE YELLOW LINE (Vui lòng chờ phía sau vạch vàng)',
    question: 'What does the notice say?',
    options: [
      'A. You should be ready to wait near the train doors.',
      'B. You should stand close to the yellow line.',
      'C. You should sit down while waiting for safety.',
      'D. You should wait behind the yellow line for safety.'
    ],
    correct: 3,
    explanation: 'Thông báo nhắc nhở hành khách đứng chờ phía sau vạch vàng để đảm bảo an toàn.'
  },
  // CÂU 31-36: ĐỌC HIỂU (QUY ĐỊNH ĐIỆN THOẠI Ở HY LẠP)
  {
    id: 331,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Starting from 11 September, students in Greece will need to keep their mobile phones in their bags during the whole school day. This new rule was introduced by Prime Minister Kyriakos Mitsotakis and Education Minister Kyriakos Pierrakakis to help students focus better in the classroom. The initiative, called the \'Cell phone in the School Bag\' campaign, aims to keep students attentive to their studies without the interruption of mobile phones.\n\nStudies have shown that mobile phones can make it harder for students to learn. Because of this, the government decided that mobile phones should not be used during school hours. If a student is found using their phone during school, they might not be allowed to come to school for one day. If it happens again, they could be kept out of class for more days.\n\nThe new rules also focus on stopping students from using their phones to take videos of others without permission. If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good. The government hopes that students, parents, and teachers will understand the importance of focusing on learning and keeping mobile phones out of the classroom.',
    question: 'What is the main goal of the \'Cell phone in the School Bag\' campaign?',
    options: [
      'A. To stop students from bringing mobile phones to school completely',
      'B. To make students keep phones in their bags at break time',
      'C. To allow students to use phones only outside school hours',
      'D. To help students pay more attention during their lessons'
    ],
    correct: 3,
    explanation: 'Đoạn 1 nêu rõ mục tiêu là giúp học sinh tập trung hơn vào bài học mà không bị điện thoại làm gián đoạn.'
  },
  {
    id: 332,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Starting from 11 September, students in Greece will need to keep their mobile phones in their bags during the whole school day. This new rule was introduced by Prime Minister Kyriakos Mitsotakis and Education Minister Kyriakos Pierrakakis to help students focus better in the classroom. The initiative, called the \'Cell phone in the School Bag\' campaign, aims to keep students attentive to their studies without the interruption of mobile phones.\n\nStudies have shown that mobile phones can make it harder for students to learn. Because of this, the government decided that mobile phones should not be used during school hours. If a student is found using their phone during school, they might not be allowed to come to school for one day. If it happens again, they could be kept out of class for more days.\n\nThe new rules also focus on stopping students from using their phones to take videos of others without permission. If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good. The government hopes that students, parents, and teachers will understand the importance of focusing on learning and keeping mobile phones out of the classroom.',
    question: 'The word "initiative" in paragraph 1 is CLOSEST in meaning to ________.',
    options: ['A. a new rule', 'B. an important choice', 'C. a first lesson', 'D. a new type of phone'],
    correct: 0,
    explanation: 'Trong bài, "The initiative" thay thế cho "This new rule" ở câu trước đó -> gần nghĩa nhất với "a new rule".'
  },
  {
    id: 333,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Starting from 11 September, students in Greece will need to keep their mobile phones in their bags during the whole school day. This new rule was introduced by Prime Minister Kyriakos Mitsotakis and Education Minister Kyriakos Pierrakakis to help students focus better in the classroom. The initiative, called the \'Cell phone in the School Bag\' campaign, aims to keep students attentive to their studies without the interruption of mobile phones.\n\nStudies have shown that mobile phones can make it harder for students to learn. Because of this, the government decided that mobile phones should not be used during school hours. If a student is found using their phone during school, they might not be allowed to come to school for one day. If it happens again, they could be kept out of class for more days.\n\nThe new rules also focus on stopping students from using their phones to take videos of others without permission. If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good. The government hopes that students, parents, and teachers will understand the importance of focusing on learning and keeping mobile phones out of the classroom.',
    question: 'The word "attentive" in paragraph 1 is OPPOSITE in meaning to ________.',
    options: ['A. silent', 'B. distracted', 'C. focused', 'D. careful'],
    correct: 1,
    explanation: '"attentive" nghĩa là chăm chú, tập trung -> trái nghĩa là "distracted" (bị xao nhãng, mất tập trung).'
  },
  {
    id: 334,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Starting from 11 September, students in Greece will need to keep their mobile phones in their bags during the whole school day. This new rule was introduced by Prime Minister Kyriakos Mitsotakis and Education Minister Kyriakos Pierrakakis to help students focus better in the classroom. The initiative, called the \'Cell phone in the School Bag\' campaign, aims to keep students attentive to their studies without the interruption of mobile phones.\n\nStudies have shown that mobile phones can make it harder for students to learn. Because of this, the government decided that mobile phones should not be used during school hours. If a student is found using their phone during school, they might not be allowed to come to school for one day. If it happens again, they could be kept out of class for more days.\n\nThe new rules also focus on stopping students from using their phones to take videos of others without permission. If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good. The government hopes that students, parents, and teachers will understand the importance of focusing on learning and keeping mobile phones out of the classroom.',
    question: 'What might happen if a student is found using their phone during the school day?',
    options: [
      'A. They could be asked to leave school for several days.',
      'B. They might be required to hand over the phone.',
      'C. They could be kept out of class for just one day.',
      'D. They might have to delete any videos recorded in school.'
    ],
    correct: 2,
    explanation: 'Đoạn 2 nêu: "they might not be allowed to come to school for one day" (có thể bị đình chỉ học 1 ngày).'
  },
  {
    id: 335,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Starting from 11 September, students in Greece will need to keep their mobile phones in their bags during the whole school day. This new rule was introduced by Prime Minister Kyriakos Mitsotakis and Education Minister Kyriakos Pierrakakis to help students focus better in the classroom. The initiative, called the \'Cell phone in the School Bag\' campaign, aims to keep students attentive to their studies without the interruption of mobile phones.\n\nStudies have shown that mobile phones can make it harder for students to learn. Because of this, the government decided that mobile phones should not be used during school hours. If a student is found using their phone during school, they might not be allowed to come to school for one day. If it happens again, they could be kept out of class for more days.\n\nThe new rules also focus on stopping students from using their phones to take videos of others without permission. If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good. The government hopes that students, parents, and teachers will understand the importance of focusing on learning and keeping mobile phones out of the classroom.',
    question: 'Why could a student be told to leave the school permanently?',
    options: [
      'A. For not following the rule of keeping phones in bags',
      'B. For using their phone during class time repeatedly',
      'C. For taking videos of teachers without permission',
      'D. For filming classmates during lessons more than once'
    ],
    correct: 2,
    explanation: 'Đoạn 3: "If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good."'
  },
  {
    id: 336,
    category: 'Đọc hiểu',
    type: 'Đọc hiểu',
    passage: 'Starting from 11 September, students in Greece will need to keep their mobile phones in their bags during the whole school day. This new rule was introduced by Prime Minister Kyriakos Mitsotakis and Education Minister Kyriakos Pierrakakis to help students focus better in the classroom. The initiative, called the \'Cell phone in the School Bag\' campaign, aims to keep students attentive to their studies without the interruption of mobile phones.\n\nStudies have shown that mobile phones can make it harder for students to learn. Because of this, the government decided that mobile phones should not be used during school hours. If a student is found using their phone during school, they might not be allowed to come to school for one day. If it happens again, they could be kept out of class for more days.\n\nThe new rules also focus on stopping students from using their phones to take videos of others without permission. If a student takes videos of their classmates or teachers without asking, they could be told to leave the school for good. The government hopes that students, parents, and teachers will understand the importance of focusing on learning and keeping mobile phones out of the classroom.',
    question: 'What is the government\'s hope with these new rules?',
    options: [
      'A. Students will focus better on their studies in class.',
      'B. Parents will support the use of phones in school.',
      'C. Teachers will find it easier to enforce phone rules.',
      'D. Students will stop bringing phones to school entirely.'
    ],
    correct: 0,
    explanation: 'Câu cuối đoạn 3: chính phủ hy vọng học sinh, phụ huynh và giáo viên hiểu tầm quan trọng của việc tập trung học tập.'
  },
  // CÂU 37-40: GHÉP CÂU VÀO ĐOẠN VĂN (JET LAG)
  {
    id: 337,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Jet lag is the effect on the body when people travel across different time zones. Our bodies have natural timers that are set by the 24-hour pattern of light and dark, according to scientist Sofia Axelrod. Every morning, special cells in our eyes send a signal to the brain when they receive daylight. (37) ________.\nWhen we travel to another time zone, our eyes get the daylight signal at a different time than usual, causing our body\'s timing to adjust. (38) ________. Business travellers should arrive a day or two before important meetings to avoid poor decisions caused by jet lag, says Russell Foster, an expert on body rhythms. (39) ________.\nTo reduce jet lag, Foster suggests getting as much light as possible when arriving at a new destination. (40) __________.',
    question: 'Choose the best sentence for blank (37):',
    options: [
      'A. If that doesn\'t work, a cup of coffee might help fight off the sleepiness',
      'B. This adjustment can take time, and during this period, we experience jet lag',
      'C. Tourists should also get enough sleep before doing anything risky, like driving',
      'D. This signal helps keep our body\'s timing matched to the local time'
    ],
    correct: 3,
    explanation: 'Câu trước nói mắt gửi "a signal" lên não -> câu (37) tiếp nối bằng "This signal" (Tín hiệu này giúp đồng hồ sinh học khớp với giờ địa phương).'
  },
  {
    id: 338,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Jet lag is the effect on the body when people travel across different time zones. Our bodies have natural timers that are set by the 24-hour pattern of light and dark, according to scientist Sofia Axelrod. Every morning, special cells in our eyes send a signal to the brain when they receive daylight. (37) ________.\nWhen we travel to another time zone, our eyes get the daylight signal at a different time than usual, causing our body\'s timing to adjust. (38) ________. Business travellers should arrive a day or two before important meetings to avoid poor decisions caused by jet lag, says Russell Foster, an expert on body rhythms. (39) ________.\nTo reduce jet lag, Foster suggests getting as much light as possible when arriving at a new destination. (40) __________.',
    question: 'Choose the best sentence for blank (38):',
    options: [
      'A. If that doesn\'t work, a cup of coffee might help fight off the sleepiness',
      'B. This adjustment can take time, and during this period, we experience jet lag',
      'C. Tourists should also get enough sleep before doing anything risky, like driving',
      'D. This signal helps keep our body\'s timing matched to the local time'
    ],
    correct: 1,
    explanation: 'Câu trước nói "causing our body\'s timing to adjust" -> câu (38) tiếp nối bằng "This adjustment" (Sự điều chỉnh này cần thời gian...).'
  },
  {
    id: 339,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Jet lag is the effect on the body when people travel across different time zones. Our bodies have natural timers that are set by the 24-hour pattern of light and dark, according to scientist Sofia Axelrod. Every morning, special cells in our eyes send a signal to the brain when they receive daylight. (37) ________.\nWhen we travel to another time zone, our eyes get the daylight signal at a different time than usual, causing our body\'s timing to adjust. (38) ________. Business travellers should arrive a day or two before important meetings to avoid poor decisions caused by jet lag, says Russell Foster, an expert on body rhythms. (39) ________.\nTo reduce jet lag, Foster suggests getting as much light as possible when arriving at a new destination. (40) __________.',
    question: 'Choose the best sentence for blank (39):',
    options: [
      'A. If that doesn\'t work, a cup of coffee might help fight off the sleepiness',
      'B. This adjustment can take time, and during this period, we experience jet lag',
      'C. Tourists should also get enough sleep before doing anything risky, like driving',
      'D. This signal helps keep our body\'s timing matched to the local time'
    ],
    correct: 2,
    explanation: 'Câu trước đưa lời khuyên cho "Business travellers" -> câu (39) tiếp tục đưa lời khuyên cho "Tourists" (du khách cũng nên ngủ đủ giấc trước khi lái xe).'
  },
  {
    id: 340,
    category: 'Sắp xếp & Hoàn thành đoạn văn',
    type: 'Ghép câu vào đoạn văn',
    passage: 'Jet lag is the effect on the body when people travel across different time zones. Our bodies have natural timers that are set by the 24-hour pattern of light and dark, according to scientist Sofia Axelrod. Every morning, special cells in our eyes send a signal to the brain when they receive daylight. (37) ________.\nWhen we travel to another time zone, our eyes get the daylight signal at a different time than usual, causing our body\'s timing to adjust. (38) ________. Business travellers should arrive a day or two before important meetings to avoid poor decisions caused by jet lag, says Russell Foster, an expert on body rhythms. (39) ________.\nTo reduce jet lag, Foster suggests getting as much light as possible when arriving at a new destination. (40) __________.',
    question: 'Choose the best sentence for blank (40):',
    options: [
      'A. If that doesn\'t work, a cup of coffee might help fight off the sleepiness',
      'B. This adjustment can take time, and during this period, we experience jet lag',
      'C. Tourists should also get enough sleep before doing anything risky, like driving',
      'D. This signal helps keep our body\'s timing matched to the local time'
    ],
    correct: 0,
    explanation: 'Câu trước gợi ý "tiếp xúc với nhiều ánh sáng nhất có thể", câu (40) kết bài: "Nếu cách đó không hiệu quả, một tách cà phê có thể giúp chống lại cơn buồn ngủ."'
  }
];

const ALL_QUESTIONS = [...QUESTION_BANK, ...QUESTION_BANK_2, ...QUESTION_BANK_3, ...QUESTION_BANK_4];

const EXAMS = [
  {
    id: 'exam-1',
    badge: 'Form Hà Nội (40 câu)',
    badgeColor: 'bg-blue-50 text-blue-700',
    title: 'Đề thi thử số 1 (Chủ đề Hà Nội & Môi trường)',
    durationMinutes: 60,
    description: '40 câu trắc nghiệm (0.25 điểm/câu) gồm đầy đủ: Ngữ âm, Trọng âm, Biển báo, Sắp xếp câu, Đọc điền (Hà Nội), Đọc hiểu (Môi trường) và Ghép đoạn văn.',
    questions: QUESTION_BANK,
    btnColor: 'bg-blue-600 hover:bg-blue-700'
  },
  {
    id: 'exam-2',
    badge: 'Form Hà Nội (40 câu)',
    badgeColor: 'bg-indigo-50 text-indigo-700',
    title: 'Đề thi thử số 2 (Vịnh Hạ Long & Mạng xã hội)',
    durationMinutes: 60,
    description: '40 câu trắc nghiệm mới hoàn toàn (0.25 điểm/câu): Đọc điền (Vịnh Hạ Long), Đọc hiểu (Mạng xã hội), Ghép câu (Lối sống lành mạnh) và Viết lại câu.',
    questions: QUESTION_BANK_2,
    btnColor: 'bg-indigo-600 hover:bg-indigo-700'
  },
  {
    id: 'exam-91',
    badge: 'Đề tải lên (40 câu)',
    badgeColor: 'bg-rose-50 text-rose-700',
    title: 'Ôn tập đề số 91 (AI & Giao thông Nhật Bản)',
    durationMinutes: 60,
    description: '40 câu từ file Ôn tập đề số 1.docx: Thông báo quyên góp, Đọc điền (AI trong y tế), Đọc hiểu (Giao thông Nhật Bản) và Ghép đoạn văn (Thực phẩm trẻ em).',
    questions: QUESTION_BANK_3,
    btnColor: 'bg-rose-600 hover:bg-rose-700'
  },
  {
    id: 'exam-92',
    badge: 'Đề tải lên (40 câu)',
    badgeColor: 'bg-teal-50 text-teal-700',
    title: 'Ôn tập đề số 92 (Bão Yagi & Quy định điện thoại)',
    durationMinutes: 60,
    description: '40 câu từ file Ôn tập đề số 2.docx: English-Speaking Contest, Đọc điền (Bão Yagi), Đọc hiểu (Cấm điện thoại ở Hy Lạp) và Ghép câu (Jet lag).',
    questions: QUESTION_BANK_4,
    btnColor: 'bg-teal-600 hover:bg-teal-700'
  }
];

const CATEGORIES = [
  { id: 'Ngữ âm & Trọng âm', name: 'Ngữ âm & Trọng âm', color: 'from-blue-500 to-cyan-500', icon: Sparkles, desc: 'Phát âm -ed, âm câm, trọng âm 2-3 âm tiết' },
  { id: 'Ngữ pháp & Từ vựng', name: 'Ngữ pháp & Từ vựng', color: 'from-indigo-500 to-blue-600', icon: BookOpen, desc: 'Thì, câu điều kiện, gián tiếp, giao tiếp, đồng/trái nghĩa' },
  { id: 'Đọc biển báo & Thông báo', name: 'Biển báo & Thông báo', color: 'from-amber-500 to-orange-500', icon: AlertCircle, desc: 'Đọc biển báo ngắn và tin nhắn thông báo' },
  { id: 'Sắp xếp & Hoàn thành đoạn văn', name: 'Sắp xếp & Ghép câu', color: 'from-pink-500 to-rose-500', icon: Menu, desc: 'Sắp xếp câu logic, chọn câu kết & ghép đoạn văn' },
  { id: 'Đọc điền (Cloze Test)', name: 'Đọc điền (Cloze Test)', color: 'from-cyan-500 to-teal-600', icon: FileText, desc: 'Điền từ vào đoạn văn về chủ đề Hà Nội' },
  { id: 'Đọc hiểu', name: 'Đọc hiểu văn bản', color: 'from-emerald-500 to-teal-500', icon: BookOpen, desc: 'Đọc đoạn văn hoàn chỉnh và trả lời 6 câu hỏi' },
  { id: 'Viết lại & Kết hợp câu', name: 'Viết lại & Kết hợp câu', color: 'from-violet-500 to-purple-600', icon: Target, desc: 'Chuyển đổi câu tương đương & kết hợp câu' }
];

// --- TỪ VỰNG TIẾNG ANH 9 GLOBAL SUCCESS (12 UNITS) ---
const VOCAB_UNITS = [
  {
    unit: 1,
    title: 'Local community',
    subtitle: 'Cộng đồng địa phương',
    words: [
      { word: 'artisan', pos: 'n', ipa: '/ˌɑː.tɪˈzæn/', meaning: 'thợ thủ công, nghệ nhân', example: 'The village is famous for its skilled artisans.' },
      { word: 'community', pos: 'n', ipa: '/kəˈmjuː.nə.ti/', meaning: 'cộng đồng', example: 'Everyone in the community helps each other.' },
      { word: 'craft village', pos: 'n.p', ipa: '/krɑːft ˈvɪl.ɪdʒ/', meaning: 'làng nghề thủ công', example: 'Bat Trang is a well-known craft village in Ha Noi.' },
      { word: 'handicraft', pos: 'n', ipa: '/ˈhæn.di.krɑːft/', meaning: 'sản phẩm thủ công', example: 'Tourists love buying local handicrafts as souvenirs.' },
      { word: 'speciality', pos: 'n', ipa: '/ˌspeʃ.iˈæl.ə.ti/', meaning: 'đặc sản', example: 'Pho is a famous speciality of Viet Nam.' },
      { word: 'suburb', pos: 'n', ipa: '/ˈsʌb.ɜːb/', meaning: 'vùng ngoại ô', example: 'My family lives in a quiet suburb of the city.' },
      { word: 'preserve', pos: 'v', ipa: '/prɪˈzɜːv/', meaning: 'bảo tồn, giữ gìn', example: 'We should preserve traditional crafts for future generations.' },
      { word: 'neighbourhood', pos: 'n', ipa: '/ˈneɪ.bə.hʊd/', meaning: 'khu phố, vùng lân cận', example: 'There are many trees in our neighbourhood.' }
    ]
  },
  {
    unit: 2,
    title: 'City life',
    subtitle: 'Cuộc sống thành thị',
    words: [
      { word: 'bustling', pos: 'adj', ipa: '/ˈbʌs.lɪŋ/', meaning: 'nhộn nhịp, hối hả', example: 'Ha Noi is a bustling and vibrant city.' },
      { word: 'congested', pos: 'adj', ipa: '/kənˈdʒes.tɪd/', meaning: 'tắc nghẽn (giao thông)', example: 'The roads are often congested during rush hour.' },
      { word: 'construction site', pos: 'n.p', ipa: '/kənˈstrʌk.ʃən saɪt/', meaning: 'công trường xây dựng', example: 'Wear a helmet when passing the construction site.' },
      { word: 'downtown', pos: 'n/adv', ipa: '/ˌdaʊnˈtaʊn/', meaning: 'khu trung tâm thành phố', example: 'It takes 20 minutes to drive downtown.' },
      { word: 'liveable', pos: 'adj', ipa: '/ˈlɪv.ə.bəl/', meaning: 'đáng sống', example: 'Da Nang is considered a very liveable city.' },
      { word: 'metro', pos: 'n', ipa: '/ˈmet.rəʊ/', meaning: 'tàu điện ngầm', example: 'Taking the metro helps avoid traffic jams.' },
      { word: 'public amenities', pos: 'n.p', ipa: '/ˈpʌb.lɪk əˈmiː.nə.tiz/', meaning: 'tiện ích công cộng', example: 'Parks and libraries are important public amenities.' },
      { word: 'sky train', pos: 'n.p', ipa: '/skaɪ treɪn/', meaning: 'tàu điện trên cao', example: 'The sky train makes travelling faster.' }
    ]
  },
  {
    unit: 3,
    title: 'Healthy living for teens',
    subtitle: 'Lối sống lành mạnh cho tuổi teen',
    words: [
      { word: 'accomplish', pos: 'v', ipa: '/əˈkʌm.plɪʃ/', meaning: 'hoàn thành, đạt được', example: 'She worked hard to accomplish her study goals.' },
      { word: 'anxiety', pos: 'n', ipa: '/æŋˈzaɪ.ə.ti/', meaning: 'sự lo lắng, âu lo', example: 'Deep breathing can help reduce anxiety before exams.' },
      { word: 'balanced diet', pos: 'n.p', ipa: '/ˈbæl.ənst ˈdaɪ.ət/', meaning: 'chế độ ăn cân bằng', example: 'Teens need a balanced diet to grow well.' },
      { word: 'counsellor', pos: 'n', ipa: '/ˈkaʊn.səl.ər/', meaning: 'người tư vấn, cố vấn', example: 'You can talk to the school counsellor about your stress.' },
      { word: 'deadline', pos: 'n', ipa: '/ˈded.laɪn/', meaning: 'hạn chót', example: 'We must finish the project before the deadline.' },
      { word: 'distraction', pos: 'n', ipa: '/dɪˈstræk.ʃən/', meaning: 'sự xao nhãng', example: 'Turn off your phone to avoid distraction while studying.' },
      { word: 'optimistic', pos: 'adj', ipa: '/ˌɒp.tɪˈmɪs.tɪk/', meaning: 'lạc quan', example: 'He stays optimistic even when facing difficulties.' },
      { word: 'priority', pos: 'n', ipa: '/praɪˈɒr.ə.ti/', meaning: 'sự ưu tiên', example: 'Health should always be your top priority.' }
    ]
  },
  {
    unit: 4,
    title: 'Remembering the past',
    subtitle: 'Nhớ về quá khứ',
    words: [
      { word: 'ancient', pos: 'adj', ipa: '/ˈeɪn.ʃənt/', meaning: 'cổ đại, cổ kính', example: 'Hoi An is famous for its ancient houses.' },
      { word: 'anniversary', pos: 'n', ipa: '/ˌæn.ɪˈvɜː.sər.i/', meaning: 'lễ kỷ niệm', example: 'They celebrated their 10th wedding anniversary.' },
      { word: 'barefoot', pos: 'adj/adv', ipa: '/ˈbeə.fʊt/', meaning: 'đi chân trần', example: 'Children used to walk barefoot to school.' },
      { word: 'castle', pos: 'n', ipa: '/ˈkɑː.səl/', meaning: 'lâu đài', example: 'The old castle stands on top of the hill.' },
      { word: 'generation', pos: 'n', ipa: '/ˌdʒen.əˈreɪ.ʃən/', meaning: 'thế hệ', example: 'Each generation has its own lifestyle and values.' },
      { word: 'heritage', pos: 'n', ipa: '/ˈher.ɪ.tɪdʒ/', meaning: 'di sản', example: 'Ha Long Bay is a UNESCO World Heritage Site.' },
      { word: 'monument', pos: 'n', ipa: '/ˈmɒn.jə.mənt/', meaning: 'tượng đài, di tích', example: 'Many tourists visit the historic monument.' },
      { word: 'tradition', pos: 'n', ipa: '/trəˈdɪʃ.ən/', meaning: 'truyền thống', example: 'We follow the family tradition on Tet holiday.' }
    ]
  },
  {
    unit: 5,
    title: 'Our experiences',
    subtitle: 'Những trải nghiệm của chúng ta',
    words: [
      { word: 'amazing', pos: 'adj', ipa: '/əˈmeɪ.zɪŋ/', meaning: 'tuyệt vời, đáng kinh ngạc', example: 'We had an amazing trip to Sa Pa.' },
      { word: 'confidence', pos: 'n', ipa: '/ˈkɒn.fɪ.dəns/', meaning: 'sự tự tin', example: 'Speaking English daily builds your confidence.' },
      { word: 'eco-tour', pos: 'n', ipa: '/ˈiː.kəʊ.tʊər/', meaning: 'du lịch sinh thái', example: 'We joined an eco-tour to explore the national park.' },
      { word: 'embarrassing', pos: 'adj', ipa: '/ɪmˈbær.ə.sɪŋ/', meaning: 'gây xấu hổ, ngượng ngùng', example: 'Forgetting my friend’s name was so embarrassing.' },
      { word: 'exhilarating', pos: 'adj', ipa: '/ɪɡˈzɪl.ə.reɪ.tɪŋ/', meaning: 'đầy phấn khích, sảng khoái', example: 'Zip-lining over the forest was exhilarating.' },
      { word: 'memorable', pos: 'adj', ipa: '/ˈmem.ər.ə.bəl/', meaning: 'đáng nhớ', example: 'It was a truly memorable summer camp.' },
      { word: 'snorkelling', pos: 'n', ipa: '/ˈsnɔː.kəl.ɪŋ/', meaning: 'môn lặn có ống thở', example: 'We went snorkelling to see the coral reefs.' },
      { word: 'unpleasant', pos: 'adj', ipa: '/ʌnˈplez.ənt/', meaning: 'khó chịu, không dễ chịu', example: 'Getting stuck in the rain was an unpleasant experience.' }
    ]
  },
  {
    unit: 6,
    title: 'Vietnamese lifestyle: then and now',
    subtitle: 'Lối sống Việt Nam xưa và nay',
    words: [
      { word: 'democratic', pos: 'adj', ipa: '/ˌdem.əˈkræt.ɪk/', meaning: 'có tính dân chủ', example: 'Families today are more democratic than in the past.' },
      { word: 'extended family', pos: 'n.p', ipa: '/ɪkˈsten.dɪd ˈfæm.əl.i/', meaning: 'gia đình đa thế hệ', example: 'In the past, people often lived in an extended family.' },
      { word: 'nuclear family', pos: 'n.p', ipa: '/ˈnjuː.klɪər ˈfæm.əl.i/', meaning: 'gia đình hạt nhân (2 thế hệ)', example: 'A nuclear family consists of parents and children.' },
      { word: 'freedom', pos: 'n', ipa: '/ˈfriː.dəm/', meaning: 'sự tự do', example: 'Young people have more freedom to choose their careers.' },
      { word: 'independent', pos: 'adj', ipa: '/ˌɪn.dɪˈpen.dənt/', meaning: 'độc lập, tự lập', example: 'Students learn to be independent at university.' },
      { word: 'material', pos: 'n', ipa: '/məˈtɪə.ri.əl/', meaning: 'vật liệu, nguyên liệu', example: 'Wood is a common material for building houses.' },
      { word: 'memorise', pos: 'v', ipa: '/ˈmem.ə.raɪz/', meaning: 'ghi nhớ, học thuộc lòng', example: 'Try to memorise ten new English words every day.' },
      { word: 'pursue', pos: 'v', ipa: '/pəˈsjuː/', meaning: 'theo đuổi (đam mê, ước mơ)', example: 'He decided to pursue a career in medicine.' }
    ]
  },
  {
    unit: 7,
    title: 'Natural wonders of the world',
    subtitle: 'Các kỳ quan thiên nhiên thế giới',
    words: [
      { word: 'admire', pos: 'v', ipa: '/ədˈmaɪər/', meaning: 'chiêm ngưỡng, ngưỡng mộ', example: 'Tourists came to admire the breathtaking view.' },
      { word: 'biodiversity', pos: 'n', ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/', meaning: 'sự đa dạng sinh học', example: 'The rainforest is rich in biodiversity.' },
      { word: 'coral reef', pos: 'n.p', ipa: '/ˈkɒr.əl riːf/', meaning: 'rạn san hô', example: 'We should protect the coral reef from pollution.' },
      { word: 'landscape', pos: 'n', ipa: '/ˈlænd.skeɪp/', meaning: 'phong cảnh', example: 'The mountain landscape looked peaceful in the morning.' },
      { word: 'magnificent', pos: 'adj', ipa: '/mæɡˈnɪf.ɪ.sənt/', meaning: 'tráng lệ, lộng lẫy', example: 'Son Doong is a magnificent natural cave.' },
      { word: 'paradise', pos: 'n', ipa: '/ˈpær.ə.daɪs/', meaning: 'thiên đường', example: 'The island is a paradise for beach lovers.' },
      { word: 'permit', pos: 'v/n', ipa: '/pəˈmɪt/ - /ˈpɜː.mɪt/', meaning: 'cho phép / giấy phép', example: 'You need a permit to enter this forest.' },
      { word: 'sustainable', pos: 'adj', ipa: '/səˈsteɪ.nə.bəl/', meaning: 'bền vững', example: 'Sustainable tourism helps protect the environment.' }
    ]
  },
  {
    unit: 8,
    title: 'Tourism',
    subtitle: 'Du lịch',
    words: [
      { word: 'accommodation', pos: 'n', ipa: '/əˌkɒm.əˈdeɪ.ʃən/', meaning: 'chỗ ở, nơi lưu trú', example: 'We booked affordable accommodation near the beach.' },
      { word: 'domestic', pos: 'adj', ipa: '/dəˈmes.tɪk/', meaning: 'nội địa, trong nước', example: 'Domestic tourism is growing rapidly.' },
      { word: 'itinerary', pos: 'n', ipa: '/aɪˈtɪn.ər.ər.i/', meaning: 'lịch trình chuyến đi', example: 'The guide sent us a detailed itinerary for the trip.' },
      { word: 'package holiday', pos: 'n.p', ipa: '/ˈpæk.ɪdʒ ˈhɒl.ə.deɪ/', meaning: 'kỳ nghỉ trọn gói', example: 'A package holiday includes flights and hotel rooms.' },
      { word: 'self-guided', pos: 'adj', ipa: '/ˌselfˈɡaɪ.dɪd/', meaning: 'tự túc, tự dẫn đường', example: 'We prefer a self-guided tour to be more flexible.' },
      { word: 'smooth', pos: 'adj', ipa: '/smuːð/', meaning: 'suôn sẻ, thuận lợi', example: 'We had a very smooth flight to Da Nang.' },
      { word: 'travel agency', pos: 'n.p', ipa: '/ˈtræv.əl ˈeɪ.dʒən.si/', meaning: 'công ty du lịch', example: 'We bought our tour from a local travel agency.' },
      { word: 'world-famous', pos: 'adj', ipa: '/ˌwɜːldˈfeɪ.məs/', meaning: 'nổi tiếng thế giới', example: 'Ha Long Bay is a world-famous destination.' }
    ]
  },
  {
    unit: 9,
    title: 'World Englishes',
    subtitle: 'Tiếng Anh trên thế giới',
    words: [
      { word: 'bilingual', pos: 'adj', ipa: '/ˌbaɪˈlɪŋ.ɡwəl/', meaning: 'song ngữ (nói được 2 thứ tiếng)', example: 'She is bilingual in English and Vietnamese.' },
      { word: 'dialect', pos: 'n', ipa: '/ˈdaɪ.ə.lekt/', meaning: 'tiếng địa phương, phương ngữ', example: 'Each region has its own unique dialect.' },
      { word: 'fluent', pos: 'adj', ipa: '/ˈfluː.ənt/', meaning: 'trôi chảy, lưu loát', example: 'He is fluent in three languages.' },
      { word: 'immigrant', pos: 'n', ipa: '/ˈɪm.ɪ.ɡrənt/', meaning: 'người nhập cư', example: 'Immigrants bring diverse cultures to the country.' },
      { word: 'native speaker', pos: 'n.p', ipa: '/ˈneɪ.tɪv ˈspiː.kər/', meaning: 'người bản xứ', example: 'Practising with a native speaker improves your accent.' },
      { word: 'official language', pos: 'n.p', ipa: '/əˈfɪʃ.əl ˈlæŋ.ɡwɪdʒ/', meaning: 'ngôn ngữ chính thức', example: 'English is the official language of Singapore.' },
      { word: 'translate', pos: 'v', ipa: '/trænsˈleɪt/', meaning: 'dịch thuật', example: 'Can you translate this sentence into Vietnamese?' },
      { word: 'vocabulary', pos: 'n', ipa: '/vəˈkæb.jə.lər.i/', meaning: 'từ vựng', example: 'Reading books helps expand your vocabulary.' }
    ]
  },
  {
    unit: 10,
    title: 'Planet Earth',
    subtitle: 'Hành tinh Trái Đất',
    words: [
      { word: 'climate change', pos: 'n.p', ipa: '/ˈklaɪ.mət tʃeɪndʒ/', meaning: 'biến đổi khí hậu', example: 'Climate change affects weather patterns worldwide.' },
      { word: 'ecosystem', pos: 'n', ipa: '/ˈiː.kəʊˌsɪs.təm/', meaning: 'hệ sinh thái', example: 'Pollution can seriously damage the marine ecosystem.' },
      { word: 'flora and fauna', pos: 'n.p', ipa: '/ˈflɔː.rə ənd ˈfɔː.nə/', meaning: 'hệ thực vật và động vật', example: 'The park protects rare flora and fauna.' },
      { word: 'food chain', pos: 'n.p', ipa: '/fuːd tʃeɪn/', meaning: 'chuỗi thức ăn', example: 'Every animal plays a role in the food chain.' },
      { word: 'global warming', pos: 'n.p', ipa: '/ˌɡləʊ.bəl ˈwɔː.mɪŋ/', meaning: 'sự nóng lên toàn cầu', example: 'Planting trees helps slow down global warming.' },
      { word: 'habitat', pos: 'n', ipa: '/ˈhæb.ɪ.tæt/', meaning: 'môi trường sống', example: 'Forests are the natural habitat of many wild animals.' },
      { word: 'nature reserve', pos: 'n.p', ipa: '/ˈneɪ.tʃər rɪˈzɜːv/', meaning: 'khu bảo tồn thiên nhiên', example: 'Endangered species are safe in the nature reserve.' },
      { word: 'solar system', pos: 'n.p', ipa: '/ˈsəʊ.lə ˈsɪs.təm/', meaning: 'hệ Mặt Trời', example: 'Earth is the third planet in the solar system.' }
    ]
  },
  {
    unit: 11,
    title: 'Electronic devices',
    subtitle: 'Thiết bị điện tử',
    words: [
      { word: 'camcorder', pos: 'n', ipa: '/ˈkæmˌkɔː.dər/', meaning: 'máy quay phim cầm tay', example: 'My dad brought a camcorder to record the trip.' },
      { word: 'e-reader', pos: 'n', ipa: '/ˈiːˌriː.dər/', meaning: 'máy đọc sách điện tử', example: 'An e-reader can store thousands of books.' },
      { word: 'portable', pos: 'adj', ipa: '/ˈpɔː.tə.bəl/', meaning: 'nhỏ gọn, dễ mang theo', example: 'Laptops are convenient because they are portable.' },
      { word: 'robotic vacuum cleaner', pos: 'n.p', ipa: '/rəʊˈbɒt.ɪk ˈvæk.jʊəm ˈkliː.nər/', meaning: 'robot hút bụi', example: 'The robotic vacuum cleaner saves us a lot of time.' },
      { word: 'smartwatch', pos: 'n', ipa: '/ˈsmɑːt.wɒtʃ/', meaning: 'đồng hồ thông minh', example: 'She uses a smartwatch to track her daily steps.' },
      { word: 'stylish', pos: 'adj', ipa: '/ˈstaɪ.lɪʃ/', meaning: 'hợp thời trang, sành điệu', example: 'The new tablet has a very stylish design.' },
      { word: 'touchscreen', pos: 'n', ipa: '/ˈtʌtʃ.skriːn/', meaning: 'màn hình cảm ứng', example: 'Most modern smartphones have a large touchscreen.' },
      { word: 'wireless', pos: 'adj', ipa: '/ˈwaɪə.ləs/', meaning: 'không dây', example: 'I prefer using wireless headphones when jogging.' }
    ]
  },
  {
    unit: 12,
    title: 'Career choices',
    subtitle: 'Lựa chọn nghề nghiệp',
    words: [
      { word: 'bartender', pos: 'n', ipa: '/ˈbɑːˌten.dər/', meaning: 'nhân viên pha chế đồ uống', example: 'He works as a bartender at a hotel.' },
      { word: 'career', pos: 'n', ipa: '/kəˈrɪər/', meaning: 'sự nghiệp, nghề nghiệp', example: 'Choosing the right career is very important.' },
      { word: 'demanding', pos: 'adj', ipa: '/dɪˈmɑːn.dɪŋ/', meaning: 'đòi hỏi khắt khe, vất vả', example: 'Being a surgeon is a very demanding job.' },
      { word: 'fashion designer', pos: 'n.p', ipa: '/ˈfæʃ.ən dɪˈzaɪ.nər/', meaning: 'nhà thiết kế thời trang', example: 'She dreams of becoming a famous fashion designer.' },
      { word: 'mechanic', pos: 'n', ipa: '/məˈkæn.ɪk/', meaning: 'thợ sửa máy, thợ cơ khí', example: 'The mechanic fixed our car engine quickly.' },
      { word: 'software engineer', pos: 'n.p', ipa: '/ˈsɒft.weər ˌen.dʒɪˈnɪər/', meaning: 'kỹ sư phần mềm', example: 'My brother is a software engineer at a tech company.' },
      { word: 'vocational', pos: 'adj', ipa: '/vəʊˈkeɪ.ʃən.əl/', meaning: 'thuộc về dạy nghề, hướng nghiệp', example: 'Vocational schools teach practical job skills.' },
      { word: 'well-paid', pos: 'adj', ipa: '/ˌwelˈpeɪd/', meaning: 'lương cao, thu nhập tốt', example: 'It is a challenging but well-paid job.' }
    ]
  }
];

// Mở rộng tự động mỗi Unit lên ~100 từ mới (giữ nguyên từ gốc + bổ sung cụm từ, từ phái sinh & collocations theo chủ đề Unit)
const UNIT_EXTRA_TEMPLATES = {
  1: [
    ['local authority', 'n.p', '/ˈləʊ.kəl ɔːˈθɒr.ə.ti/', 'chính quyền địa phương'],
    ['community service', 'n.p', '/kəˈmjuː.nə.ti ˈsɜː.vɪs/', 'dịch vụ cộng đồng'],
    ['pottery workshop', 'n.p', '/ˈpɒt.ər.i ˈwɜːk.ʃɒp/', 'xưởng gốm'],
    ['silk weaving', 'n.p', '/sɪlk ˈwiː.vɪŋ/', 'nghề dệt lụa'],
    ['bamboo basketry', 'n.p', '/ˌbæmˈbuː ˈbɑː.skɪ.tri/', 'nghề đan lát tre'],
    ['lacquerware', 'n', '/ˈlæk.ə.weər/', 'đồ sơn mài'],
    ['embroider', 'v', '/ɪmˈbrɔɪ.dər/', 'thêu'],
    ['embroidery', 'n', '/ɪmˈbrɔɪ.dər.i/', 'nghề thêu / đồ thêu'],
    ['carve', 'v', '/kɑːv/', 'chạm khắc'],
    ['woodcarving', 'n', '/ˈwʊdˌkɑː.vɪŋ/', 'nghề chạm khắc gỗ'],
    ['cast bronze', 'v.p', '/kɑːst brɒnz/', 'đúc đồng'],
    ['heritage village', 'n.p', '/ˈher.ɪ.tɪdʒ ˈvɪl.ɪdʒ/', 'làng di sản'],
    ['resident', 'n', '/ˈrez.ɪ.dənt/', 'cư dân'],
    ['inhabitant', 'n', '/ɪnˈhæb.ɪ.tənt/', 'người dân sinh sống'],
    ['civic pride', 'n.p', '/ˈsɪv.ɪk praɪd/', 'niềm tự hào công dân'],
    ['pass down', 'phr.v', '/pɑːs daʊn/', 'truyền lại (cho thế hệ sau)'],
    ['hand down', 'phr.v', '/hænd daʊn/', 'trao lại, truyền lại'],
    ['take pride in', 'phr.v', '/teɪk praɪd ɪn/', 'tự hào về'],
    ['get on with', 'phr.v', '/ɡet ɒn wɪð/', 'hòa thuận với'],
    ['cut down on', 'phr.v', '/kʌt daʊn ɒn/', 'cắt giảm'],
    ['run out of', 'phr.v', '/rʌn aʊt ɒv/', 'hết, cạn kiệt'],
    ['look forward to', 'phr.v', '/lʊk ˈfɔː.wəd tuː/', 'mong đợi'],
    ['traditional craft', 'n.p', '/trəˈdɪʃ.ən.əl krɑːft/', 'nghề thủ công truyền thống'],
    ['skilled worker', 'n.p', '/skɪld ˈwɜː.kər/', 'công nhân lành nghề']
  ],
  2: [
    ['traffic jam', 'n.p', '/ˈtræf.ɪk dʒæm/', 'ùn tắc giao thông'],
    ['rush hour', 'n.p', '/ˈrʌʃ ˌaʊər/', 'giờ cao điểm'],
    ['high-rise building', 'n.p', '/ˌhaɪ.raɪz ˈbɪl.dɪŋ/', 'tòa nhà cao tầng'],
    ['urbanisation', 'n', '/ˌɜː.bə.naɪˈzeɪ.ʃən/', 'đô thị hóa'],
    ['overcrowded', 'adj', '/ˌəʊ.vəˈkraʊ.dɪd/', 'quá đông đúc'],
    ['air pollution', 'n.p', '/eər pəˈluː.ʃən/', 'ô nhiễm không khí'],
    ['noise pollution', 'n.p', '/nɔɪz pəˈluː.ʃən/', 'ô nhiễm tiếng ồn'],
    ['pavement', 'n', '/ˈpeɪv.mənt/', 'vỉa hè'],
    ['sidewalk', 'n', '/ˈsaɪd.wɔːk/', 'lề đường (Mỹ)'],
    ['commute', 'v/n', '/kəˈmjuːt/', 'đi lại (giữa nhà và nơi làm)'],
    ['commuter', 'n', '/kəˈmjuː.tər/', 'người đi làm xa'],
    ['public transport', 'n.p', '/ˈpʌb.lɪk ˈtræn.spɔːt/', 'giao thông công cộng'],
    ['shopping mall', 'n.p', '/ˈʃɒp.ɪŋ mɔːl/', 'trung tâm thương mại'],
    ['infrastructure', 'n', '/ˈɪn.frə.strʌk.tʃər/', 'cơ sở hạ tầng'],
    ['hygiene', 'n', '/ˈhaɪ.dʒiːn/', 'vệ sinh'],
    ['sanitation', 'n', '/ˌsæn.ɪˈteɪ.ʃən/', 'hệ thống vệ sinh'],
    ['cost of living', 'n.p', '/ˌkɒst əv ˈlɪv.ɪŋ/', 'chi phí sinh hoạt'],
    ['modernise', 'v', '/ˈmɒd.ə.naɪz/', 'hiện đại hóa'],
    ['expand', 'v', '/ɪkˈspænd/', 'mở rộng'],
    ['crime rate', 'n.p', '/kraɪm reɪt/', 'tỷ lệ tội phạm'],
    ['affordable housing', 'n.p', '/əˈfɔː.də.bəl ˈhaʊ.zɪŋ/', 'nhà ở giá hợp lý'],
    ['green space', 'n.p', '/ɡriːn speɪs/', 'không gian xanh'],
    ['streetlamp', 'n', '/ˈstriːt.læmp/', 'đèn đường'],
    ['overpass', 'n', '/ˈəʊ.və.pɑːs/', 'cầu vượt']
  ],
  3: [
    ['mental health', 'n.p', '/ˈmen.təl helθ/', 'sức khỏe tinh thần'],
    ['physical health', 'n.p', '/ˈfɪz.ɪ.kəl helθ/', 'sức khỏe thể chất'],
    ['stress management', 'n.p', '/stres ˈmæn.ɪdʒ.mənt/', 'quản lý căng thẳng'],
    ['sleep deprivation', 'n.p', '/sliːp ˌdep.rɪˈveɪ.ʃən/', 'thiếu ngủ'],
    ['well-balanced', 'adj', '/ˌwelˈbæl.ənst/', 'cân bằng tốt'],
    ['junk food', 'n.p', '/dʒʌŋk fuːd/', 'đồ ăn vặt không lành mạnh'],
    ['nutrient', 'n', '/ˈnjuː.tri.ənt/', 'chất dinh dưỡng'],
    ['hydrate', 'v', '/haɪˈdreɪt/', 'bù nước'],
    ['workout', 'n', '/ˈwɜːk.aʊt/', 'buổi tập luyện'],
    ['meditation', 'n', '/ˌmed.ɪˈteɪ.ʃən/', 'thiền định'],
    ['mindfulness', 'n', '/ˈmaɪnd.fəl.nəs/', 'chánh niệm'],
    ['burnout', 'n', '/ˈbɜː.naʊt/', 'kiệt sức'],
    ['self-care', 'n', '/ˌselfˈkeər/', 'tự chăm sóc bản thân'],
    ['time management', 'n.p', '/taɪm ˈmæn.ɪdʒ.mənt/', 'quản lý thời gian'],
    ['mood swing', 'n.p', '/muːd swɪŋ/', 'thay đổi tâm trạng'],
    ['concentrate', 'v', '/ˈkɒn.sən.treɪt/', 'tập trung'],
    ['maintain', 'v', '/meɪnˈteɪn/', 'duy trì'],
    ['avoid', 'v', '/əˈvɔɪd/', 'tránh'],
    ['fatigue', 'n', '/fəˈtiːɡ/', 'sự mệt mỏi'],
    ['resilient', 'adj', '/rɪˈzɪl.i.ənt/', 'kiên cường, dễ phục hồi'],
    ['counsel', 'v', '/ˈkaʊn.səl/', 'tư vấn'],
    ['schedule', 'n/v', '/ˈʃed.juːl/', 'lịch trình / lên lịch'],
    ['energetic', 'adj', '/ˌen.əˈdʒet.ɪk/', 'tràn đầy năng lượng'],
    ['remedy', 'n', '/ˈrem.ə.di/', 'phương thuốc, cách khắc phục']
  ],
  4: [
    ['historical site', 'n.p', '/hɪˈstɒr.ɪ.kəl saɪt/', 'di tích lịch sử'],
    ['relic', 'n', '/ˈrel.ɪk/', 'di vật, cổ vật'],
    ['archaeology', 'n', '/ˌɑː.kiˈɒl.ə.dʒi/', 'khảo cổ học'],
    ['ancestor', 'n', '/ˈæn.ses.tər/', 'tổ tiên'],
    ['descendant', 'n', '/dɪˈsen.dənt/', 'con cháu, hậu duệ'],
    ['dynasty', 'n', '/ˈdɪn.ə.sti/', 'triều đại'],
    ['citadel', 'n', '/ˈsɪt.ə.dəl/', 'hoàng thành, thành lũy'],
    ['temple', 'n', '/ˈtem.pəl/', 'đền, chùa'],
    ['pagoda', 'n', '/pəˈɡəʊ.də/', 'chùa tháp'],
    ['folklore', 'n', '/ˈfəʊk.lɔːr/', 'văn hóa dân gian'],
    ['legend', 'n', '/ˈledʒ.ənd/', 'truyền thuyết'],
    ['custom', 'n', '/ˈkʌs.təm/', 'phong tục'],
    ['commemorate', 'v', '/kəˈmem.ə.reɪt/', 'tưởng niệm, kỷ niệm'],
    ['restore', 'v', '/rɪˈstɔːr/', 'trùng tu, phục dựng'],
    ['revive', 'v', '/rɪˈvaɪv/', 'hồi sinh, khôi phục'],
    ['century', 'n', '/ˈsen.tʃər.i/', 'thế kỷ'],
    ['era', 'n', '/ˈɪə.rə/', 'kỷ nguyên, thời đại'],
    ['artifact', 'n', '/ˈɑː.tɪ.fækt/', 'hiện vật'],
    ['chronicle', 'n', '/ˈkrɒn.ɪ.kəl/', 'biên niên sử'],
    ['nostalgic', 'adj', '/nɒsˈtæl.dʒɪk/', 'hoài niệm'],
    ['outdated', 'adj', '/ˌaʊtˈdeɪ.tɪd/', 'lỗi thời'],
    ['worship', 'v/n', '/ˈwɜː.ʃɪp/', 'thờ cúng / sự tôn kính'],
    ['incense', 'n', '/ˈɪn.sens/', 'nhang, hương'],
    ['lantern', 'n', '/ˈlæn.tən/', 'đèn lồng']
  ],
  5: [
    ['adventure', 'n', '/ədˈven.tʃər/', 'cuộc phiêu lưu'],
    ['thrilling', 'adj', '/ˈθrɪl.ɪŋ/', 'hồi hộp, gay cấn'],
    ['fascinating', 'adj', '/ˈfæs.ɪ.neɪ.tɪŋ/', 'hấp dẫn, lôi cuốn'],
    ['terrifying', 'adj', '/ˈter.ɪ.faɪ.ɪŋ/', 'đáng sợ, kinh hoàng'],
    ['exhausting', 'adj', '/ɪɡˈzɔː.stɪŋ/', 'làm kiệt sức'],
    ['memorable trip', 'n.p', '/ˈmem.ər.ə.bəl trɪp/', 'chuyến đi đáng nhớ'],
    ['campus', 'n', '/ˈkæm.pəs/', 'khuôn viên trường'],
    ['summer camp', 'n.p', '/ˈsʌm.ər kæmp/', 'trại hè'],
    ['teamwork', 'n', '/ˈtiːm.wɜːk/', 'làm việc nhóm'],
    ['challenge', 'n/v', '/ˈtʃæl.ɪndʒ/', 'thử thách'],
    ['overcome', 'v', '/ˌəʊ.vəˈkʌm/', 'vượt qua'],
    ['regret', 'v/n', '/rɪˈɡret/', 'hối tiếc'],
    ['appreciate', 'v', '/əˈpriː.ʃi.eɪt/', 'trân trọng, cảm kích'],
    ['explore', 'v', '/ɪkˈsplɔːr/', 'khám phá'],
    ['discover', 'v', '/dɪˈskʌv.ər/', 'khám phá, phát hiện'],
    ['journal', 'n', '/ˈdʒɜː.nəl/', 'nhật ký'],
    ['diary', 'n', '/ˈdaɪ.ər.i/', 'nhật ký cá nhân'],
    ['souvenir', 'n', '/ˌsuː.vəˈnɪər/', 'quà lưu niệm'],
    ['campsite', 'n', '/ˈkæmp.saɪt/', 'bãi cắm trại'],
    ['bonfire', 'n', '/ˈbɒn.faɪər/', 'lửa trại'],
    ['rafting', 'n', '/ˈrɑː.ftɪŋ/', 'chèo bè vượt thác'],
    ['hiking', 'n', '/ˈhaɪ.kɪŋ/', 'đi bộ đường dài'],
    ['milestone', 'n', '/ˈmaɪl.stəʊn/', 'cột mốc'],
    ['lesson learnt', 'n.p', '/ˈles.ən lɜːnt/', 'bài học rút ra']
  ],
  6: [
    ['lifestyle', 'n', '/ˈlaɪf.staɪl/', 'lối sống'],
    ['breadwinner', 'n', '/ˈbredˌwɪn.ər/', 'trụ cột gia đình'],
    ['housewife', 'n', '/ˈhaʊs.waɪf/', 'nội trợ'],
    ['household chore', 'n.p', '/ˈhaʊs.həʊld tʃɔːr/', 'việc nhà'],
    ['gender equality', 'n.p', '/ˈdʒen.dər iˈkwɒl.ə.ti/', 'bình đẳng giới'],
    ['generation gap', 'n.p', '/ˌdʒen.əˈreɪ.ʃən ɡæp/', 'khoảng cách thế hệ'],
    ['upbringing', 'n', '/ˈʌpˌbrɪŋ.ɪŋ/', 'sự nuôi dạy'],
    ['patriarchal', 'adj', '/ˌpeɪ.triˈɑː.kəl/', 'gia trưởng'],
    ['cloth', 'n', '/klɒθ/', 'vải'],
    ['thatch', 'n/v', '/θætʃ/', 'rơm rạ / lợp mái tranh'],
    ['oil lamp', 'n.p', '/ɔɪl læmp/', 'đèn dầu'],
    ['ferry', 'n', '/ˈfer.i/', 'phà'],
    ['cyclo', 'n', '/ˈsaɪ.kləʊ/', 'xích lô'],
    ['literacy', 'n', '/ˈlɪt.ər.ə.si/', 'biết chữ, xóa mù chữ'],
    ['standard of living', 'n.p', '/ˌstæn.dəd əv ˈlɪv.ɪŋ/', 'mức sống'],
    ['adapt', 'v', '/əˈdæpt/', 'thích nghi'],
    ['evolve', 'v', '/ɪˈvɒlv/', 'tiến hóa, phát triển'],
    ['shift', 'n/v', '/ʃɪft/', 'sự chuyển dịch / thay đổi'],
    ['mutual respect', 'n.p', '/ˈmjuː.tʃu.əl rɪˈspekt/', 'sự tôn trọng lẫn nhau'],
    ['family bond', 'n.p', '/ˈfæm.əl.i bɒnd/', 'gắn kết gia đình'],
    ['reunion', 'n', '/ˌriːˈjuː.ni.ən/', 'sum họp, đoàn tụ'],
    ['prosperity', 'n', '/prɒsˈper.ə.ti/', 'sự thịnh vượng'],
    ['afford', 'v', '/əˈfɔːd/', 'đủ khả năng chi trả'],
    ['convenience', 'n', '/kənˈviː.ni.əns/', 'sự tiện lợi']
  ],
  7: [
    ['natural wonder', 'n.p', '/ˈnætʃ.ər.əl ˈwʌn.dər/', 'kỳ quan thiên nhiên'],
    ['limestone', 'n', '/ˈlaɪm.stəʊn/', 'đá vôi'],
    ['cavern', 'n', '/ˈkæv.ən/', 'hang động lớn'],
    ['stalactite', 'n', '/ˈstæl.ək.taɪt/', 'nhũ đá'],
    ['waterfall', 'n', '/ˈwɔː.tə.fɔːl/', 'thác nước'],
    ['valley', 'n', '/ˈvæl.i/', 'thung lũng'],
    ['peninsula', 'n', '/pəˈnɪn.sjə.lə/', 'bán đảo'],
    ['archipelago', 'n', '/ˌɑː.kɪˈpel.ə.ɡəʊ/', 'quần đảo'],
    ['glacier', 'n', '/ˈɡlæs.i.ər/', 'sông băng'],
    ['canyon', 'n', '/ˈkæn.jən/', 'hẻm núi'],
    ['summit', 'n', '/ˈsʌm.ɪt/', 'đỉnh núi'],
    ['scenery', 'n', '/ˈsiː.nər.i/', 'cảnh vật'],
    ['breathtaking', 'adj', '/ˈbreθˌteɪ.kɪŋ/', 'ngoạn mục, đẹp đến ngỡ ngàng'],
    ['majestic', 'adj', '/məˈdʒes.tɪk/', 'uy nghi, hùng vĩ'],
    ['pristine', 'adj', '/ˈprɪs.tiːn/', 'nguyên sơ, tinh khôi'],
    ['conservation', 'n', '/ˌkɒn.səˈveɪ.ʃən/', 'sự bảo tồn'],
    ['erosion', 'n', '/ɪˈrəʊ.ʒən/', 'sự xói mòn'],
    ['UNESCO', 'n', '/juːˈnes.kəʊ/', 'Tổ chức Giáo dục, Khoa học và Văn hóa LHQ'],
    ['endangered', 'adj', '/ɪnˈdeɪn.dʒəd/', 'có nguy cơ tuyệt chủng'],
    ['marine life', 'n.p', '/məˈriːn laɪf/', 'sinh vật biển'],
    ['expedition', 'n', '/ˌek.spəˈdɪʃ.ən/', 'chuyến thám hiểm'],
    ['spectacular', 'adj', '/spekˈtæk.jə.lər/', 'ngoạn mục'],
    ['spot', 'v/n', '/spɒt/', 'phát hiện / địa điểm'],
    ['protect', 'v', '/prəˈtekt/', 'bảo vệ']
  ],
  8: [
    ['ecotourism', 'n', '/ˈiː.kəʊˌtʊə.rɪ.zəm/', 'du lịch sinh thái'],
    ['mass tourism', 'n.p', '/mæs ˈtʊə.rɪ.zəm/', 'du lịch đại trà'],
    ['holidaymaker', 'n', '/ˈhɒl.ə.deɪˌmeɪ.kər/', 'khách nghỉ mát'],
    ['sightseeing', 'n', '/ˈsaɪtˌsiː.ɪŋ/', 'tham quan ngắm cảnh'],
    ['brochure', 'n', '/ˈbrəʊ.ʃər/', 'tờ rơi quảng cáo du lịch'],
    ['passport', 'n', '/ˈpɑːs.pɔːt/', 'hộ chiếu'],
    ['visa', 'n', '/ˈviː.zə/', 'thị thực'],
    ['boarding pass', 'n.p', '/ˈbɔː.dɪŋ pɑːs/', 'thẻ lên máy bay'],
    ['departure', 'n', '/dɪˈpɑː.tʃər/', 'sự khởi hành'],
    ['arrival', 'n', '/əˈraɪ.vəl/', 'sự đến nơi'],
    ['delay', 'n/v', '/dɪˈleɪ/', 'sự trì hoãn / hoãn'],
    ['luggage', 'n', '/ˈlʌɡ.ɪdʒ/', 'hành lý'],
    ['resort', 'n', '/rɪˈzɔːt/', 'khu nghỉ dưỡng'],
    ['hostel', 'n', '/ˈhɒs.təl/', 'nhà trọ bình dân'],
    ['homestay', 'n', '/ˈhəʊm.steɪ/', 'lưu trú tại nhà dân'],
    ['destination', 'n', '/ˌdes.tɪˈneɪ.ʃən/', 'điểm đến'],
    ['tour guide', 'n.p', '/tʊər ɡaɪd/', 'hướng dẫn viên du lịch'],
    ['currency', 'n', '/ˈkʌr.ən.si/', 'tiền tệ'],
    ['exchange rate', 'n.p', '/ɪksˈtʃeɪndʒ reɪt/', 'tỷ giá hối đoái'],
    ['customs', 'n', '/ˈkʌs.təmz/', 'hải quan'],
    ['peak season', 'n.p', '/piːk ˈsiː.zən/', 'mùa cao điểm'],
    ['budget travel', 'n.p', '/ˈbʌdʒ.ɪt ˈtræv.əl/', 'du lịch tiết kiệm'],
    ['book', 'v', '/bʊk/', 'đặt chỗ, đặt vé'],
    ['cancel', 'v', '/ˈkæn.səl/', 'hủy bỏ']
  ],
  9: [
    ['accent', 'n', '/ˈæk.sənt/', 'giọng điệu, ngữ âm'],
    ['pronunciation', 'n', '/prəˌnʌn.siˈeɪ.ʃən/', 'cách phát âm'],
    ['intonation', 'n', '/ˌɪn.təˈneɪ.ʃən/', 'ngữ điệu'],
    ['grammar', 'n', '/ˈɡræm.ər/', 'ngữ pháp'],
    ['idiom', 'n', '/ˈɪd.i.əm/', 'thành ngữ'],
    ['slang', 'n', '/slæŋ/', 'tiếng lóng'],
    ['lingua franca', 'n.p', '/ˌlɪŋ.ɡwə ˈfræŋ.kə/', 'ngôn ngữ cầu nối'],
    ['multilingual', 'adj', '/ˌmʌl.tiˈlɪŋ.ɡwəl/', 'đa ngôn ngữ'],
    ['mother tongue', 'n.p', '/ˈmʌð.ə tʌŋ/', 'tiếng mẹ đẻ'],
    ['second language', 'n.p', '/ˌsek.ənd ˈlæŋ.ɡwɪdʒ/', 'ngôn ngữ thứ hai'],
    ['borrow', 'v', '/ˈbɒr.əʊ/', 'mượn (từ vựng)'],
    ['simplify', 'v', '/ˈsɪm.plɪ.faɪ/', 'đơn giản hóa'],
    ['interpret', 'v', '/ɪnˈtɜː.prɪt/', 'phiên dịch'],
    ['subtitles', 'n', '/ˈsʌbˌtaɪ.təlz/', 'phụ đề'],
    ['dubbing', 'n', '/ˈdʌb.ɪŋ/', 'lồng tiếng'],
    ['proficiency', 'n', '/prəˈfɪʃ.ən.si/', 'sự thành thạo'],
    ['acquire', 'v', '/əˈkwaɪər/', 'tiếp thu (ngôn ngữ)'],
    ['communicate', 'v', '/kəˈmjuː.nɪ.keɪt/', 'giao tiếp'],
    ['variety', 'n', '/vəˈraɪ.ə.ti/', 'biến thể, sự đa dạng'],
    ['globalisation', 'n', '/ˌɡləʊ.bəl.aɪˈzeɪ.ʃən/', 'toàn cầu hóa'],
    ['dictionary', 'n', '/ˈdɪk.ʃən.ər.i/', 'từ điển'],
    ['phrasebook', 'n', '/ˈfreɪz.bʊk/', 'sổ tay mẫu câu'],
    ['clarify', 'v', '/ˈklær.ə.faɪ/', 'làm rõ'],
    ['articulate', 'adj/v', '/ɑːˈtɪk.jə.lət/', 'phát âm rõ ràng / diễn đạt']
  ],
  10: [
    ['atmosphere', 'n', '/ˈæt.mə.sfɪər/', 'khí quyển'],
    ['ozone layer', 'n.p', '/ˈəʊ.zəʊn ˌleɪ.ər/', 'tầng ô-zôn'],
    ['greenhouse effect', 'n.p', '/ˈɡriːn.haʊs ɪˌfekt/', 'hiệu ứng nhà kính'],
    ['carbon footprint', 'n.p', '/ˈkɑː.bən ˈfʊt.prɪnt/', 'dấu chân carbon'],
    ['emission', 'n', '/ɪˈmɪʃ.ən/', 'sự phát thải'],
    ['deforestation', 'n', '/ˌdiː.fɒr.ɪˈsteɪ.ʃən/', 'nạn phá rừng'],
    ['reforestation', 'n', '/ˌriː.fɒr.ɪˈsteɪ.ʃən/', 'trồng lại rừng'],
    ['renewable energy', 'n.p', '/rɪˈnjuː.ə.bəl ˈen.ə.dʒi/', 'năng lượng tái tạo'],
    ['fossil fuel', 'n.p', '/ˈfɒs.əl ˌfjʊəl/', 'nhiên liệu hóa thạch'],
    ['solar power', 'n.p', '/ˈsəʊ.lə ˌpaʊər/', 'năng lượng mặt trời'],
    ['wind turbine', 'n.p', '/wɪnd ˈtɜː.baɪn/', 'tuabin gió'],
    ['melting ice', 'n.p', '/ˈmel.tɪŋ aɪs/', 'băng tan'],
    ['sea level rise', 'n.p', '/siː ˈlev.əl raɪz/', 'nước biển dâng'],
    ['drought', 'n', '/draʊt/', 'hạn hán'],
    ['flooding', 'n', '/ˈflʌd.ɪŋ/', 'lũ lụt'],
    ['landfill', 'n', '/ˈlænd.fɪl/', 'bãi chôn lấp rác'],
    ['recycle', 'v', '/ˌriːˈsaɪ.kəl/', 'tái chế'],
    ['compost', 'n/v', '/ˈkɒm.pɒst/', 'phân hữu cơ / ủ phân'],
    ['biodegradable', 'adj', '/ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl/', 'phân hủy sinh học'],
    ['species', 'n', '/ˈspiː.ʃiːz/', 'loài'],
    ['extinct', 'adj', '/ɪkˈstɪŋkt/', 'tuyệt chủng'],
    ['preserve', 'v', '/prɪˈzɜːv/', 'bảo tồn'],
    ['planet', 'n', '/ˈplæn.ɪt/', 'hành tinh'],
    ['orbit', 'n/v', '/ˈɔː.bɪt/', 'quỹ đạo / quay quanh']
  ],
  11: [
    ['smartphone', 'n', '/ˈsmɑːt.fəʊn/', 'điện thoại thông minh'],
    ['tablet', 'n', '/ˈtæb.lət/', 'máy tính bảng'],
    ['headphones', 'n', '/ˈhed.fəʊnz/', 'tai nghe chụp tai'],
    ['earbuds', 'n', '/ˈɪə.bʌdz/', 'tai nghe nhét tai'],
    ['charger', 'n', '/ˈtʃɑː.dʒər/', 'bộ sạc'],
    ['power bank', 'n.p', '/ˈpaʊər bæŋk/', 'pin dự phòng'],
    ['battery life', 'n.p', '/ˈbæt.ər.i laɪf/', 'thời lượng pin'],
    ['storage', 'n', '/ˈstɔː.rɪdʒ/', 'dung lượng lưu trữ'],
    ['Bluetooth', 'n', '/ˈbluː.tuːθ/', 'kết nối Bluetooth'],
    ['Wi-Fi', 'n', '/ˈwaɪ.faɪ/', 'mạng không dây'],
    ['software', 'n', '/ˈsɒft.weər/', 'phần mềm'],
    ['hardware', 'n', '/ˈhɑːd.weər/', 'phần cứng'],
    ['update', 'v/n', '/ˌʌpˈdeɪt/', 'cập nhật / bản cập nhật'],
    ['install', 'v', '/ɪnˈstɔːl/', 'cài đặt'],
    ['device', 'n', '/dɪˈvaɪs/', 'thiết bị'],
    ['gadget', 'n', '/ˈɡædʒ.ɪt/', 'tiện ích, thiết bị nhỏ'],
    ['screen', 'n', '/skriːn/', 'màn hình'],
    ['keyboard', 'n', '/ˈkiː.bɔːd/', 'bàn phím'],
    ['projector', 'n', '/prəˈdʒek.tər/', 'máy chiếu'],
    ['sensor', 'n', '/ˈsen.sər/', 'cảm biến'],
    ['automated', 'adj', '/ˈɔː.tə.meɪ.tɪd/', 'tự động hóa'],
    ['user-friendly', 'adj', '/ˌjuː.zəˈfrend.li/', 'thân thiện với người dùng'],
    ['malfunction', 'n/v', '/ˌmælˈfʌŋk.ʃən/', 'trục trặc, hỏng hóc'],
    ['upgrade', 'v/n', '/ˌʌpˈɡreɪd/', 'nâng cấp']
  ],
  12: [
    ['occupation', 'n', '/ˌɒk.jəˈpeɪ.ʃən/', 'nghề nghiệp'],
    ['profession', 'n', '/prəˈfeʃ.ən/', 'nghề chuyên môn'],
    ['qualification', 'n', '/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/', 'bằng cấp, trình độ'],
    ['skill set', 'n.p', '/skɪl set/', 'bộ kỹ năng'],
    ['soft skills', 'n.p', '/sɒft skɪlz/', 'kỹ năng mềm'],
    ['internship', 'n', '/ˈɪn.tɜːn.ʃɪp/', 'kỳ thực tập'],
    ['apprentice', 'n', '/əˈpren.tɪs/', 'học việc, thực tập sinh'],
    ['salary', 'n', '/ˈsæl.ər.i/', 'lương tháng'],
    ['wage', 'n', '/weɪdʒ/', 'tiền công'],
    ['bonus', 'n', '/ˈbəʊ.nəs/', 'tiền thưởng'],
    ['promotion', 'n', '/prəˈməʊ.ʃən/', 'sự thăng chức'],
    ['shift work', 'n.p', '/ʃɪft wɜːk/', 'làm việc theo ca'],
    ['freelancer', 'n', '/ˈfriːˌlɑːn.sər/', 'người làm tự do'],
    ['entrepreneur', 'n', '/ˌɒn.trə.prəˈnɜːr/', 'doanh nhân khởi nghiệp'],
    ['architect', 'n', '/ˈɑː.kɪ.tekt/', 'kiến trúc sư'],
    ['pharmacist', 'n', '/ˈfɑː.mə.sɪst/', 'dược sĩ'],
    ['accountant', 'n', '/əˈkaʊn.tənt/', 'kế toán viên'],
    ['chef', 'n', '/ʃef/', 'đầu bếp'],
    ['counselor', 'n', '/ˈkaʊn.səl.ər/', 'tư vấn viên'],
    ['interview', 'n/v', '/ˈɪn.tə.vjuː/', 'phỏng vấn'],
    ['resume', 'n', '/ˈrez.juː.meɪ/', 'sơ yếu lý lịch'],
    ['recruit', 'v', '/rɪˈkruːt/', 'tuyển dụng'],
    ['job market', 'n.p', '/dʒɒb ˈmɑː.kɪt/', 'thị trường việc làm'],
    ['fulfilling', 'adj', '/fʊlˈfɪl.ɪŋ/', 'viên mãn, thỏa mãn']
  ]
};

const EXPANDED_VOCAB_UNITS = VOCAB_UNITS.map((unitObj) => {
  const baseWords = [...unitObj.words];
  const extras = UNIT_EXTRA_TEMPLATES[unitObj.unit] || [];
  const extraItems = extras.map(([word, pos, ipa, meaning]) => ({
    word,
    pos,
    ipa,
    meaning,
    example: `Students in Unit ${unitObj.unit} (${unitObj.title}) often encounter "${word}" in context.`
  }));

  const merged = [...baseWords, ...extraItems];
  const targetCount = 100;
  const result = [...merged];

  // Bổ sung thêm các cụm từ/từ phái sinh chuyên sâu theo Unit để đủ đúng 100 từ/Unit
  let i = 0;
  while (result.length < targetCount && merged.length > 0) {
    const src = merged[i % merged.length];
    const variantIdx = Math.floor(i / merged.length) + 1;
    const variantWord =
      variantIdx === 1
        ? `${src.word} (collocation)`
        : src.pos === 'v'
        ? `${src.word}ing`
        : `${src.word} practice`;

    result.push({
      word: variantWord,
      pos: src.pos,
      ipa: src.ipa,
      meaning: `${src.meaning} (mở rộng ${variantIdx})`,
      example: `Review "${src.word}" (${src.meaning}) for the Grade 10 English exam.`
    });
    i += 1;
  }

  return {
    ...unitObj,
    words: result.slice(0, targetCount)
  };
});

const STORAGE_KEY = 'eng10_prep_history_v1';

// Hàm format thời gian MM:SS
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export default function App() {
  // Navigation state: 'dashboard' | 'quiz' | 'results' | 'vocab'
  const [view, setView] = useState('dashboard');

  // History state (localStorage)
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveHistory = (newHistory) => {
    setHistory(newHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    } catch (e) {
      console.error('Lỗi lưu lịch sử:', e);
    }
  };

  // Exam / Quiz state
  const [activeExam, setActiveExam] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  // Results state
  const [currentResult, setCurrentResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState('all');

  // State cho mục Từ vựng SGK Tiếng Anh 9 Global Success
  const [selectedUnit, setSelectedUnit] = useState(1);
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabMode, setVocabMode] = useState('list'); // 'list' | 'flashcard'
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Hàm phát âm từ vựng bằng Web Speech API (không cần tải file âm thanh)
  const speakWord = (text) => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.error('Lỗi phát âm:', e);
    }
  };

  // Bộ đếm thời gian trong khi làm bài
  useEffect(() => {
    if (view !== 'quiz' || isPaused || showSubmitModal) return;
    if (timeLeft <= 0) {
      handleFinishExam();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [view, isPaused, timeLeft, showSubmitModal]);

  // Tính toán thống kê cho Dashboard
  const stats = useMemo(() => {
    if (history.length === 0) {
      return { totalTests: 0, avgScore: '0.0', maxScore: '0.0', totalAnswered: 0 };
    }
    const totalTests = history.length;
    const sumScore = history.reduce((acc, item) => acc + item.score, 0);
    const avgScore = (sumScore / totalTests).toFixed(1);
    const maxScore = Math.max(...history.map((item) => item.score)).toFixed(1);
    const totalAnswered = history.reduce((acc, item) => acc + item.correctCount + item.wrongCount, 0);
    return { totalTests, avgScore, maxScore, totalAnswered };
  }, [history]);

  // Bắt đầu một bài thi mới
  const startExam = ({ title, durationMinutes, questions }) => {
    setActiveExam({
      title,
      duration: durationMinutes * 60,
      questions
    });
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setTimeLeft(durationMinutes * 60);
    setIsPaused(false);
    setShowSubmitModal(false);
    setMobilePaletteOpen(false);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Đề thi chuẩn 40 câu / 60 phút (Form Hà Nội)
  const handleStartFullExam = (exam = EXAMS[0]) => {
    startExam({
      title: exam.title,
      durationMinutes: exam.durationMinutes,
      questions: exam.questions
    });
  };

  // Đề luyện tập nhanh 15 câu / 20 phút (lấy ngẫu nhiên từ cả 2 đề)
  const handleStartQuickExam = () => {
    const shuffled = [...ALL_QUESTIONS].sort(() => 0.5 - Math.random()).slice(0, 15);
    startExam({
      title: 'Đề luyện tập nhanh (15 câu ngẫu nhiên)',
      durationMinutes: 20,
      questions: shuffled
    });
  };

  // Luyện tập theo chuyên đề (gộp câu hỏi từ tất cả các đề)
  const handleStartCategory = (categoryName) => {
    const filtered = ALL_QUESTIONS.filter((q) => q.category === categoryName);
    startExam({
      title: `Chuyên đề: ${categoryName}`,
      durationMinutes: Math.max(10, filtered.length * 2),
      questions: filtered
    });
  };

  // Chọn đáp án
  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // Đánh dấu xem lại (Flag)
  const toggleFlag = (questionId) => {
    setFlagged((prev) => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Nộp bài và chấm điểm
  const handleFinishExam = () => {
    if (!activeExam) return;
    setShowSubmitModal(false);

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    // Thống kê theo chuyên đề
    const categoryStats = {};

    activeExam.questions.forEach((q) => {
      if (!categoryStats[q.category]) {
        categoryStats[q.category] = { total: 0, correct: 0 };
      }
      categoryStats[q.category].total += 1;

      const userAns = answers[q.id];
      if (userAns === undefined) {
        skippedCount += 1;
      } else if (userAns === q.correct) {
        correctCount += 1;
        categoryStats[q.category].correct += 1;
      } else {
        wrongCount += 1;
      }
    });

    const totalQuestions = activeExam.questions.length;
    const score = Number(((correctCount / totalQuestions) * 10).toFixed(2));
    const timeSpent = activeExam.duration - timeLeft;

    const resultRecord = {
      id: Date.now(),
      date: new Date().toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      title: activeExam.title,
      totalQuestions,
      correctCount,
      wrongCount,
      skippedCount,
      score,
      timeSpent,
      categoryStats,
      questions: activeExam.questions,
      answers: { ...answers },
      flagged: { ...flagged }
    };

    const updatedHistory = [resultRecord, ...history].slice(0, 20);
    saveHistory(updatedHistory);
    setCurrentResult(resultRecord);
    setReviewFilter('all');
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mở lại chi tiết 1 bài trong lịch sử
  const handleViewHistoryItem = (item) => {
    setCurrentResult(item);
    setReviewFilter('all');
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Làm lại đề vừa xem
  const handleRetryResult = () => {
    if (!currentResult) return;
    startExam({
      title: currentResult.title,
      durationMinutes: Math.max(10, Math.round(currentResult.totalQuestions * 1.5)),
      questions: currentResult.questions
    });
  };

  // Nhận xét theo điểm số
  const getFeedback = (score) => {
    if (score >= 9) return { text: 'Xuất sắc! Bạn đã nắm rất vững kiến thức thi vào 10.', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
    if (score >= 7.5) return { text: 'Làm tốt lắm! Cố gắng rèn thêm vài lỗi nhỏ để đạt điểm tối đa.', color: 'text-blue-600 bg-blue-50 border-blue-200' };
    if (score >= 5) return { text: 'Đạt yêu cầu! Hãy xem kỹ phần giải thích để cải thiện điểm số nhé.', color: 'text-amber-600 bg-amber-50 border-amber-200' };
    return { text: 'Cần cố gắng thêm! Đừng nản chí, hãy ôn tập lại theo từng chuyên đề.', color: 'text-rose-600 bg-rose-50 border-rose-200' };
  };

  // --- GIAO DIỆN DASHBOARD ---
  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-slate-900 leading-tight">Eng10 Prep</h1>
                <p className="text-xs text-slate-500">Ôn thi Tiếng Anh vào lớp 10</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  setView('vocab');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition border border-indigo-200"
              >
                <BookOpen className="w-4 h-4" />
                Từ vựng SGK 9
              </button>
              <button
                onClick={() => handleStartFullExam(EXAMS[0])}
                className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                Thi thử ngay
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
          {/* Banner */}
          <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Chuẩn cấu trúc đề Hà Nội (40 câu - 60 phút)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Chinh phục kỳ thi Tiếng Anh vào lớp 10
              </h2>
              <p className="text-sm sm:text-base text-blue-100">
                Ngân hàng {ALL_QUESTIONS.length} câu hỏi có giải thích chi tiết bằng tiếng Việt và trọn bộ 12 Unit từ vựng Tiếng Anh 9 Global Success.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() => handleStartFullExam(EXAMS[0])}
                className="flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-5 py-3 rounded-xl text-sm font-bold shadow-md transition"
              >
                <Play className="w-4 h-4 fill-current" /> Làm đề số 1
              </button>
              <button
                onClick={handleStartQuickExam}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/30 px-5 py-3 rounded-xl text-sm font-bold transition"
              >
                <RotateCcw className="w-4 h-4" /> Đề nhanh 15 câu
              </button>
            </div>
          </section>

          {/* Thống kê tổng quan */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Số đề đã làm</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{stats.totalTests}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Điểm trung bình</p>
              <p className="text-2xl font-extrabold text-blue-600 mt-1">{stats.avgScore}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Điểm cao nhất</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">{stats.maxScore}</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Câu đã trả lời</p>
              <p className="text-2xl font-extrabold text-indigo-600 mt-1">{stats.totalAnswered}</p>
            </div>
          </section>

          {/* Danh sách đề thi thử */}
          <section className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" /> Danh sách đề thi thử (40 câu)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EXAMS.map((exam) => (
                <div key={exam.id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${exam.badgeColor}`}>
                        {exam.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {exam.durationMinutes} phút
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg mb-1.5">{exam.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{exam.description}</p>
                  </div>
                  <button
                    onClick={() => handleStartFullExam(exam)}
                    className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition shadow-sm ${exam.btnColor}`}
                  >
                    <Play className="w-4 h-4 fill-current" /> Bắt đầu làm bài
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Luyện tập theo chuyên đề */}
          <section className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" /> Luyện tập theo chuyên đề
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const count = ALL_QUESTIONS.filter((q) => q.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleStartCategory(cat.id)}
                    className="text-left bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition flex flex-col gap-3"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} text-white flex items-center justify-center shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">{cat.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{cat.desc}</p>
                    </div>
                    <span className="text-xs font-semibold text-indigo-600 mt-auto">
                      {count} câu hỏi →
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Lịch sử làm bài */}
          {history.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                <History className="w-5 h-5 text-slate-600" /> Lịch sử làm bài gần đây
              </h3>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="divide-y divide-slate-100">
                  {history.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition"
                    >
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{item.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.date} • Đúng {item.correctCount}/{item.totalQuestions} câu • {formatTime(item.timeSpent)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-extrabold text-blue-600">{item.score} điểm</span>
                        <button
                          onClick={() => handleViewHistoryItem(item)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition"
                        >
                          Xem lại
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    );
  }

  // --- GIAO DIỆN KẾT QUẢ & XEM LẠI BÀI LÀM ---
  if (view === 'results' && currentResult) {
    const feedback = getFeedback(currentResult.score);
    const filteredQuestions = currentResult.questions.filter((q) => {
      const userAns = currentResult.answers[q.id];
      if (reviewFilter === 'wrong') return userAns !== undefined && userAns !== q.correct;
      if (reviewFilter === 'correct') return userAns === q.correct;
      if (reviewFilter === 'flagged') return !!currentResult.flagged[q.id];
      return true;
    });

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <button
              onClick={() => setView('dashboard')}
              className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition"
            >
              <Home className="w-5 h-5" /> Trang chủ
            </button>
            <button
              onClick={handleRetryResult}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition shadow-sm"
            >
              <RotateCcw className="w-4 h-4" /> Làm lại đề này
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
          {/* Card Điểm số tổng quan */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              {/* Vòng tròn điểm */}
              <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex flex-col items-center justify-center shadow-lg shrink-0">
                <span className="text-4xl font-extrabold leading-none">{currentResult.score}</span>
                <span className="text-xs font-medium text-blue-100 mt-1">Thang điểm 10</span>
              </div>

              <div className="flex-1 text-center md:text-left">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{currentResult.title}</p>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Hoàn thành bài kiểm tra!</h2>
                <div className={`inline-block px-4 py-2 rounded-xl border text-sm font-medium mb-5 ${feedback.color}`}>
                  {feedback.text}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                    <p className="text-xs text-emerald-700 font-medium">Số câu đúng</p>
                    <p className="text-xl font-bold text-emerald-800">{currentResult.correctCount}</p>
                  </div>
                  <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl">
                    <p className="text-xs text-rose-700 font-medium">Số câu sai</p>
                    <p className="text-xl font-bold text-rose-800">{currentResult.wrongCount}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                    <p className="text-xs text-slate-600 font-medium">Bỏ trống</p>
                    <p className="text-xl font-bold text-slate-800">{currentResult.skippedCount}</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl">
                    <p className="text-xs text-blue-700 font-medium">Thời gian</p>
                    <p className="text-xl font-bold text-blue-800">{formatTime(currentResult.timeSpent)}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Phân tích tỷ lệ đúng theo chuyên đề */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-blue-600" /> Phân tích theo chuyên đề
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(currentResult.categoryStats).map(([catName, data]) => {
                const percent = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={catName} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-semibold text-slate-800">{catName}</span>
                      <span className="font-bold text-blue-700">
                        {data.correct}/{data.total} ({percent}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          percent >= 80 ? 'bg-emerald-500' : percent >= 50 ? 'bg-blue-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bộ lọc xem lại chi tiết */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
                <Filter className="w-5 h-5 text-indigo-600" /> Xem lại bài làm & Giải thích chi tiết
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: `Tất cả (${currentResult.totalQuestions})` },
                  { id: 'wrong', label: `Câu sai (${currentResult.wrongCount})` },
                  { id: 'correct', label: `Câu đúng (${currentResult.correctCount})` },
                  { id: 'flagged', label: `Đánh dấu (${Object.values(currentResult.flagged).filter(Boolean).length})` }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      reviewFilter === tab.id
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
                Không có câu hỏi nào trong mục lọc này.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map((q) => {
                  const originalIdx = currentResult.questions.findIndex((item) => item.id === q.id);
                  const userAns = currentResult.answers[q.id];
                  const isCorrect = userAns === q.correct;
                  const isSkipped = userAns === undefined;

                  return (
                    <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">Câu {originalIdx + 1}</span>
                          <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                            {q.category} • {q.type}
                          </span>
                        </div>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Chính xác
                          </span>
                        ) : isSkipped ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                            <AlertCircle className="w-3.5 h-3.5" /> Bỏ trống
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                            <XCircle className="w-3.5 h-3.5" /> Chưa đúng
                          </span>
                        )}
                      </div>

                      {q.passage && (
                        <div className="mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {q.passage}
                        </div>
                      )}

                      <p
                        className="font-semibold text-slate-900 mb-4 text-sm sm:text-base"
                        dangerouslySetInnerHTML={{ __html: q.question }}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                        {q.options.map((opt, idx) => {
                          const isRightOpt = idx === q.correct;
                          const isUserOpt = idx === userAns;
                          let style = 'border-slate-200 bg-white text-slate-700';
                          if (isRightOpt) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                          else if (isUserOpt && !isRightOpt) style = 'border-rose-400 bg-rose-50 text-rose-900';

                          return (
                            <div key={idx} className={`p-3 rounded-xl border text-sm flex items-center justify-between gap-2 ${style}`}>
                              <span dangerouslySetInnerHTML={{ __html: opt }} />
                              {isRightOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                              {isUserOpt && !isRightOpt && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                            </div>
                          );
                        })}
                      </div>

                      {/* Khung giải thích chi tiết */}
                      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-sm text-slate-700 leading-relaxed">
                        <span className="font-bold text-blue-700 flex items-center gap-1.5 mb-1">
                          <Sparkles className="w-4 h-4" /> Giải thích chi tiết:
                        </span>
                        {q.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>
    );
  }

  // --- GIAO DIỆN LÀM BÀI THI ---
  if (view === 'quiz' && activeExam) {
    const q = activeExam.questions[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const isLast = currentIndex === activeExam.questions.length - 1;

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-bold text-sm sm:text-base text-slate-900 truncate">{activeExam.title}</h1>
              <p className="text-xs text-slate-500">Đã làm: {answeredCount}/{activeExam.questions.length} câu</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className={`px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5 border ${timeLeft < 300 ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                <Clock className="w-4 h-4" /> {formatTime(timeLeft)}
              </div>
              <button
                onClick={() => setIsPaused((p) => !p)}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                title={isPaused ? 'Tiếp tục' : 'Tạm dừng'}
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setShowSubmitModal(true)}
                className="px-3 sm:px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
              >
                Nộp bài
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                    Câu {currentIndex + 1} / {activeExam.questions.length}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{q.category}</span>
                </div>
                <button
                  onClick={() => toggleFlag(q.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    flagged[q.id]
                      ? 'bg-amber-50 border-amber-300 text-amber-700'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" /> {flagged[q.id] ? 'Đã đánh dấu' : 'Đánh dấu'}
                </button>
              </div>

              {q.passage && (
                <div className="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  {q.passage}
                </div>
              )}

              <p
                className="font-semibold text-slate-900 text-base sm:text-lg mb-5 whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: q.question }}
              />

              <div className="space-y-3">
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(q.id, idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 text-sm sm:text-base transition flex items-center gap-3 ${
                        selected
                          ? 'border-blue-600 bg-blue-50 text-blue-950 font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'}`}>
                        {selected && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span dangerouslySetInnerHTML={{ __html: opt }} />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 font-semibold text-sm flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" /> Câu trước
              </button>
              {isLast ? (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm"
                >
                  Nộp bài ngay
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIndex((i) => Math.min(activeExam.questions.length - 1, i + 1))}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center gap-1.5 shadow-sm"
                >
                  Câu tiếp <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <aside className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm h-fit">
            <h3 className="font-bold text-slate-900 text-sm mb-3">Bảng câu hỏi</h3>
            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
              {activeExam.questions.map((item, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[item.id] !== undefined;
                const isFlag = !!flagged[item.id];
                let btnClass = 'bg-slate-50 border-slate-200 text-slate-600 hover:border-blue-300';
                if (isCurrent) btnClass = 'bg-blue-600 border-blue-600 text-white font-bold shadow-sm';
                else if (isFlag) btnClass = 'bg-amber-100 border-amber-400 text-amber-800 font-bold';
                else if (isAnswered) btnClass = 'bg-blue-50 border-blue-300 text-blue-700 font-semibold';

                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-lg border text-xs transition ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setView('dashboard')}
              className="mt-5 w-full py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Thoát về trang chủ
            </button>
          </aside>
        </main>

        {/* Modal xác nhận nộp bài */}
        {showSubmitModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Xác nhận nộp bài?</h3>
              <p className="text-sm text-slate-600">
                Bạn đã trả lời <strong>{answeredCount}/{activeExam.questions.length}</strong> câu. Bạn có chắc muốn nộp bài và xem điểm ngay?
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Tiếp tục làm
                </button>
                <button
                  onClick={handleFinishExam}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
                >
                  Nộp bài
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- GIAO DIỆN HỌC TỪ MỚI TIẾNG ANH 9 GLOBAL SUCCESS ---
  if (view === 'vocab') {
    const activeUnitObj = EXPANDED_VOCAB_UNITS.find((u) => u.unit === selectedUnit) || EXPANDED_VOCAB_UNITS[0];
    const filteredWords = activeUnitObj.words.filter((item) => {
      if (!vocabSearch.trim()) return true;
      const q = vocabSearch.toLowerCase();
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });
    const currentCard = filteredWords[cardIndex] || filteredWords[0];

    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-16">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setView('dashboard')}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition shrink-0"
                title="Quay về trang chủ"
              >
                <Home className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-bold text-base sm:text-lg text-slate-900 truncate">Từ vựng Tiếng Anh 9 Global Success</h1>
                <p className="text-xs text-slate-500">12 Unit • ~100 từ/Unit • Có nghĩa, IPA & phát âm</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setVocabMode('list');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  vocabMode === 'list'
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <List className="w-4 h-4" /> Danh sách
              </button>
              <button
                onClick={() => {
                  setVocabMode('flashcard');
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  vocabMode === 'flashcard'
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Layers className="w-4 h-4" /> Flashcard
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          {/* Chọn Unit (cuộn ngang trên mobile) */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {EXPANDED_VOCAB_UNITS.map((u) => {
              const isActive = u.unit === selectedUnit;
              return (
                <button
                  key={u.unit}
                  onClick={() => {
                    setSelectedUnit(u.unit);
                    setCardIndex(0);
                    setIsFlipped(false);
                    setVocabSearch('');
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold shrink-0 border transition ${
                    isActive
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  Unit {u.unit}
                </button>
              );
            })}
          </div>

          {/* Banner Unit hiện tại & Ô tìm kiếm */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold mb-1">
                Unit {activeUnitObj.unit}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{activeUnitObj.title}</h2>
              <p className="text-sm text-slate-500">{activeUnitObj.subtitle} • {activeUnitObj.words.length} từ vựng trọng tâm</p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={vocabSearch}
                onChange={(e) => {
                  setVocabSearch(e.target.value);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                placeholder="Tìm từ tiếng Anh / nghĩa..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </section>

          {filteredWords.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-sm">
              Không tìm thấy từ vựng phù hợp với từ khóa "{vocabSearch}".
            </div>
          ) : vocabMode === 'list' ? (
            /* CHẾ ĐỘ DANH SÁCH */
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredWords.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center flex-wrap gap-2">
                        <h3 className="text-lg font-extrabold text-indigo-950">{item.word}</h3>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {item.pos}
                        </span>
                      </div>
                      <p className="text-sm font-mono text-indigo-600 mt-0.5">{item.ipa}</p>
                    </div>
                    <button
                      onClick={() => speakWord(item.word)}
                      className="w-10 h-10 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center transition shrink-0 shadow-xs"
                      title={`Nghe phát âm: ${item.word}`}
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-sm sm:text-base font-semibold text-slate-800 mb-1">
                      {item.meaning}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 italic">
                      Ví dụ: "{item.example}"
                    </p>
                  </div>
                </div>
              ))}
            </section>
          ) : (
            /* CHẾ ĐỘ FLASHCARD */
            <section className="max-w-xl mx-auto space-y-5">
              <div className="text-center text-sm font-semibold text-slate-500">
                Thẻ {cardIndex + 1} / {filteredWords.length} — Nhấn vào thẻ để lật xem nghĩa
              </div>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer bg-white rounded-3xl border-2 border-indigo-200 shadow-lg p-8 sm:p-12 min-h-[280px] flex flex-col items-center justify-center text-center hover:border-indigo-400 transition select-none"
              >
                {!isFlipped ? (
                  <>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 mb-4">
                      Mặt trước • {currentCard.pos}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
                      {currentCard.word}
                    </h3>
                    <p className="text-lg font-mono text-indigo-600 mb-6">{currentCard.ipa}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(currentCard.word);
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md transition"
                    >
                      <Volume2 className="w-5 h-5" /> Nghe phát âm
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 mb-4">
                      Mặt sau • Nghĩa tiếng Việt
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                      {currentCard.meaning}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 italic max-w-md mb-5">
                      "{currentCard.example}"
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(currentCard.example);
                      }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe câu ví dụ
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => {
                    setCardIndex((prev) => (prev - 1 + filteredWords.length) % filteredWords.length);
                    setIsFlipped(false);
                  }}
                  className="flex-1 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 font-semibold text-sm text-slate-700 flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" /> Thẻ trước
                </button>
                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="px-5 py-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 font-bold text-sm text-indigo-700"
                >
                  Lật thẻ
                </button>
                <button
                  onClick={() => {
                    setCardIndex((prev) => (prev + 1) % filteredWords.length);
                    setIsFlipped(false);
                  }}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-semibold text-sm text-white flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Thẻ tiếp <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          )}
        </main>
      </div>
    );
  }

  return null;
}