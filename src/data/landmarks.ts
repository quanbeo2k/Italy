import { assetUrl } from '../lib/assets';
import type { ItalyLocation, LandmarkItem } from '../types/italy';

export const ITALY_MAP_LOCATIONS: ItalyLocation[] = [
  {
    id: 'rome',
    name: 'Rome (Roma)',
    region: 'Lazio • Trung Ý',
    lat: 41.8902,
    lng: 12.4922,
    tagline: 'Thành phố Vĩnh hằng & Đấu trường Colosseum',
    summary:
      'Thủ đô nước Ý, nơi lưu giữ Đấu trường La Mã Colosseum, đền Pantheon và đài phun nước Trevi.',
    image: assetUrl('images/history-rome.jpg'),
    targetSection: 'landmarks',
    tourStopId: 'stop-rome',
  },
  {
    id: 'vatican',
    name: 'Thành quốc Vatican',
    region: 'Nằm trong lòng Rome',
    lat: 41.9022,
    lng: 12.4539,
    tagline: 'Quốc gia nhỏ nhất thế giới & Vương cung Thánh đường Thánh Peter',
    summary:
      'Trung tâm Công giáo toàn cầu với Nhà nguyện Sistine và tuyệt tác mái vòm của Michelangelo.',
    image: assetUrl('images/landmark-vatican.jpg'),
    targetSection: 'landmarks',
    tourStopId: 'stop-vatican',
  },
  {
    id: 'venice',
    name: 'Venice (Venezia)',
    region: 'Veneto • Bắc Ý',
    lat: 45.4408,
    lng: 12.3155,
    tagline: 'Thành phố trên mặt nước với hơn 400 cây cầu',
    summary:
      'Kênh đào Grand Canal uốn lượn, quảng trường San Marco và những con thuyền Gondola lãng mạn.',
    image: assetUrl('images/culture-venice.jpg'),
    targetSection: 'landmarks',
    tourStopId: 'stop-venice',
  },
  {
    id: 'florence',
    name: 'Florence (Firenze)',
    region: 'Tuscany • Trung Ý',
    lat: 43.7696,
    lng: 11.2558,
    tagline: 'Cái nôi của thời kỳ Phục Hưng',
    summary:
      'Nhà thờ Duomo Santa Maria del Fiore, Bảo tàng Uffizi và cây cầu cổ Ponte Vecchio.',
    image: assetUrl('images/landmark-florence.jpg'),
    targetSection: 'landmarks',
    tourStopId: 'stop-florence',
  },
  {
    id: 'milan',
    name: 'Milan (Milano)',
    region: 'Lombardy • Bắc Ý',
    lat: 45.4642,
    lng: 9.19,
    tagline: 'Kinh đô Thời trang & Thiết kế toàn cầu',
    summary:
      'Nhà thờ Duomo Milan bằng đá cẩm thạch trắng, Galleria Vittorio Emanuele II và Tuần lễ Thời trang Milan.',
    image: assetUrl('images/fashion-milan.jpg'),
    targetSection: 'fashion',
    tourStopId: 'stop-milan-fashion',
  },
  {
    id: 'pisa',
    name: 'Pisa',
    region: 'Tuscany • Trung Ý',
    lat: 43.723,
    lng: 10.3966,
    tagline: 'Tháp nghiêng Pisa & Quảng trường Kỳ tích',
    summary:
      'Công trình tháp chuông nổi tiếng nghiêng gần 4 độ suốt hơn 800 năm mà vẫn đứng vững.',
    image: assetUrl('images/landmark-pisa.jpg'),
    targetSection: 'landmarks',
    tourStopId: 'stop-pisa',
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    region: 'Campania • Nam Ý',
    lat: 40.6333,
    lng: 14.6029,
    tagline: 'Bờ biển đẹp nhất Địa Trung Hải',
    summary:
      'Những ngôi làng rực rỡ sắc màu như Positano cheo leo trên vách đá hướng ra làn nước ngọc lam.',
    image: assetUrl('images/landmark-amalfi.jpg'),
    targetSection: 'landmarks',
    tourStopId: 'stop-amalfi',
  },
  {
    id: 'naples',
    name: 'Naples (Napoli)',
    region: 'Campania • Nam Ý',
    lat: 40.8518,
    lng: 14.2681,
    tagline: 'Quê hương của Pizza Napoli & Núi lửa Vesuvius',
    summary:
      'Thành phố cảng sôi động phía Nam, cái nôi của Pizza Margherita và cửa ngõ đến thành cổ Pompeii.',
    image: assetUrl('images/food-pizza.jpg'),
    targetSection: 'cuisine',
    tourStopId: 'stop-cuisine',
  },
  {
    id: 'maranello',
    name: 'Maranello & Modena',
    region: 'Emilia-Romagna • Motor Valley',
    lat: 44.5326,
    lng: 10.864,
    tagline: 'Thủ phủ Siêu xe Ý (Ferrari, Lamborghini, Pagani, Maserati)',
    summary:
      'Vùng đất huyền thoại nơi tiếng gầm động cơ V12 hòa quyện cùng nghệ thuật chế tác cơ khí đỉnh cao.',
    image: assetUrl('images/supercar-ferrari.jpg'),
    targetSection: 'supercars',
    tourStopId: 'stop-supercars',
  },
  {
    id: 'bologna',
    name: 'Bologna',
    region: 'Emilia-Romagna • Bắc Ý',
    lat: 44.4949,
    lng: 11.3426,
    tagline: 'Đại học cổ nhất phương Tây (1088) & Quê hương Ducati',
    summary:
      'Thành phố tri thức với mái vòm hành lang dài 62 km, sốt Bolognese và hãng mô tô Ducati lừng danh.',
    image: assetUrl('images/science-renaissance.jpg'),
    targetSection: 'science',
    tourStopId: 'stop-science',
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'colosseum',
    name: 'Rome & Đấu trường Colosseum',
    city: 'Rome (Lazio)',
    coordinatesLabel: '41.8902° N, 12.4922° E',
    mapLocationId: 'rome',
    image: assetUrl('images/history-rome.jpg'),
    history:
      'Khởi công năm 72 SCN dưới triều Hoàng đế Vespasian và khánh thành năm 80 SCN, Colosseum là đấu trường lớn nhất từng được Đế chế La Mã xây dựng với sức chứa hơn 50.000 khán giả. Nơi đây từng diễn ra những trận đấu giác đấu và lễ hội hoành tráng kéo dài 100 ngày.',
    highlights: [
      'Hệ thống 80 cổng vòm thông minh giúp 50.000 người thoát ra chỉ trong 15 phút.',
      'Mạng lưới hầm ngầm Hypogeum bên dưới sàn đấu từng có thang máy ròng rọc đưa sư tử lên sân.',
    ],
    funFact:
      'Colosseum được bình chọn là một trong 7 Kỳ quan Thế giới Mới và là biểu tượng bất diệt của thành phố Rome.',
  },
  {
    id: 'venice-canals',
    name: 'Venice & Những Con Kênh Đào',
    city: 'Venice (Veneto)',
    coordinatesLabel: '45.4408° N, 12.3155° E',
    mapLocationId: 'venice',
    image: assetUrl('images/culture-venice.jpg'),
    history:
      'Được xây dựng từ thế kỷ V trên 118 hòn đảo nhỏ giữa đầm phá Venice, thành phố nổi lên nhờ hàng triệu cọc gỗ thông và gỗ sồi đóng sâu xuống lớp bùn sét — loại gỗ này khi ngâm trong nước mặn không khí lại hóa cứng như đá theo thời gian. Venice từng là Cộng hòa Hàng hải giàu có bậc nhất châu Âu.',
    highlights: [
      'Kênh Grand Canal dài 3,8 km uốn hình chữ S qua trung tâm thành phố.',
      'Hơn 150 con kênh và hơn 400 cây cầu nối liền các khu phố không bóng dáng xe hơi.',
    ],
    funFact:
      'Thuyền Gondola truyền thống dài đúng 11 mét, được đóng thủ công từ 8 loại gỗ khác nhau và hơi lệch sang một bên để cân bằng với người chèo lái.',
  },
  {
    id: 'florence-renaissance',
    name: 'Florence & Nghệ thuật Phục Hưng',
    city: 'Florence (Tuscany)',
    coordinatesLabel: '43.7696° N, 11.2558° E',
    mapLocationId: 'florence',
    image: assetUrl('images/landmark-florence.jpg'),
    history:
      'Florence chính là nơi ánh bình minh Phục Hưng ló rạng vào thế kỷ XV. Trung tâm thành phố nổi bật với mái vòm gạch nung khổng lồ của Nhà thờ Duomo do Filippo Brunelleschi thiết kế — một kỳ tích kỹ thuật không cần giàn giáo chống đỡ ở trung tâm.',
    highlights: [
      'Bảo tàng Uffizi lưu giữ kiệt tác "Sự ra đời của thần Vệ Nữ" của Botticelli.',
      'Cầu Ponte Vecchio bắc qua sông Arno với những tiệm kim hoàn rực rỡ từ năm 1593.',
    ],
    funFact:
      'Hội chứng Stendhal — trạng thái tim đập nhanh và choáng ngợp trước cái đẹp nghệ thuật — được đặt tên lần đầu sau chuyến thăm Florence của nhà văn Pháp Stendhal.',
  },
  {
    id: 'milan-fashion',
    name: 'Milan & Kinh đô Thời trang',
    city: 'Milan (Lombardy)',
    coordinatesLabel: '45.4642° N, 9.1900° E',
    mapLocationId: 'milan',
    image: assetUrl('images/fashion-milan.jpg'),
    history:
      'Milan là giao điểm giữa lịch sử trung cổ và nhịp sống hiện đại bậc nhất nước Ý. Quảng trường trung tâm tỏa sáng với Nhà thờ Duomo di Milano gồm 3.400 bức tượng đá cẩm thạch mất gần 600 năm hoàn thiện, nằm ngay cạnh thương xá kính vòm Galleria Vittorio Emanuele II xây từ năm 1865.',
    highlights: [
      'Khu "Tứ giác Thời trang" Quadrilatero della Moda quy tụ những nhà mốt xa xỉ nhất hành tinh.',
      'Tu viện Santa Maria delle Grazie lưu giữ bức bích họa "Bữa ăn tối cuối cùng" của Leonardo da Vinci.',
    ],
    funFact:
      'Du khách đến Galleria Vittorio Emanuele II có truyền thống xoay gót chân 3 vòng trên hình khảm chú bò tót ở sàn đá để cầu may mắn.',
  },
  {
    id: 'pisa-tower',
    name: 'Pisa & Tháp Nghiêng Huyền Thoại',
    city: 'Pisa (Tuscany)',
    coordinatesLabel: '43.7230° N, 10.3966° E',
    mapLocationId: 'pisa',
    image: assetUrl('images/landmark-pisa.jpg'),
    history:
      'Khởi công năm 1173 như tháp chuông của Nhà thờ Pisa, công trình bắt đầu nghiêng ngay khi xây đến tầng thứ 3 do nền đất sét và cát mềm. Thay vì phá bỏ, các kiến trúc sư đã điều chỉnh độ cao các tầng trên cong nhẹ ngược lại, tạo nên dáng đứng độc nhất vô nhị kéo dài 200 năm xây dựng.',
    highlights: [
      'Cao 56 mét với gần 294 bậc thang xoắn ốc bên trong lòng tháp.',
      'Từng là nơi Galileo Galilei thực hiện thí nghiệm thả hai quả cầu nặng nhẹ chứng minh gia tốc rơi tự do.',
    ],
    funFact:
      'Nhờ dự án gia cố địa kỹ thuật cuối thế kỷ XX, độ nghiêng của tháp đã được ổn định ở mức 3,97 độ, giúp tháp an toàn thêm ít nhất 300 năm.',
  },
  {
    id: 'amalfi-coast',
    name: 'Bờ biển Amalfi (Amalfi Coast)',
    city: 'Amalfi & Positano (Campania)',
    coordinatesLabel: '40.6333° N, 14.6029° E',
    mapLocationId: 'amalfi',
    image: assetUrl('images/landmark-amalfi.jpg'),
    history:
      'Trải dài 50 km dọc bán đảo Sorrento phía Nam Naples, Amalfi từng là một Cộng hòa Hàng hải hùng mạnh vào thế kỷ X–XI, nơi bộ luật hàng hải Tabula Amalphitana ra đời. Ngày nay, những ngôi làng pastel bám dọc vách đá dựng đứng hướng ra biển Tyrrhenian là điểm nghỉ dưỡng mơ ước toàn cầu.',
    highlights: [
      'Cung đường ven biển SS163 uốn lượn ngoạn mục giữa núi đá và đại dương xanh ngọc.',
      'Đặc sản chanh khổng lồ Sfusato Amalfitano dùng pha chế rượu Limoncello thơm mát.',
    ],
    funFact:
      'Toàn bộ dải bờ biển Amalfi được UNESCO công nhận là Di sản Thế giới nhờ sự hòa quyện hoàn hảo giữa địa hình hiểm trở và bàn tay kiến tạo của con người.',
  },
  {
    id: 'vatican-city',
    name: 'Thành quốc Vatican',
    city: 'Vatican (trong lòng Rome)',
    coordinatesLabel: '41.9022° N, 12.4539° E',
    mapLocationId: 'vatican',
    image: assetUrl('images/landmark-vatican.jpg'),
    history:
      'Với diện tích chỉ 0,49 km² và dân số khoảng 800 người, Vatican là quốc gia có chủ quyền nhỏ nhất thế giới về cả diện tích lẫn dân số. Được thành lập theo Hiệp ước Lateran năm 1929, nơi đây cất giữ một trong những bộ sưu tập nghệ thuật và thư tịch cổ quý giá nhất nhân loại.',
    highlights: [
      'Vương cung Thánh đường Thánh Peter với mái vòm vĩ đại do Michelangelo thiết kế.',
      'Trần Nhà nguyện Sistine với bức bích họa "Sự sáng tạo Adam" huyền thoại.',
    ],
    funFact:
      'Đội Cận vệ Thụy Sĩ bảo vệ Giáo hoàng được thành lập từ năm 1506, mặc bộ quân phục truyền thống màu xanh, vàng và đỏ mang đậm dấu ấn Phục Hưng.',
  },
];
