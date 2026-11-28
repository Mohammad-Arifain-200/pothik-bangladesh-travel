export interface LatLngPoint {
  lat: number;
  lng: number;
  label: string;
}

export const HUB_COORDINATES: Record<string, LatLngPoint> = {
  Dhaka: { lat: 23.8103, lng: 90.4125, label: 'Dhaka Hub (Motijheel / Gabtoli)' },
  Gazipur: { lat: 23.9999, lng: 90.4203, label: 'Gazipur Transit Hub' },
  Narayanganj: { lat: 23.6238, lng: 90.5, label: 'Narayanganj Hub' },
  Chattogram: { lat: 22.3569, lng: 91.7832, label: 'Chattogram Base Hub' },
  "Cox's Bazar": { lat: 21.4272, lng: 92.0058, label: "Cox's Bazar Terminal" },
  Bandarban: { lat: 22.1953, lng: 92.2184, label: 'Bandarban Bus Station' },
  Rangamati: { lat: 22.7324, lng: 92.2985, label: 'Rangamati Reserve Bazar' },
  Khagrachari: { lat: 23.1193, lng: 91.9847, label: 'Khagrachari Town Hub' },
  Cumilla: { lat: 23.4607, lng: 91.1809, label: 'Cumilla Kotbari Hub' },
  Sylhet: { lat: 24.8949, lng: 91.8687, label: 'Sylhet Kadamtali Hub' },
  Moulvibazar: { lat: 24.4829, lng: 91.7774, label: 'Moulvibazar / Sreemangal Hub' },
  Sunamganj: { lat: 25.0658, lng: 91.395, label: 'Sunamganj Town Ghat' },
  Rajshahi: { lat: 24.3745, lng: 88.6042, label: 'Rajshahi City Hub' },
  Bogura: { lat: 24.8465, lng: 89.3773, label: 'Bogura Satmatha Hub' },
  Khulna: { lat: 22.8456, lng: 89.5403, label: 'Khulna Royal Mor Hub' },
  Bagerhat: { lat: 22.6516, lng: 89.7859, label: 'Bagerhat Town Hub' },
  Kushtia: { lat: 23.9013, lng: 89.1205, label: 'Kushtia Majampur Hub' },
  Barishal: { lat: 22.701, lng: 90.3535, label: 'Barishal Launch Terminal' },
  Patuakhali: { lat: 22.3596, lng: 90.3296, label: 'Patuakhali Bus Stand' },
  Rangpur: { lat: 25.7439, lng: 89.2752, label: 'Rangpur Kamarpara Hub' },
  Dinajpur: { lat: 25.6279, lng: 88.6332, label: 'Dinajpur Town Hub' },
  Panchagarh: { lat: 26.3411, lng: 88.5542, label: 'Panchagarh Town Hub' },
  Mymensingh: { lat: 24.7471, lng: 90.4203, label: 'Mymensingh Town Hub' },
  Netrokona: { lat: 24.8703, lng: 90.7279, label: 'Netrokona Town Hub' },
};

export const PLACE_COORDINATES: Record<string, [number, number]> = {
  // Dhaka Division (13)
  'lalbagh-fort': [23.7189, 90.3882],
  'ahsan-manzil': [23.7086, 90.406],
  hatirjheel: [23.7495, 90.4086],
  'ramna-park': [23.7376, 90.4017],
  'national-parliament-house': [23.7623, 90.3786],
  'curzon-hall': [23.7266, 90.4013],
  'panam-city': [23.6448, 90.6001],
  sonargaon: [23.6462, 90.5988],
  'bhawal-national-park': [24.0956, 90.4061],
  'nuhash-palli': [24.1604, 90.3912],
  'national-martyrs-memorial': [23.9114, 90.2547],
  'nikli-haor': [24.319, 90.9355],
  'mawa-padma-river-view': [23.4659, 90.2647],

  // Chattogram Division (19)
  'coxs-bazar-sea-beach': [21.4272, 91.9701],
  'saint-martin-island': [20.6274, 92.3233],
  himchari: [21.3516, 92.0247],
  'inani-beach': [21.2279, 92.0472],
  'marine-drive': [21.3102, 92.0365],
  'patenga-beach': [22.2356, 91.7918],
  'foys-lake': [22.3694, 91.7945],
  'chandranath-hill': [22.6331, 91.6811],
  'guliakhali-beach': [22.6075, 91.6305],
  'sajek-valley': [23.3818, 92.2938],
  'kaptai-lake': [22.5015, 92.2266],
  'shuvolong-waterfall': [22.7126, 92.2512],
  nilgiri: [21.9154, 92.3247],
  'boga-lake': [21.9794, 92.4694],
  'nafakhum-waterfall': [21.7204, 92.5482],
  'alutila-cave': [23.0913, 91.9508],
  'shalban-vihara': [23.4258, 91.1376],
  'mainamati-war-cemetery': [23.4706, 91.1243],
  'dharmasagar-dighi': [23.4607, 91.1782],

  // Sylhet Division (15)
  jaflong: [25.1631, 92.0176],
  'ratargul-swamp-forest': [25.0124, 91.9285],
  bichanakandi: [25.1695, 91.8832],
  lalakhal: [25.1072, 92.1763],
  'bholaganj-sada-pathor': [25.1769, 91.7495],
  'malnichhara-tea-garden': [24.9372, 91.8748],
  'shahjalal-mazar': [24.9012, 91.8698],
  'sreemangal-tea-garden': [24.3065, 91.7296],
  'lawachara-national-park': [24.3316, 91.7876],
  'madhabkunda-waterfall': [24.6401, 92.2233],
  'baikka-beel': [24.3547, 91.6946],
  'tanguar-haor': [25.1466, 91.0746],
  'jadukata-river': [25.1744, 91.2248],
  'shimul-garden': [25.1704, 91.2165],
  'hakaluki-haor': [24.6468, 92.0496],

  // Rajshahi Division (12)
  'varendra-research-museum': [24.3652, 88.5919],
  'padma-river-t-badh': [24.3612, 88.5794],
  'puthia-temple-complex': [24.3646, 88.8364],
  'bagha-mosque': [24.1928, 88.8371],
  mahasthangarh: [24.9606, 89.3426],
  'paharpur-buddhist-vihara': [25.031, 88.9765],
  'kusumba-mosque': [24.7568, 88.6852],
  'uttara-ganabhaban': [24.4328, 88.9781],
  'chalan-beel': [24.4426, 89.2054],
  'choto-sona-mosque': [24.8226, 88.1462],
  'tahkhana-complex': [24.8195, 88.1424],
  'rabindra-kachharibari': [24.1695, 89.5897],

  // Khulna Division (12)
  sundarbans: [22.0218, 89.5284],
  karamjal: [22.4282, 89.5898],
  'hiron-point': [21.7972, 89.4614],
  'dublar-char': [21.7418, 89.5564],
  'sixty-dome-mosque': [22.6746, 89.7419],
  'khan-jahan-ali-mazar': [22.6584, 89.7561],
  'rupsha-bridge': [22.7796, 89.5858],
  'shaheed-hadis-park': [22.8159, 89.5679],
  'shilaidaha-kuthibari': [23.9194, 89.2225],
  'lalon-shah-mazar': [23.8992, 89.1522],
  'michael-madhusudan-dutta-house': [22.8386, 89.1045],
  'mosque-city-of-bagerhat': [22.6709, 89.7485],

  // Barishal Division (10)
  'kuakata-sea-beach': [21.8162, 90.1235],
  'fatrar-char': [21.8458, 90.0642],
  'sonar-char': [21.8473, 90.4785],
  'lebukhali-bridge': [22.4631, 90.3358],
  'durga-sagar': [22.7654, 90.2896],
  'guthia-mosque': [22.7689, 90.2512],
  'floating-guava-market': [22.7358, 90.1419],
  '30-godown': [22.6904, 90.3698],
  'lakutia-zamindar-bari': [22.7385, 90.3125],
  'payra-river': [22.3885, 90.2642],

  // Rangpur Division (10)
  'kantajew-temple': [25.7924, 88.6708],
  'ramsagar-national-park': [25.5529, 88.6223],
  'nayabad-mosque': [25.7885, 88.6531],
  'tajhat-palace': [25.7364, 89.2812],
  'teesta-barrage': [26.1749, 89.0484],
  'chilmari-river-port': [25.5453, 89.6872],
  shopnopuri: [25.4981, 89.0352],
  'nilphamari-railway-station': [25.9325, 88.8562],
  'banglabandha-zero-point': [26.6397, 88.3526],
  tetulia: [26.4932, 88.3489],

  // Mymensingh Division (10)
  'shashi-lodge': [24.7562, 90.4024],
  'alexander-castle': [24.7568, 90.4061],
  'bau-mymensingh': [24.7244, 90.4372],
  'muktagacha-zamindar-bari': [24.7647, 90.2591],
  'gajni-leisure-centre': [25.2421, 90.0684],
  'madhutila-eco-park': [25.2286, 90.1932],
  birishiri: [25.1257, 90.6694],
  'china-matir-pahar': [25.1462, 90.6485],
  'durgapur-netrokona': [25.1275, 90.6682],
  'netrokona-haor-region': [24.7824, 91.0285],
};

export function getRoutePoints(slug: string, departureCity: string) {
  const start = HUB_COORDINATES[departureCity] || HUB_COORDINATES.Dhaka;
  const destCoords = PLACE_COORDINATES[slug] || [23.8103, 90.4125];
  return {
    start,
    end: {
      lat: destCoords[0],
      lng: destCoords[1],
    },
  };
}
