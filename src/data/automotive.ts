import { assetUrl } from '../lib/assets';
import type { AutomotiveBrand } from '../types/italy';

export const AUTOMOTIVE_BRANDS: AutomotiveBrand[] = [
  {
    id: 'ferrari',
    name: 'Ferrari',
    category: 'Supercar',
    founded: '1939 (Auto Avio Costruzioni) / 1947 (Ferrari)',
    headquarters: 'Maranello, Emilia-Romagna',
    founder: 'Enzo Ferrari',
    tagline: 'Ngựa Chồm Maranello – Linh hồn của tốc độ & Công thức 1',
    philosophy:
      '"Khí động học dành cho những ai không biết chế tạo động cơ" — Enzo Ferrari luôn đặt trái tim động cơ và vinh quang đường đua lên hàng đầu, coi mỗi chiếc xe thương mại là cầu nối nuôi dưỡng đam mê đua xe thuần khiết.',
    history:
      'Bắt đầu từ đội đua Scuderia Ferrari năm 1929 và chiếc Ferrari 125 S năm 1947, Enzo Ferrari đã biến màu đỏ Rosso Corsa cùng biểu tượng Ngựa Chồm (Cavallino Rampante) thành chuẩn mực tối thượng của siêu xe. Ferrari là đội đua duy nhất tham dự trọn vẹn mọi mùa giải Công thức 1 từ năm 1950 đến nay.',
    famousModels: [
      '250 GTO (1962)',
      'F40 (1987)',
      'Enzo Ferrari (2002)',
      'LaFerrari (2013)',
      'SF90 Stradale & 12Cilindri',
    ],
    signatureTech: [
      'Động cơ V12 hút khí tự nhiên vòng tua cao đến 9.500 vòng/phút',
      'Hộp số ly hợp kép F1 chuyển số trong mili-giây',
      'Hệ thống kiểm soát góc trượt Side Slip Control & công nghệ Hybrid F1',
    ],
    globalImpact:
      'Định hình khái niệm "siêu xe thể thao thuần chủng", phổ cập công nghệ lẫy chuyển số trên vô-lăng và khí động học từ đường đua F1 ra xe thương mại.',
    accentColor: '#CD212A',
    image: assetUrl('images/supercar-ferrari.jpg'),
    stats: {
      topSpeed: '350+ km/h',
      power: '830–1.000 mã lực',
      acceleration: '0–100 km/h: 2,5 giây',
      heritageScore: 99,
      engineeringScore: 97,
      designScore: 98,
    },
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini',
    category: 'Supercar',
    founded: '1963',
    headquarters: 'Sant’Agata Bolognese',
    founder: 'Ferruccio Lamborghini',
    tagline: 'Bò Tót Nổi Loạn – Táo bạo, góc cạnh & không thỏa hiệp',
    philosophy:
      'Ra đời từ khát khao tạo ra chiếc xe GT hoàn hảo hơn những gì đối thủ đang có, Lamborghini đại diện cho sự phá cách cực đoan: thiết kế lấy cảm hứng từ máy bay chiến đấu tàng hình, cửa mở cắt kéo và tiếng gầm V12 đầy uy lực.',
    history:
      'Từng là nhà sản xuất máy kéo nông nghiệp thành công, Ferruccio Lamborghini quyết định tự mở hãng siêu xe năm 1963 sau cuộc tranh luận lịch sử với Enzo Ferrari. Chỉ 3 năm sau, chiếc Lamborghini Miura (1966) ra mắt với bố cục động cơ đặt giữa, khai sinh khái niệm "Supercar" hiện đại cho toàn thế giới.',
    famousModels: [
      'Miura (1966)',
      'Countach (1974)',
      'Diablo & Murciélago',
      'Aventador SVJ',
      'Revuelto (V12 Hybrid)',
    ],
    signatureTech: [
      'Khung gầm nguyên khối sợi carbon rèn Forged Composites',
      'Khí động học chủ động ALA (Aerodinamica Lamborghini Attiva)',
      'Hệ dẫn động 4 bánh toàn thời gian kết hợp đánh lái bánh sau',
    ],
    globalImpact:
      'Đặt nền móng cho bố cục siêu xe động cơ đặt giữa (Mid-engine) từ mẫu Miura và cách mạng hóa ngôn ngữ thiết kế hình khối sắc lẹm.',
    accentColor: '#EAB308',
    image: assetUrl('images/supercar-lambo.jpg'),
    stats: {
      topSpeed: '350+ km/h',
      power: '1.015 mã lực (Revuelto)',
      acceleration: '0–100 km/h: 2,5 giây',
      heritageScore: 94,
      engineeringScore: 96,
      designScore: 99,
    },
  },
  {
    id: 'pagani',
    name: 'Pagani',
    category: 'Hypercar',
    founded: '1992',
    headquarters: 'San Cesario sul Panaro, Modena',
    founder: 'Horacio Pagani',
    tagline: 'Hypercar thủ công như kiệt tác nghệ thuật Phục Hưng',
    philosophy:
      'Horacio Pagani chịu ảnh hưởng sâu sắc từ câu nói của Leonardo da Vinci: "Nghệ thuật và Khoa học phải bước đi cùng nhau". Mỗi chiếc Pagani không chỉ là cỗ máy tốc độ mà là một tác phẩm điêu khắc cơ khí tỉ mỉ tới từng con ốc titan khắc logo.',
    history:
      'Sau nhiều năm phụ trách vật liệu composite tại Lamborghini, kỹ sư gốc Argentina Horacio Pagani thành lập hãng riêng tại Modena. Chiếc Zonda C12 năm 1999 lập tức gây chấn động giới sưu tầm nhờ thân vỏ sợi carbon lộ thiên và nội thất bọc da – nhôm phay tinh xảo như đồng hồ Thụy Sĩ.',
    famousModels: [
      'Zonda C12 & Zonda R',
      'Huayra (Thần Gió)',
      'Huayra Imola',
      'Utopia (2022)',
    ],
    signatureTech: [
      'Vật liệu độc quyền Carbo-Titanium HP62 G2 siêu nhẹ siêu cứng',
      '4 cánh gió khí động học chủ động điều chỉnh độc lập theo từng góc cua',
      'Hệ thống ống xả titan Inconel trọng lượng siêu nhẹ cho âm thanh giao hưởng',
    ],
    globalImpact:
      'Đưa phân khúc Hypercar chế tác thủ công số lượng cực giới hạn lên tầm nghệ thuật sưu tầm, tiên phong ứng dụng vật liệu composite lai titan.',
    accentColor: '#94A3B8',
    image: assetUrl('images/supercar-pagani.jpg'),
    stats: {
      topSpeed: '370+ km/h',
      power: '852–864 mã lực',
      acceleration: '0–100 km/h: 2,8 giây',
      heritageScore: 90,
      engineeringScore: 99,
      designScore: 100,
    },
  },
  {
    id: 'maserati',
    name: 'Maserati',
    category: 'GT & Sport',
    founded: '1914',
    headquarters: 'Modena, Emilia-Romagna',
    founder: 'Anh em nhà Maserati (Alfieri, Ettore, Ernesto)',
    tagline: 'Cây Đinh Ba Quý Tộc – Thanh lịch đường trường & âm thanh trầm ấm',
    philosophy:
      'Kết hợp sự thoải mái thượng lưu của dòng xe Grand Tourer đường dài với trái tim xe đua đầy kiêu hãnh. Biểu tượng cây đinh ba lấy cảm hứng từ tượng thần biển Neptune tại quảng trường Bologna.',
    history:
      'Thành lập năm 1914 tại Bologna trước khi dời về Modena, Maserati gặt hái vô số chiến thắng ở giải đua Targa Florio, Indianapolis 500 và từng giúp Juan Manuel Fangio vô địch Công thức 1 năm 1957 trên chiếc 250F huyền thoại.',
    famousModels: [
      '250F (1954)',
      '3500 GT',
      'Quattroporte',
      'GranTurismo',
      'MC20 (Động cơ Nettuno)',
    ],
    signatureTech: [
      'Động cơ V6 Nettuno tăng áp kép ứng dụng buồng đốt phụ tiền cháy từ F1',
      'Khung monocoque sợi carbon phát triển cùng Dallara',
      'Hệ thống âm thanh ống xả điều chỉnh van biến thiên đặc trưng',
    ],
    globalImpact:
      'Khai sinh phân khúc sedan thể thao hạng sang với mẫu Quattroporte (1963) và truyền bá nghệ thuật chế tạo xe Gran Turismo thanh lịch.',
    accentColor: '#38BDF8',
    image: assetUrl('images/supercar-maserati.jpg'),
    stats: {
      topSpeed: '325 km/h',
      power: '630 mã lực (MC20)',
      acceleration: '0–100 km/h: 2,9 giây',
      heritageScore: 96,
      engineeringScore: 93,
      designScore: 95,
    },
  },
  {
    id: 'alfa-romeo',
    name: 'Alfa Romeo',
    category: 'GT & Sport',
    founded: '1910',
    headquarters: 'Milan / Turin',
    founder: 'Nicola Romeo & Alexandre Darracq',
    tagline: 'Cuore Sportivo – Trái tim thể thao nơi khởi nguồn huyền thoại Ý',
    philosophy:
      '"Bạn chưa thực sự là người mê xe cho đến khi từng sở hữu một chiếc Alfa Romeo" — thương hiệu mang đậm cảm xúc lái thuần túy, lưới tản nhiệt hình khiên Trilobo và tinh thần đua xe đại chúng.',
    history:
      'Là cái nôi rèn giũa tài năng cho chính Enzo Ferrari khi ông còn là tay đua và quản lý đội đua của hãng. Alfa Romeo đã giành chức vô địch Công thức 1 đầu tiên trong lịch sử (1950) với chiếc Alfetta 158 và nổi tiếng với biểu tượng cỏ bốn lá Quadrifoglio may mắn.',
    famousModels: [
      'Alfetta 158 (1950)',
      '33 Stradale (1967)',
      'Spider Duetto',
      'Giulia Quadrifoglio',
      '33 Stradale thế hệ mới',
    ],
    signatureTech: [
      'Phân bổ trọng lượng cân bằng hoàn hảo 50:50 trên khung gầm Giorgio',
      'Trục truyền động bằng sợi carbon giảm khối lượng quay',
      'Hệ thống phanh điện tử tích hợp IBS và bộ chia gió trước chủ động',
    ],
    globalImpact:
      'Nhà vô địch F1 đầu tiên của nhân loại (1950) và bệ phóng cho nhiều nhà thiết kế huyền thoại Ý như Pininfarina, Bertone, Zagato.',
    accentColor: '#EF4444',
    image: assetUrl('images/supercar-alfa.jpg'),
    stats: {
      topSpeed: '333 km/h',
      power: '520–620 mã lực',
      acceleration: '0–100 km/h: 3,3 giây',
      heritageScore: 98,
      engineeringScore: 91,
      designScore: 96,
    },
  },
  {
    id: 'ducati',
    name: 'Ducati',
    category: 'Motorcycle',
    founded: '1926 (linh kiện radio) / 1946 (xe máy)',
    headquarters: 'Borgo Panigale, Bologna',
    founder: 'Anh em nhà Ducati (Antonio, Adriano, Bruno, Marcello)',
    tagline: '"Ferrari trên hai bánh xe" – Đỉnh cao mô tô thể thao thế giới',
    philosophy:
      'Mỗi chiếc mô tô Ducati là sự kết hợp của trọng lượng siêu nhẹ, khung sườn sắc bén và cơ cấu phân phối khí Desmodromic độc nhất vô nhị giúp động cơ đạt vòng tua cực đại mà không bao giờ bị trễ xupap.',
    history:
      'Khởi đầu năm 1926 với việc sản xuất tụ điện và thiết bị vô tuyến, Ducati chuyển sang sản xuất động cơ gắn xe đạp Cucciolo sau Thế chiến II rồi vươn mình thành đế chế thống trị đường đua MotoGP và WorldSBK.',
    famousModels: [
      '916 (1994 – Tượng đài thiết kế)',
      'Monster (Khai sinh dòng Naked Bike hiện đại)',
      'Panigale V4 R',
      'Streetfighter V4',
      'Multistrada V4',
    ],
    signatureTech: [
      'Hệ thống van Desmodromic đóng mở cưỡng bức bằng cam cơ khí không dùng lò xo',
      'Động cơ V4 Desmosedici Stradale trục khuỷu quay ngược như xe MotoGP',
      'Cánh gió khí động học hai tầng tạo lực ép xuống mặt đường ở tốc độ cao',
    ],
    globalImpact:
      'Định nghĩa lại thẩm mỹ mô tô thể thao thế kỷ XXI và thống trị nhiều mùa giải MotoGP liên tiếp nhờ công nghệ khí động học tiên phong.',
    accentColor: '#DC2626',
    image: assetUrl('images/supercar-ducati.jpg'),
    stats: {
      topSpeed: '310+ km/h',
      power: '215–240 mã lực / 172 kg',
      acceleration: '0–100 km/h: 2,7 giây',
      heritageScore: 95,
      engineeringScore: 98,
      designScore: 97,
    },
  },
];
