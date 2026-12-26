export interface ImageSourceMeta {
  file: string;
  label: string;
  author: string;
  license: string;
  sourceUrl: string;
}

export const IMAGE_SOURCES: Record<string, ImageSourceMeta> = {
  'hero-italy.jpg': {
    file: 'hero-italy.jpg',
    label: 'Quảng trường La Mã (Roman Forum), Rome',
    author: 'Wolfgang Moroder',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Foro_Romano_Musei_Capitolini_Roma.jpg',
  },
  'history-rome.jpg': {
    file: 'history-rome.jpg',
    label: 'Đấu trường La Mã Colosseum, Rome',
    author: 'FeaturedPics',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg',
  },
  'culture-venice.jpg': {
    file: 'culture-venice.jpg',
    label: 'Thuyền Gondola hoàng hôn tại Venice',
    author: 'Edmund F. Arras',
    license: 'Public domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Gondolas_at_sunset_-_DPLA_-_53de94213bbe78e8dab496509838da62.jpg',
  },
  'food-pizza.jpg': {
    file: 'food-pizza.jpg',
    label: 'Pizza Napoli nướng lò củi',
    author: 'Bex Walton',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Neapolitan_pizza_at_Trappica_(48701940197).jpg',
  },
  'food-pasta-single.jpg': {
    file: 'food-pasta-single.jpg',
    label: 'Pasta Tagliatelle al ragù',
    author: 'Ivan Vighetto',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Tagliatelle_al_rag%C3%B9_(image_modified).jpg',
  },
  'food-lasagna.jpg': {
    file: 'food-lasagna.jpg',
    label: 'Bánh Lasagna truyền thống',
    author: 'jules / stonesoup',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lasagne_-_stonesoup.jpg',
  },
  'food-risotto.jpg': {
    file: 'food-risotto.jpg',
    label: 'Cơm Ý Risotto',
    author: 'Luca Nebuloni',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Risotto_with_speck_and_goat_cheese_(6101067436).jpg',
  },
  'food-gelato.jpg': {
    file: 'food-gelato.jpg',
    label: 'Kem Gelato thủ công Ý',
    author: 'EquipmentAndConcepts',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Delicious_Gelato_on_display.jpg',
  },
  'food-tiramisu.jpg': {
    file: 'food-tiramisu.jpg',
    label: 'Bánh Tiramisu',
    author: 'Raffaele Diomede',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Tiramisu_-_Raffaele_Diomede.jpg',
  },
  'food-espresso.jpg': {
    file: 'food-espresso.jpg',
    label: 'Cà phê Espresso tại Ventimiglia, Ý',
    author: 'Lemone',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg',
  },
  'landmark-florence.jpg': {
    file: 'landmark-florence.jpg',
    label: 'Toàn cảnh Florence từ Piazzale Michelangelo',
    author: 'Giorgio Galeotti',
    license: 'CC BY 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Firenze_-_Piazzale_Michelangelo,_Firenze,_Italy_-_April_6,_2015_02.jpg',
  },
  'landmark-amalfi.jpg': {
    file: 'landmark-amalfi.jpg',
    label: 'Bờ biển Amalfi (Amalfi Coast)',
    author: 'Bruno Rijsman',
    license: 'CC BY-SA 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Amalfi_Coast_(Italy,_October_2020)_-_75_(50558355441).jpg',
  },
  'landmark-pisa.jpg': {
    file: 'landmark-pisa.jpg',
    label: 'Tháp nghiêng Pisa',
    author: 'Arne Müseler',
    license: 'CC BY-SA 3.0 de',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Italy_-_Pisa_-_Leaning_Tower.jpg',
  },
  'landmark-vatican.jpg': {
    file: 'landmark-vatican.jpg',
    label: 'Vương cung Thánh đường Thánh Peter, Vatican',
    author: 'Alvesgaspar',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg',
  },
  'supercar-ferrari.jpg': {
    file: 'supercar-ferrari.jpg',
    label: 'Siêu xe Ferrari LaFerrari',
    author: 'Axion23',
    license: 'CC BY 2.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:LaFerrari_in_Beverly_Hills_(14563979888).jpg',
  },
  'supercar-lambo.jpg': {
    file: 'supercar-lambo.jpg',
    label: 'Siêu xe Lamborghini Aventador S',
    author: 'Calreyn88',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Lamborghini_Aventador_S_(44554).jpg',
  },
  'supercar-pagani.jpg': {
    file: 'supercar-pagani.jpg',
    label: 'Hypercar Pagani Huayra',
    author: 'Matti Blume',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Pagani,_GIMS_2019,_Le_Grand-Saconnex_(GIMS0023).jpg',
  },
  'supercar-maserati.jpg': {
    file: 'supercar-maserati.jpg',
    label: 'Siêu xe Maserati MC20',
    author: 'Alexander Migl',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Maserati_MC20_IAA_2021_1X7A0087.jpg',
  },
  'supercar-alfa.jpg': {
    file: 'supercar-alfa.jpg',
    label: 'Xe thể thao Alfa Romeo Giulia',
    author: 'Johannes Maximilian',
    license: 'GFDL 1.2',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Alfa_952_26.06.19_JM_(1)_(cropped).jpg',
  },
  'supercar-ducati.jpg': {
    file: 'supercar-ducati.jpg',
    label: 'Mô tô Ducati Panigale V4',
    author: 'Matti Blume',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Ducati_Panigale_V4_-_Tuning_World_Bodensee_2018,_Friedrichshafen_(OW1A0484).jpg',
  },
  'fashion-milan.jpg': {
    file: 'fashion-milan.jpg',
    label: 'Thương xá Galleria Vittorio Emanuele II, Milan',
    author: 'Marco Pagani',
    license: 'CC BY 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Galleria_Milano_(179532365).jpeg',
  },
  'science-renaissance.jpg': {
    file: 'science-renaissance.jpg',
    label: 'Chân dung Galileo Galilei (Justus Sustermans, 1636)',
    author: 'Justus Sustermans',
    license: 'Public domain',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Galileo_Galilei_(1564-1642)_RMG_BHC2700.tiff',
  },
};

export function getImageSource(
  imagePath: string
): ImageSourceMeta | undefined {
  const fileName = imagePath.split('/').pop() ?? '';
  return IMAGE_SOURCES[fileName];
}
