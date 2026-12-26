import type { QuizQuestion } from '../types/italy';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Địa lý & Di sản',
    question:
      'Nước Ý hiện đang giữ kỷ lục thế giới về số lượng Di sản Văn hóa & Thiên nhiên được UNESCO công nhận là bao nhiêu?',
    options: ['38 di sản', '49 di sản', '60 di sản', '72 di sản'],
    correctIndex: 2,
    explanation:
      'Nước Ý đứng số 1 thế giới với 60 Di sản Thế giới được UNESCO công nhận, trải dài từ Rome, Venice, Florence đến dãy Dolomites.',
  },
  {
    id: 'q2',
    topic: 'Ẩm thực Ý',
    question:
      'Ba màu Đỏ – Trắng – Xanh của chiếc bánh Pizza Margherita truyền thống (1889) tượng trưng cho điều gì?',
    options: [
      'Ba mùa thu hoạch ở vùng Naples',
      'Ba màu trên quốc kỳ nước Ý',
      'Ba nguyên liệu đắt đỏ nhất châu Âu',
      'Ba vị thần La Mã cổ đại',
    ],
    correctIndex: 1,
    explanation:
      'Cà chua đỏ, phô mai mozzarella trắng và lá húng quế xanh được đầu bếp Raffaele Esposito phối hợp để tôn vinh quốc kỳ nước Ý.',
  },
  {
    id: 'q3',
    topic: 'Văn hóa Cà phê',
    question:
      'Theo thói quen văn hóa của người Ý, loại đồ uống nào thường CHỈ được gọi vào buổi sáng (trước 11 giờ trưa)?',
    options: ['Espresso', 'Cappuccino', 'Macchiato', 'Ristretto'],
    correctIndex: 1,
    explanation:
      'Người Ý cho rằng sữa nóng trong Cappuccino gây nặng bụng sau bữa trưa và tối, nên họ chỉ uống Cappuccino vào buổi sáng.',
  },
  {
    id: 'q4',
    topic: 'Danh lam thắng cảnh',
    question:
      'Quốc gia độc lập nhỏ nhất thế giới nằm trọn trong lòng thủ đô Rome là nơi nào?',
    options: ['San Marino', 'Monaco', 'Thành quốc Vatican', 'Malta'],
    correctIndex: 2,
    explanation:
      'Thành quốc Vatican chỉ rộng 0,49 km² nhưng là trung tâm Công giáo toàn cầu và sở hữu Nhà nguyện Sistine tuyệt mỹ.',
  },
  {
    id: 'q5',
    topic: 'Siêu xe Ý',
    question:
      'Mẫu xe huyền thoại nào của Lamborghini ra mắt năm 1966 đã khai sinh bố cục siêu xe động cơ đặt giữa hiện đại?',
    options: ['Lamborghini Countach', 'Lamborghini Miura', 'Lamborghini Diablo', 'Lamborghini Aventador'],
    correctIndex: 1,
    explanation:
      'Lamborghini Miura (1966) với động cơ V12 đặt ngang phía sau người lái đã định hình chuẩn mực thiết kế siêu xe hiện đại.',
  },
  {
    id: 'q6',
    topic: 'Công nghệ Mô tô',
    question:
      'Hãng mô tô Ý Ducati nổi tiếng toàn cầu nhờ cơ cấu đóng mở xupap cơ khí đặc trưng không dùng lò xo có tên là gì?',
    options: ['Turbocharged', 'Desmodromic', 'Twin-Spark', 'VTEC'],
    correctIndex: 1,
    explanation:
      'Hệ thống van Desmodromic sử dụng cam cơ khí để cả mở và đóng xupap chính xác tuyệt đối ở vòng tua cực cao.',
  },
  {
    id: 'q7',
    topic: 'Thời trang Milan',
    question:
      'Nhà mốt nào nổi tiếng với thiết kế áo vest "không độn vai" mềm mại giúp giải phóng sự gò bó cho người mặc?',
    options: ['Versace', 'Giorgio Armani', 'Prada', 'Dolce & Gabbana'],
    correctIndex: 1,
    explanation:
      'Giorgio Armani đã cách mạng hóa thời trang may đo hiện đại với những bộ suit mềm mại, thanh lịch và bảng màu trung tính sang trọng.',
  },
  {
    id: 'q8',
    topic: 'Khoa học & Giáo dục',
    question:
      'Trường đại học lâu đời nhất thế giới phương Tây hoạt động liên tục từ năm 1088 nằm tại thành phố nào của Ý?',
    options: ['Milan', 'Bologna', 'Venice', 'Naples'],
    correctIndex: 1,
    explanation:
      'Đại học Bologna thành lập năm 1088 là cái nôi của hệ thống đại học phương Tây và nguồn gốc của Quy trình Bologna.',
  },
  {
    id: 'q9',
    topic: 'Lịch sử & Nghệ thuật',
    question:
      'Tác phẩm "Thần khúc" (Divina Commedia) giúp chuẩn hóa ngôn ngữ Ý hiện đại là của đại thi hào nào?',
    options: ['Dante Alighieri', 'Marco Polo', 'Niccolò Machiavelli', 'Francesco Petrarca'],
    correctIndex: 0,
    explanation:
      'Dante Alighieri viết Thần khúc bằng phương ngữ Tuscany thay vì tiếng Latin hàn lâm, đặt nền móng cho tiếng Ý chuẩn mực.',
  },
  {
    id: 'q10',
    topic: 'Ẩm thực & Ngôn ngữ',
    question:
      'Cái tên của món bánh tráng miệng nổi tiếng "Tiramisu" trong tiếng Ý mang ý nghĩa gì?',
    options: [
      'Giấc mơ ngọt ngào',
      'Hãy nâng tôi lên / Làm tôi phấn chấn lên',
      'Hương vị mùa hè',
      'Tình yêu nước Ý',
    ],
    correctIndex: 1,
    explanation:
      '"Tirami sù" có nghĩa là "Hãy nâng tôi lên" — gợi nhắc đến năng lượng sảng khoái từ cà phê Espresso và kem Mascarpone.',
  },
];
