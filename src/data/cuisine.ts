import { assetUrl } from '../lib/assets';
import type { DishItem } from '../types/italy';

export const CUISINE_DISHES: DishItem[] = [
  {
    id: 'pizza-napoli',
    name: 'Pizza Napoli',
    origin: 'Naples (Napoli), vùng Campania',
    image: assetUrl('images/food-pizza.jpg'),
    ingredients: [
      'Bột mì ủ men tự nhiên 24–48 giờ',
      'Cà chua San Marzano vùng núi lửa Vesuvius',
      'Phô mai Mozzarella di Bufala tươi',
      'Lá húng quế tươi & dầu ô liu nguyên chất',
    ],
    story:
      'Năm 1889, đầu bếp Raffaele Esposito tại Naples đã nướng chiếc bánh mang ba màu quốc kỳ Ý — đỏ của cà chua, trắng của mozzarella và xanh của lá húng quế — để dâng lên Hoàng hậu Margherita. Nướng trong lò củi 485°C chỉ đúng 60–90 giây, Pizza Napoli có phần viền phồng rộp chấm cháy nhẹ nhưng ruột mềm dẻo thơm lừng.',
    didYouKnow:
      'Nghệ thuật xoay bột và nướng bánh "Pizzaiuolo" của người Naples đã được UNESCO công nhận là Di sản Văn hóa Phi vật thể của Nhân loại vào năm 2017.',
  },
  {
    id: 'pasta',
    name: 'Pasta',
    origin: 'Toàn nước Ý (hơn 350 hình dáng khác nhau)',
    image: assetUrl('images/food-pasta-single.jpg'),
    ingredients: [
      'Bột lúa mì cứng Semolina',
      'Trứng gà tươi (với pasta vùng Bắc Ý)',
      'Sốt cà chua, Pesto Genovese hoặc Ragù Bolognese',
      'Phô mai Parmigiano Reggiano ủ lâu năm',
    ],
    story:
      'Với người Ý, Pasta không đơn thuần là mì sợi mà là cả một bộ môn kiến trúc thu nhỏ: mỗi hình dáng pasta sinh ra để "ôm trọn" một loại sốt riêng biệt. Sợi Spaghetti mảnh hợp với sốt dầu ô liu nhẹ, ống Rigatoni gân nổi giữ sốt thịt hầm đậm đà, còn nơ Farfalle lại hợp sốt kem nhẹ.',
    didYouKnow:
      'Người Ý nấu pasta theo chuẩn "Al dente" — sợi mì chín tới nhưng vẫn giữ độ dai nhẹ ở lõi khi cắn vào, giúp tiêu hóa tốt hơn và giữ chỉ số đường huyết thấp.',
  },
  {
    id: 'lasagna',
    name: 'Lasagna',
    origin: 'Bologna, vùng Emilia-Romagna',
    image: assetUrl('images/food-lasagna.jpg'),
    ingredients: [
      'Lá mì phẳng tươi (thường pha rau chân vịt xanh)',
      'Sốt thịt bò hầm chậm Ragù alla Bolognese',
      'Sốt kem béo Béchamel',
      'Phô mai Parmigiano Reggiano nướng vàng',
    ],
    story:
      'Là một trong những món pasta lâu đời nhất thế giới với dấu tích từ thời La Mã cổ đại ("Laganum"), Lasagna alla Bolognese là biểu tượng của bữa cơm sum họp gia đình Ý ngày Chủ nhật. Từng lớp lá mì mềm, sốt thịt ninh suốt 4 tiếng và lớp béchamel béo ngậy đan xen rồi nướng xém cạnh tạo nên hương vị ấm áp khó quên.',
    didYouKnow:
      'Tại Bologna, công thức Lasagna chuẩn truyền thống được Phòng Thương mại địa phương lưu giữ chính thức để bảo vệ hương vị nguyên bản.',
  },
  {
    id: 'risotto',
    name: 'Risotto',
    origin: 'Milan & Đồng bằng sông Po (Bắc Ý)',
    image: assetUrl('images/food-risotto.jpg'),
    ingredients: [
      'Gạo hạt tròn giàu tinh bột (Arborio hoặc Carnaroli)',
      'Nước dùng hầm nóng chan từng muôi',
      'Rượu vang trắng khô & hành tím',
      'Nhụy hoa nghệ tây (với Risotto alla Milanese) & bơ',
    ],
    story:
      'Nếu miền Nam tự hào về pasta thì đồng bằng sông Po ở miền Bắc là vương quốc của cơm Ý Risotto. Khác với cơm châu Á nấu chín bằng cách đậy nắp, Risotto đòi hỏi đầu bếp đứng bên bếp khuấy đều tay suốt 18 phút, chan từng muôi nước dùng nóng để hạt gạo tiết ra tinh bột tự nhiên, tạo độ sánh mượt như kem mà lõi hạt vẫn dẻo bùi.',
    didYouKnow:
      'Món Risotto alla Milanese màu vàng óng được truyền miệng rằng ra đời năm 1574 khi một thợ phụ làm kính màu tại Nhà thờ Milan lén pha nhụy hoa nghệ tây vào cơm cưới để tạo sắc vàng rực rỡ.',
  },
  {
    id: 'gelato',
    name: 'Gelato',
    origin: 'Florence, thời kỳ Phục Hưng',
    image: assetUrl('images/food-gelato.jpg'),
    ingredients: [
      'Sữa tươi nguyên kem (tỷ lệ kem béo ít hơn kem Mỹ)',
      'Hạt dẻ cười Bronte (Sicily), phỉ Piedmont hoặc trái cây theo mùa',
      'Đường mía tự nhiên, không chất tạo bọt',
    ],
    story:
      'Kiến trúc sư tài hoa Bernardo Buontalenti tại Florence thế kỷ XVI được xem là cha đẻ của Gelato hiện đại khi ông phục vụ món kem lạnh làm từ sữa, mật ong và lòng đỏ trứng tại bữa tiệc của gia tộc Medici. Gelato được đánh chậm nên chứa rất ít không khí (20–30%), phục vụ ở nhiệt độ ấm hơn kem thường để vị giác cảm nhận trọn vẹn hương vị đậm đặc.',
    didYouKnow:
      'Mẹo chọn Gelato chuẩn thủ công tại Ý: hãy tránh những khay kem chất cao như núi có màu neon chói mắt; Gelato thật được đựng trong khay inox có nắp hoặc bề mặt phẳng với màu sắc tự nhiên dịu nhẹ.',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    origin: 'Treviso, vùng Veneto',
    image: assetUrl('images/food-tiramisu.jpg'),
    ingredients: [
      'Bánh quy Savoiardi (Ladyfingers)',
      'Cà phê Espresso đậm đặc mới pha',
      'Phô mai Mascarpone tươi mịn',
      'Lòng đỏ trứng gà, đường & bột cacao nguyên chất',
    ],
    story:
      'Trong tiếng Ý, "Tirami sù" có nghĩa là "Hãy nâng tôi lên" hay "Làm tôi phấn chấn lên". Ra đời vào thập niên 1960–1970 tại nhà hàng Le Beccherie ở Treviso, món bánh này kết hợp năng lượng tỉnh táo của cà phê Espresso với vị béo thanh thoát của Mascarpone, trở thành món tráng miệng nổi tiếng nhất nước Ý trên toàn cầu.',
    didYouKnow:
      'Công thức Tiramisu nguyên bản tại Treviso ban đầu không hề dùng rượu mạnh mà chỉ dùng cà phê Espresso nguyên chất để trẻ em và người lớn đều có thể thưởng thức.',
  },
  {
    id: 'espresso',
    name: 'Espresso & Văn hóa Cà phê Ý',
    origin: 'Turin & Milan (cuối thế kỷ XIX)',
    image: assetUrl('images/food-espresso.jpg'),
    ingredients: [
      'Hạt cà phê rang vừa đến đậm kiểu Ý',
      'Nước tinh khiết nén ở áp suất 9 bar, nhiệt độ ~90°C',
      'Lớp bọt vàng nâu mịn màng gọi là "Crema"',
    ],
    story:
      'Dù không trồng cây cà phê, người Ý lại phát minh ra máy pha Espresso hiện đại (Angelo Moriondo tại Turin năm 1884, sau được Luigi Bezzera và Achille Gaggia hoàn thiện). Ở Ý, người ta uống Espresso đứng ngay tại quầy bar chỉ trong 2 phút ("al banco") — vừa nhấp một ngụm đậm đà, vừa trò chuyện tin tức buổi sáng cùng người pha chế Barista.',
    didYouKnow:
      'Một quy tắc bất thành văn thú vị: người Ý gần như chỉ uống Cappuccino vào buổi sáng (trước 11 giờ trưa); gọi Cappuccino ngay sau bữa tối sẽ khiến chủ quán biết ngay bạn là khách du lịch!',
  },
];
