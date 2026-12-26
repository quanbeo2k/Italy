import type { ScienceFigure, UniversityItem } from '../types/italy';

export const SCIENCE_FIGURES: ScienceFigure[] = [
  {
    id: 'galileo',
    name: 'Galileo Galilei',
    lifespan: '1564 – 1642',
    field: 'Thiên văn học, Vật lý & Phương pháp thực nghiệm',
    summary:
      'Được tôn vinh là "Cha đẻ của Khoa học hiện đại", Galileo đã cải tiến kính thiên văn vào năm 1609, phát hiện bốn vệ tinh lớn của Sao Mộc, vành đai Sao Thổ và chứng minh Trái Đất quay quanh Mặt Trời bằng quan sát thực nghiệm.',
    achievements: [
      'Đặt nền móng cho phương pháp khoa học dựa trên thí nghiệm và toán học.',
      'Phát hiện định luật con lắc và chuyển động rơi tự do tại Pisa và Padua.',
    ],
  },
  {
    id: 'leonardo',
    name: 'Leonardo da Vinci',
    lifespan: '1452 – 1519',
    field: 'Thiên tài toàn năng – Kỹ thuật, Giải phẫu & Hội họa',
    summary:
      'Biểu tượng tối thượng của con người Phục Hưng: không chỉ vẽ nên nàng Mona Lisa và Bữa ăn tối cuối cùng, ông còn để lại hàng nghìn trang bản thảo phác họa máy bay trực thăng, dù nhảy, xe tăng, bánh răng hộp số và giải phẫu tim người chính xác trước thời đại hàng thế kỷ.',
    achievements: [
      'Kết hợp nghệ thuật quan sát với tư duy kỹ thuật cơ khí hiện đại.',
      'Nghiên cứu dòng chảy thủy lực, quang học và giải phẫu học tiên phong.',
    ],
  },
  {
    id: 'volta-marconi-fermi',
    name: 'Volta, Marconi & Enrico Fermi',
    lifespan: 'Thế kỷ XVIII – XX',
    field: 'Điện học, Vô tuyến & Vật lý hạt nhân',
    summary:
      'Người Ý đứng sau những cột mốc làm thay đổi thế giới công nghệ: Alessandro Volta phát minh ra pin điện đầu tiên (đơn vị Volt mang tên ông); Guglielmo Marconi tiên phong truyền thông vô tuyến xuyên Đại Tây Dương; Enrico Fermi xây dựng lò phản ứng hạt nhân đầu tiên và nhận giải Nobel Vật lý 1938.',
    achievements: [
      'Pin Volta (1800) mở ra kỷ nguyên điện hóa học và thiết bị di động.',
      'Sóng vô tuyến Marconi đặt nền móng cho radio, Wi-Fi và vệ tinh ngày nay.',
      'Federico Faggin (người Ý) thiết kế bộ vi xử lý thương mại đầu tiên Intel 4004 năm 1971.',
    ],
  },
];

export const ITALIAN_UNIVERSITIES: UniversityItem[] = [
  {
    id: 'bologna',
    name: 'Đại học Bologna (Università di Bologna)',
    city: 'Bologna',
    founded: '1088',
    distinction:
      'Trường đại học lâu đời nhất thế giới phương Tây hoạt động liên tục suốt hơn 930 năm; nơi khai sinh khái niệm "Universitas" và Quy trình Bologna chuẩn hóa bằng cấp châu Âu.',
  },
  {
    id: 'padua',
    name: 'Đại học Padua (Università di Padova)',
    city: 'Padua',
    founded: '1222',
    distinction:
      'Nơi Galileo Galilei giảng dạy 18 năm hạnh phúc nhất đời mình và là nơi Elena Cornaro Piscopia trở thành người phụ nữ đầu tiên trên thế giới nhận bằng Tiến sĩ (1678).',
  },
  {
    id: 'sapienza',
    name: 'Đại học Sapienza Rome',
    city: 'Rome',
    founded: '1303',
    distinction:
      'Một trong những đại học lớn nhất châu Âu về quy mô nghiên cứu khoa học vũ trụ, y học và kiến trúc, với nhiều nhà khoa học đoạt giải Nobel.',
  },
];

export const MODERN_TECH_PILLARS = [
  {
    title: 'Hàng không Vũ trụ & Trạm ISS',
    detail:
      'Hơn 40% khoang điều áp sinh hoạt trên Trạm Vũ trụ Quốc tế (ISS) — bao gồm vòm quan sát Cupola nổi tiếng — được chế tạo tại Turin bởi ngành công nghiệp vũ trụ Ý.',
  },
  {
    title: 'Tự động hóa, Robot & Cơ khí chính xác',
    detail:
      'Ý là nhà sản xuất máy móc công nghiệp và dây chuyền đóng gói tự động lớn thứ hai tại châu Âu, cung cấp công nghệ cho dược phẩm, thực phẩm và ô tô toàn cầu.',
  },
  {
    title: 'Thiết kế công nghiệp & Năng lượng xanh',
    detail:
      'Từ siêu máy tính Leonardo tại Bologna (thuộc nhóm nhanh nhất thế giới) đến mạng lưới đường sắt cao tốc Frecciarossa đạt 300 km/h nối liền các thành phố.',
  },
];
