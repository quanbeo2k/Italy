import type {
  HistoricalFigure,
  MacroRegion,
  TimelineEra,
} from '../types/italy';

export const ITALY_QUICK_FACTS = [
  {
    label: 'Thủ đô',
    value: 'Rome (Roma)',
    note: 'Thành phố Vĩnh hằng hơn 2.700 năm tuổi',
  },
  {
    label: 'Diện tích',
    value: '301.340 km²',
    note: 'Bán đảo hình chiếc ủng vươn ra Địa Trung Hải',
  },
  {
    label: 'Dân số',
    value: '~59 triệu người',
    note: 'Quốc gia đông dân thứ 3 tại Liên minh châu Âu',
  },
  {
    label: 'Di sản UNESCO',
    value: '60 di sản',
    note: 'Đứng đầu thế giới về số lượng di sản văn hóa & thiên nhiên',
  },
];

export const MACRO_REGIONS: MacroRegion[] = [
  {
    id: 'north',
    name: 'Bắc Ý (Nord Italia)',
    subtitle: 'Công nghiệp, Thời trang & Dãy Alps hùng vĩ',
    cities: ['Milan', 'Venice', 'Turin', 'Bologna', 'Maranello'],
    description:
      'Được ôm trọn bởi dãy núi Alps tuyết phủ và đồng bằng sông Po trù phú, miền Bắc là đầu tàu kinh tế của nước Ý. Đây là nơi đặt tổng hành dinh của thời trang Milan, kênh đào Venice thơ mộng và "Thung lũng Động cơ" Motor Valley – quê hương của Ferrari, Lamborghini, Pagani và Ducati.',
    highlight: 'Trung tâm tài chính, thiết kế công nghiệp và siêu xe thế giới.',
  },
  {
    id: 'center',
    name: 'Trung Ý (Centro Italia)',
    subtitle: 'Cái nôi Phục Hưng & Trái tim La Mã',
    cities: ['Rome', 'Florence', 'Pisa', 'Siena', 'Vatican'],
    description:
      'Những ngọn đồi thoai thoải phủ đầy vườn nho Chianti và hàng cây bách Tuscany là phông nền cho lịch sử vĩ đại nhất nhân loại. Từ đấu trường Colosseum ở Rome đến mái vòm Duomo ở Florence, Trung Ý lưu giữ linh hồn nghệ thuật và quyền lực cổ đại.',
    highlight: 'Kho tàng kiến trúc, hội họa và ngôn ngữ Ý chuẩn mực.',
  },
  {
    id: 'south',
    name: 'Nam Ý (Sud Italia)',
    subtitle: 'Nắng gió Địa Trung Hải & Ẩm thực nguyên bản',
    cities: ['Naples', 'Amalfi Coast', 'Pompeii', 'Bari', 'Lecce'],
    description:
      'Sống động, nồng hậu và tràn đầy ánh nắng, miền Nam nước Ý quyến rũ du khách bởi những vách đá ngoạn mục dọc bờ biển Amalfi, hương chanh vàng rực rỡ và thành phố cảng Naples – nơi chiếc bánh Pizza đầu tiên ra đời.',
    highlight: 'Nét đẹp phóng khoáng, âm nhạc dân gian và ẩm thực đường phố huyền thoại.',
  },
  {
    id: 'islands',
    name: 'Hai Hòn Đảo Lớn (Isole)',
    subtitle: 'Sicily & Sardinia – Giao lộ văn minh cổ đại',
    cities: ['Palermo', 'Catania', 'Taormina', 'Cagliari'],
    description:
      'Sicily – hòn đảo lớn nhất Địa Trung Hải dưới bóng núi lửa Etna – là nơi giao thoa kỳ diệu của văn hóa Hy Lạp, La Mã, Ả Rập và Norman. Trong khi đó, Sardinia nổi tiếng với bờ biển ngọc lam và những tháp đá cổ đại Nuraghe bí ẩn.',
    highlight: 'Thiên đường biển đảo, núi lửa Etna và lịch sử đa văn hóa.',
  },
];

export const HISTORY_TIMELINE: TimelineEra[] = [
  {
    id: 'ancient-rome',
    period: '753 TCN – 27 TCN',
    title: 'Từ Vương quốc đến Cộng hòa La Mã',
    description:
      'Theo truyền thuyết, hai anh em Romulus và Remus sáng lập thành Rome bên bờ sông Tiber năm 753 TCN. Từ một thị trấn nhỏ, Cộng hòa La Mã vươn lên xây dựng hệ thống luật pháp, viện nguyên lão và mạng lưới đường sá nối liền khắp châu Âu.',
  },
  {
    id: 'roman-empire',
    period: '27 TCN – 476 SCN',
    title: 'Đế chế La Mã Huy hoàng (Pax Romana)',
    description:
      'Dưới thời Hoàng đế Augustus, La Mã bước vào kỷ nguyên hòa bình và thịnh vượng. Người La Mã sáng tạo ra bê tông thủy lực, cầu dẫn nước Aqueduct, Đấu trường Colosseum và để lại di sản ngôn ngữ Latin – gốc rễ của tiếng Ý, Pháp, Tây Ban Nha ngày nay.',
  },
  {
    id: 'renaissance',
    period: 'Thế kỷ XIV – XVI',
    title: 'Thời kỳ Phục Hưng (Il Rinascimento)',
    description:
      'Khởi nguồn từ Florence dưới sự bảo trợ của gia tộc Medici, Phục Hưng đánh thức nhân loại khỏi đêm trường Trung Cổ. Leonardo da Vinci, Michelangelo, Raphael và Galileo Galilei đã tái định nghĩa hội họa, kiến trúc, giải phẫu và khoa học hiện đại.',
  },
  {
    id: 'unification',
    period: '1861',
    title: 'Thống nhất nước Ý (Il Risorgimento)',
    description:
      'Sau nhiều thế kỷ chia cắt thành các thành bang và vương quốc, phong trào Risorgimento dưới sự dẫn dắt của Giuseppe Garibaldi và Thủ tướng Cavour đã hợp nhất bán đảo thành Vương quốc Ý thống nhất năm 1861.',
  },
  {
    id: 'modern-italy',
    period: '1946 – Nay',
    title: 'Cộng hòa Ý & Kỳ tích Kinh tế',
    description:
      'Trở thành nước Cộng hòa năm 1946 và là thành viên sáng lập Liên minh châu Âu, nước Ý vươn mình thành cường quốc công nghiệp G7 nổi danh toàn cầu với thương hiệu "Made in Italy": từ thời trang cao cấp, thiết kế nội thất đến siêu xe và hàng không vũ trụ.',
  },
];

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: 'caesar',
    name: 'Julius Caesar',
    era: '100 – 44 TCN',
    role: 'Thống soái & Nhà cải cách La Mã',
    contribution:
      'Mở rộng biên giới La Mã tới vùng Gaul, cải cách lịch (tiền thân lịch Dương ngày nay) và đặt nền móng cho sự ra đời của Đế chế La Mã.',
  },
  {
    id: 'augustus',
    name: 'Hoàng đế Augustus',
    era: '63 TCN – 14 SCN',
    role: 'Hoàng đế đầu tiên của Đế chế La Mã',
    contribution:
      'Khởi đầu 200 năm thịnh trị Pax Romana, biến Rome từ thành phố gạch thành kinh đô bằng đá cẩm thạch tráng lệ.',
  },
  {
    id: 'dante',
    name: 'Dante Alighieri',
    era: '1265 – 1321',
    role: 'Đại thi hào & "Cha đẻ tiếng Ý"',
    contribution:
      'Tác phẩm bất hủ "Thần khúc" (Divina Commedia) viết bằng phương ngữ Tuscany đã chuẩn hóa và đặt nền móng cho ngôn ngữ Ý hiện đại.',
  },
  {
    id: 'marco-polo',
    name: 'Marco Polo',
    era: '1254 – 1324',
    role: 'Nhà thám hiểm Venice',
    contribution:
      'Hành trình 24 năm dọc Con đường Tơ lụa tới châu Á mở ra cầu nối tri thức, thương mại và bản đồ học giữa Đông và Tây.',
  },
  {
    id: 'garibaldi',
    name: 'Giuseppe Garibaldi',
    era: '1807 – 1882',
    role: 'Anh hùng Thống nhất nước Ý',
    contribution:
      'Dẫn đầu đội quân "Áo đỏ" (Camicie Rosse) giải phóng miền Nam Ý, góp phần quyết định vào sự ra đời của quốc gia Ý thống nhất.',
  },
];
