import { assetUrl } from '../lib/assets';
import type { CultureAspect } from '../types/italy';

export const CULTURE_ASPECTS: CultureAspect[] = [
  {
    id: 'language-gestures',
    title: 'Ngôn ngữ & Nghệ thuật "Nói bằng tay"',
    subtitle: 'Tiếng Ý du dương và hơn 250 cử chỉ giao tiếp đặc trưng',
    image: assetUrl('images/culture-venice.jpg'),
    story:
      'Tiếng Ý được mệnh danh là ngôn ngữ của âm nhạc vì hầu hết các từ đều kết thúc bằng nguyên âm, tạo nên nhịp điệu trầm bổng tự nhiên. Nhưng khi trò chuyện với người Ý, đôi tai chưa đủ — bạn cần nhìn cả đôi tay của họ! Từ cử chỉ chụm 5 đầu ngón tay lắc nhẹ ("Bạn đang nói gì vậy?") đến cái vẫy tay đầy biểu cảm, ngôn ngữ hình thể là phần linh hồn trong giao tiếp Ý.',
    highlights: [
      'Gốc Latin thuần túy, ảnh hưởng sâu sắc tới thuật ngữ âm nhạc quốc tế (Piano, Allegro, Crescendo).',
      'Người Ý giao tiếp cởi mở, nồng nhiệt và coi trọng lời chào "Buongiorno" / "Ciao".',
    ],
  },
  {
    id: 'costumes-festivals',
    title: 'Trang phục truyền thống & Lễ hội rực rỡ',
    subtitle: 'Từ lễ hội mặt nạ Venice đến cuộc đua ngựa Palio di Siena',
    image: assetUrl('images/fashion-milan.jpg'),
    story:
      'Trang phục truyền thống Ý biến hóa theo từng vùng: phụ nữ miền Nam rực rỡ với váy xếp ly thêu ren, khăn choàng vai và tạp dề hoa; trong khi miền Bắc chuộng áo ghi-lê nhung và mũ lông vùng núi Alps. Vào mùa lễ hội, cả nước Ý hóa thành sân khấu sống: nổi tiếng nhất là Carnevale di Venezia với những chiếc mặt nạ sơn mài tinh xảo ra đời từ thế kỷ XII để xóa nhòa ranh giới giàu nghèo.',
    highlights: [
      'Carnevale di Venezia: Lễ hội hóa trang lâu đời và xa hoa bậc nhất châu Âu.',
      'Palio di Siena: Cuộc đua ngựa không yên truyền thống giữa 17 khu phố từ thời Trung Cổ.',
      'Infiorata: Lễ hội trải thảm hoa khổng lồ dọc các con phố cổ vào tháng 5–6.',
    ],
  },
  {
    id: 'arts-music-architecture',
    title: 'Nghệ thuật, Opera & Kiến trúc vượt thời gian',
    subtitle: 'Quê hương của Opera, đàn Violin Stradivari và kiến trúc Phục Hưng',
    image: assetUrl('images/landmark-florence.jpg'),
    story:
      'Không có quốc gia nào định hình nghệ thuật phương Tây mạnh mẽ như Ý. Từ những bản concerto "Bốn mùa" của Antonio Vivaldi, những vở Opera lay động lòng người của Giuseppe Verdi và Giacomo Puccini, đến nghệ thuật chế tác đàn violin tại Cremona. Kiến trúc Ý đi từ vòm cuốn La Mã, Gothic hoa mỹ ở Milan đến tỷ lệ vàng Phục Hưng ở Florence và Baroque lộng lẫy ở Rome.',
    highlights: [
      'Opera ra đời tại Florence vào cuối thế kỷ XVI.',
      'Nhà hát La Scala (Milan) là thánh đường Opera danh giá nhất hành tinh.',
    ],
  },
  {
    id: 'lifestyle',
    title: 'Lối sống "La Dolce Vita" & Văn hóa Passeggiata',
    subtitle: 'Sống chậm, tận hưởng cái đẹp và gắn kết gia đình',
    image: assetUrl('images/landmark-amalfi.jpg'),
    story:
      '"La Dolce Vita" (Cuộc sống ngọt ngào) không phải là sự xa hoa phô trương, mà là triết lý trân trọng từng khoảnh khắc hiện tại: một tách espresso buổi sáng bên quầy bar, bữa cơm Chủ nhật sum vầy nhiều thế hệ kéo dài hàng giờ, và "Passeggiata" – thói quen dạo bộ thanh lịch trên quảng trường piazza vào buổi chiều tà để trò chuyện cùng hàng xóm và bạn bè.',
    highlights: [
      'La Bella Figura: Nghệ thuật ăn mặc chỉn chu, lịch thiệp và tôn trọng thẩm mỹ.',
      'Gia đình là trung tâm của đời sống xã hội và truyền thống ẩm thực Ý.',
    ],
  },
];
