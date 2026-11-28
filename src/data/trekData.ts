export type SeasonType = 'winter' | 'monsoon' | 'blossom' | 'summer';

export type PageType = 'home' | 'packages' | 'blogs' | 'about' | 'contact' | 'login';

export interface CategoryItem {
  id: string;
  title: string;
  posterLine1: string;
  posterLine2: string;
  packageCount: number;
  description: string;
  image: string;
  imageClass: string;
  accentGradient: string;
  heroHeading: string;
  heroSubheading: string;
}

export interface TrekPackage {
  id: string;
  slug: string;
  title: string;
  district: string;
  tagline: string;
  description: string;
  image: string;
  imageClass: string;
  price: number;
  duration: string;
  shortDuration: string;
  difficulty: 'Beginner' | 'Moderate' | 'Difficult';
  altitude: string;
  gender: string;
  ageGroup: string;
  category: string;
  departureCities: string[];
  adventureType: 'Trek' | 'Tour';
  audience: string[];
  featured: boolean;
  popularRank: number;
  highlights: string[];
  inclusions: string[];
  itinerary: { time: string; activity: string }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  trek: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Booking' | 'Safety' | 'Gear' | 'Cancellation';
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: 'Guide' | 'Stories' | 'Gear Tips';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  featured: boolean;
  image: string;
  tags: string[];
  callout: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs?: { q: string; a: string }[];
}

export const IMAGES = {
  winter: '/assets/places/sajek-valley.jpg',
  monsoon: '/assets/places/nafakhum-waterfall.jpg',
  spring: '/assets/places/sreemangal-tea-garden.jpg',
  summer: '/assets/places/coxs-bazar-sea-beach.jpg',
  waterfall: '/assets/places/madhabkunda-waterfall.jpg',
  fort: '/assets/places/lalbagh-fort.jpg',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'dhaka-division',
    title: 'Dhaka Division',
    posterLine1: 'DHAKA',
    posterLine2: 'DIVISION',
    packageCount: 13,
    description:
      'Mughal forts, riverfront heritage in Sonargaon & Panam City, Parliament architecture, Nikli Haor, and Padma views.',
    image: '/assets/places/lalbagh-fort.jpg',
    imageClass: 'object-cover object-center brightness-95 saturate-110',
    accentGradient: 'from-slate-900/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Dhaka – Heritage & Riverfront Landmarks',
    heroSubheading:
      'Explore Mughal monuments, Panam City ruins, serene Nikli Haor, and modern architectural icons across Dhaka Division.',
  },
  {
    id: 'chattogram-division',
    title: 'Chattogram Division',
    posterLine1: 'CHATTOGRAM',
    posterLine2: 'DIVISION',
    packageCount: 19,
    description:
      "Cox's Bazar, Saint Martin Coral Island, Sajek clouds, Bandarban peaks & waterfalls, Kaptai Lake, and Cumilla relics.",
    image: '/assets/places/sajek-valley.jpg',
    imageClass: 'object-cover object-center brightness-95 contrast-105',
    accentGradient: 'from-emerald-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Chattogram – Hills, Waterfalls & Coral Shores',
    heroSubheading:
      'From Sajek Valley and Nafakhum Waterfall to Marine Drive, Saint Martin Island, and ancient Shalban Vihara.',
  },
  {
    id: 'sylhet-division',
    title: 'Sylhet Division',
    posterLine1: 'SYLHET',
    posterLine2: 'DIVISION',
    packageCount: 15,
    description:
      'Tanguar Haor houseboats, Ratargul swamp forest, Jaflong, Sada Pathor, Sreemangal tea estates & Madhabkunda.',
    image: '/assets/places/tanguar-haor.jpg',
    imageClass: 'object-cover object-center brightness-95 saturate-120',
    accentGradient: 'from-teal-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Sylhet – Haors, Tea Valleys & Rainforests',
    heroSubheading:
      'Emerald tea gardens, boulder-filled mountain rivers, freshwater swamps, and migrating birds across Sylhet & Sunamganj.',
  },
  {
    id: 'rajshahi-division',
    title: 'Rajshahi Division',
    posterLine1: 'RAJSHAHI',
    posterLine2: 'DIVISION',
    packageCount: 12,
    description:
      'UNESCO Paharpur Buddhist Vihara, ancient Mahasthangarh, Puthia temples, Bagha Mosque, Uttara Ganabhaban & Chalan Beel.',
    image: '/assets/places/paharpur-buddhist-vihara.jpg',
    imageClass: 'object-cover object-center contrast-105',
    accentGradient: 'from-amber-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Rajshahi – Ancient Capitals & Terracotta Art',
    heroSubheading:
      'Walk millennia of Bengal civilization from Pala-era monasteries and terracotta temples to serene Padma banks.',
  },
  {
    id: 'khulna-division',
    title: 'Khulna Division',
    posterLine1: 'KHULNA',
    posterLine2: 'DIVISION',
    packageCount: 12,
    description:
      'World-famous Sundarbans mangrove creeks, UNESCO Sixty Dome Mosque, Shilaidaha Kuthibari & Lalon Shah Mazar.',
    image: '/assets/places/sixty-dome-mosque.jpg',
    imageClass: 'object-cover object-center saturate-115',
    accentGradient: 'from-sky-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Khulna – Mangroves, Mosques & Literary Shrines',
    heroSubheading:
      'Sail deep into the Sundarbans wilderness, admire Bagerhat’s Sultanate mosques, and visit Kushtia’s cultural shrines.',
  },
  {
    id: 'barishal-division',
    title: 'Barishal Division',
    posterLine1: 'BARISHAL',
    posterLine2: 'DIVISION',
    packageCount: 10,
    description:
      'Kuakata Sunrise & Sunset Beach, Jhalokathi Floating Guava Market, Guthia Mosque, Sonar Char & Payra River.',
    image: '/assets/places/kuakata-sea-beach.jpg',
    imageClass: 'object-cover object-center contrast-105',
    accentGradient: 'from-indigo-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Barishal – Floating Markets & Twin-Sun Beaches',
    heroSubheading:
      'Navigate riverine canals lined with guava orchards, tranquil islands, and Bangladesh’s Sagar Kanya coast.',
  },
  {
    id: 'rangpur-division',
    title: 'Rangpur Division',
    posterLine1: 'RANGPUR',
    posterLine2: 'DIVISION',
    packageCount: 10,
    description:
      'Terracotta Kantajew Temple, Tajhat Palace, Ramsagar Lake, Teesta Barrage, Tetulia tea plains & Banglabandha Zero Point.',
    image: '/assets/places/kantajew-temple.jpg',
    imageClass: 'object-cover object-center brightness-95 saturate-110',
    accentGradient: 'from-rose-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Rangpur – Terracotta Jewels & Northern Frontiers',
    heroSubheading:
      'From Dinajpur’s intricate Kantajew Temple to Kanchenjunga views on clear mornings in Tetulia.',
  },
  {
    id: 'mymensingh-division',
    title: 'Mymensingh Division',
    posterLine1: 'MYMENSINGH',
    posterLine2: 'DIVISION',
    packageCount: 10,
    description:
      'Birishiri blue lakes & China Matir Pahar, Shashi Lodge, Alexander Castle, Gajni hills & Netrokona haors.',
    image: '/assets/places/birishiri.jpg',
    imageClass: 'object-cover object-center saturate-120',
    accentGradient: 'from-teal-950/35 via-slate-900/45 to-slate-950/95',
    heroHeading: 'Mymensingh – White Clay Hills & Zamindar Estates',
    heroSubheading:
      'Discover Netrokona’s turquoise ceramic-clay lagoons, Garo hill eco-parks, and grand 19th-century palaces.',
  },
];

const DEFAULT_BD_INCLUSIONS = [
  'Up-down AC / Non-AC coach or train transfer & local transport',
  'Certified Pothik tour guide & local heritage / trail escort',
  'Authentic regional meals & bottled drinking water on tour',
  'Entry permits, boat/jeep coordination & safety kit support',
];

const POTHIK_TOUR_ITINERARY = [
  { time: '07:00 AM', activity: 'Morning departure from divisional hub with breakfast stop' },
  { time: '10:00 AM', activity: 'Arrive at destination & begin guided exploration' },
  { time: '01:30 PM', activity: 'Traditional local regional lunch & midday rest' },
  { time: '03:30 PM', activity: 'Golden-hour photography, boat ride or viewpoint walk' },
  { time: '06:00 PM', activity: 'Evening tea, local crafts stroll & comfortable return transfer' },
];

const POTHIK_TREK_ITINERARY = [
  { time: '10:00 PM', activity: 'Overnight highway coach departure toward base district' },
  { time: '06:30 AM', activity: 'Fresh up, hot local breakfast & permit registration' },
  { time: '08:30 AM', activity: 'Board 4x4 jeep / country boat & start guided trail' },
  { time: '01:00 PM', activity: 'Reach summit, waterfall or lake viewpoint with regional lunch' },
  { time: '07:30 PM', activity: 'Eco-cottage check-in, warm dinner & stargazing' },
];

interface PlaceSeed {
  slug: string;
  title: string;
  district: string;
  category: string;
  tagline: string;
  description: string;
  price: number;
  duration: string;
  shortDuration: string;
  difficulty: 'Beginner' | 'Moderate' | 'Difficult';
  altitude: string;
  adventureType: 'Trek' | 'Tour';
  departures: string[];
  featured?: boolean;
  highlights: string[];
}

const PLACE_SEEDS: PlaceSeed[] = [
  // ================= 1. DHAKA DIVISION (13) =================
  {
    slug: 'lalbagh-fort',
    title: 'Lalbagh Fort',
    district: 'Dhaka',
    category: 'Dhaka Division',
    tagline: '17th-century Mughal fortress complex beside the Buriganga River.',
    description:
      'Constructed in 1678 under Prince Muhammad Azam and Shaista Khan, Lalbagh Fort preserves the Diwan-i-Aam, Tomb of Bibi Pari, and lush Mughal garden terraces in Old Dhaka.',
    price: 1250,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Urban Heritage',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    featured: true,
    highlights: [
      'Explore the marble Tomb of Bibi Pari & Mughal bathhouse',
      'Walk manicured brick-lined garden water channels',
      'Browse Mughal artifacts inside the fort museum',
    ],
  },
  {
    slug: 'ahsan-manzil',
    title: 'Ahsan Manzil',
    district: 'Dhaka',
    category: 'Dhaka Division',
    tagline: 'Iconic Pink Palace of the Dhaka Nawabs overlooking the Buriganga.',
    description:
      'Standing proudly at Kumartoli along the Buriganga riverfront, Ahsan Manzil showcases grand Indo-Saracenic domes, sweeping staircases, and 23 preserved Nawab museum galleries.',
    price: 1250,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Riverfront',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    highlights: [
      'Admire the famous rose-pink facade & central octagonal dome',
      'Walk the historic ballroom & Durbar Hall collections',
      'Combine with Sadarghat riverfront views',
    ],
  },
  {
    slug: 'hatirjheel',
    title: 'Hatirjheel',
    district: 'Dhaka',
    category: 'Dhaka Division',
    tagline: 'Scenic urban lakefront promenade, curved bridges & evening water taxis.',
    description:
      'Dhaka’s vibrant central waterfront connects Gulshan, Rampura, and Karwan Bazar with illuminated arch bridges, amphitheater steps, and breezy water-taxi rides.',
    price: 950,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Urban Lake',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    highlights: [
      'Evening water-taxi cruise across the illuminated lake',
      'Stroll pedestrian walkways & signature arch bridges',
      'Sunset skyline views from Hatirjheel Amphitheater',
    ],
  },
  {
    slug: 'ramna-park',
    title: 'Ramna Park',
    district: 'Dhaka',
    category: 'Dhaka Division',
    tagline: 'Historic lush botanical park & cultural heart of Dhaka.',
    description:
      'Spanning over 68 acres in central Dhaka, Ramna Park shelters rare century-old banyan trees, tranquil lakes, walking trails, and the famous Ramna Batamul.',
    price: 850,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Green Sanctuary',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    highlights: [
      'Walk beneath century-old shade trees & flowering avenues',
      'Visit historic Ramna Batamul & central lake bridge',
      'Peaceful morning birdwatching in the city center',
    ],
  },
  {
    slug: 'national-parliament-house',
    title: 'National Parliament House',
    district: 'Dhaka',
    category: 'Dhaka Division',
    tagline: 'Louis Kahn’s monumental modernist concrete & water masterpiece.',
    description:
      'Designed by architect Louis I. Kahn in Sher-e-Bangla Nagar, Jatiya Sangsad Bhaban is celebrated worldwide for its geometric cutouts, reflection pools, and South Plaza lawns.',
    price: 990,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Civic Landmark',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    highlights: [
      'Marvel at iconic geometric circles & triangles over Crescent Lake',
      'Sunset walk along South Plaza & Manik Mia Avenue',
      'Architecture photography of Bangladesh’s most celebrated building',
    ],
  },
  {
    slug: 'curzon-hall',
    title: 'Curzon Hall',
    district: 'Dhaka',
    category: 'Dhaka Division',
    tagline: 'Red-brick Indo-Saracenic architectural jewel of Dhaka University.',
    description:
      'Built in 1904 with delicate arches, chhatri domes, and deep red terracotta brickwork, Curzon Hall houses the Faculty of Science amid tranquil botanical gardens.',
    price: 950,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Heritage Campus',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    highlights: [
      'Photograph red-brick Mughal-European fusion arches',
      'Explore the lush botanical garden & lily pond',
      'Walk neighboring Shaheed Minar & Dhaka University campus',
    ],
  },
  {
    slug: 'panam-city',
    title: 'Panam City',
    district: 'Narayanganj',
    category: 'Dhaka Division',
    tagline: 'Atmospheric lost merchant street of 52 colonial-era mansions.',
    description:
      'Once a flourishing cotton-trading hub of ancient Sonargaon, Panam Nagar’s single curved lane is lined with ornate 19th-century zamindar mansions weathered in moss and history.',
    price: 1550,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Heritage Street',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Narayanganj'],
    highlights: [
      'Walk the intact colonial streetscape of 52 historic buildings',
      'Admire carved stucco pillars, arches & inner courtyards',
      'Visit nearby Goaldi Mosque & Sonargaon Museum',
    ],
  },
  {
    slug: 'sonargaon',
    title: 'Sonargaon',
    district: 'Narayanganj',
    category: 'Dhaka Division',
    tagline: 'Medieval capital of Bengal featuring Folk Arts Museum & Sardarbari.',
    description:
      'Home to the restored Boro Sardar Bari palace and Bangladesh Folk Arts & Crafts Foundation, Sonargaon preserves terracotta craft, Jamdani weaving heritage, and tranquil moat gardens.',
    price: 1550,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Historic Capital',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Narayanganj'],
    highlights: [
      'Tour the exquisitely restored Boro Sardar Bari mansion',
      'Explore traditional Nakshi Kantha, Jamdani & brass craft galleries',
      'Boat ride across scenic Sonargaon palace moats',
    ],
  },
  {
    slug: 'bhawal-national-park',
    title: 'Bhawal National Park',
    district: 'Gazipur',
    category: 'Dhaka Division',
    tagline: 'Sprawling Sal forest trails & tranquil picnic lakes near Dhaka.',
    description:
      'Just north of Dhaka in Gazipur, Bhawal National Park offers 5,000 hectares of fragrant Sal woodland, quiet lakes, watchtowers, and refreshing forest walking paths.',
    price: 1450,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Sal Forest',
    adventureType: 'Trek',
    departures: ['Dhaka', 'Gazipur'],
    highlights: [
      'Easy shaded nature walk through tall Sal tree canopies',
      'Pedal boating on tranquil forest lakes',
      'Spot peacocks, deer enclosures & woodland birds',
    ],
  },
  {
    slug: 'nuhash-palli',
    title: 'Nuhash Palli',
    district: 'Gazipur',
    category: 'Dhaka Division',
    tagline: 'Serene botanical retreat & literary garden founded by Humayun Ahmed.',
    description:
      'Nestled in Pirujali village, Gazipur, Nuhash Palli features 250+ medicinal plant species, Brishti Bilash rain-watching pavilion, treehouses, and stone sculptures.',
    price: 1750,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Botanical Estate',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Gazipur'],
    highlights: [
      'Walk the peaceful literary gardens & bamboo groves',
      'Visit Brishti Bilash, treehouse & Dighi Leelavati pond',
      'See unique outdoor sculptures across tranquil lawns',
    ],
  },
  {
    slug: 'national-martyrs-memorial',
    title: "National Martyrs' Memorial",
    district: 'Savar, Dhaka',
    category: 'Dhaka Division',
    tagline: 'Towering 150-ft triangular concrete tribute to 1971 Liberation War heroes.',
    description:
      'Designed by Syed Mainul Hossain in Savar, Jatiya Smriti Soudho rises in seven solemn triangular planes surrounded by reflecting pools and serene memorial gardens.',
    price: 1150,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: '150 ft Spire',
    adventureType: 'Tour',
    departures: ['Dhaka'],
    highlights: [
      'Experience the dramatic symmetry of the seven triangular concrete towers',
      'Reflect beside manicured gardens & artificial lake bridges',
      'Learn Liberation War history in the ceremonial complex',
    ],
  },
  {
    slug: 'nikli-haor',
    title: 'Nikli Haor',
    district: 'Kishoreganj',
    category: 'Dhaka Division',
    tagline: 'Endless monsoon water horizon & iconic Al-Amin road across wetlands.',
    description:
      'Only a few hours from Dhaka, Nikli Haor transforms during monsoon into a shimmering inland sea dotted with koroch groves, wooden country boats, and floating villages.',
    price: 2250,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Wetland Basin',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Kishoreganj'],
    highlights: [
      'Engine boat cruise across vast open haor waters to Chhatirchar swamp',
      'Freshly caught haor fish lunch & riverside tea',
      'Walk the scenic submersible embankment road at sunset',
    ],
  },
  {
    slug: 'mawa-padma-river-view',
    title: 'Mawa Padma River View',
    district: 'Munshiganj',
    category: 'Dhaka Division',
    tagline: 'Mighty Padma Bridge panoramas & fresh ilish culinary riverfront.',
    description:
      'Enjoy sweeping sunset vistas of the grand Padma Multipurpose Bridge from Mawa Ferry Ghat, coupled with riverboat cruises and freshly fried Padma hilsa.',
    price: 1750,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'River Delta',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Munshiganj'],
    highlights: [
      'Golden sunset views framing the 6.15 km Padma Bridge',
      'Traditional Padma ilish & bhorta lunch at Mawa ghat',
      'Breezy speedboat or country boat ride on the river',
    ],
  },

  // ================= 2. CHATTOGRAM DIVISION (19) =================
  {
    slug: 'coxs-bazar-sea-beach',
    title: "Cox's Bazar Sea Beach",
    district: "Cox's Bazar",
    category: 'Chattogram Division',
    tagline: 'World’s longest unbroken natural sandy sea beach along Bay of Bengal.',
    description:
      'Stretching 120 km along golden sands from Laboni and Sugandha to Kolatoli, Cox’s Bazar offers rolling surf, vibrant coastal markets, and unforgettable Bay of Bengal sunsets.',
    price: 5490,
    duration: '3 Days',
    shortDuration: '3D',
    difficulty: 'Beginner',
    altitude: 'Coastal',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Chattogram'],
    highlights: [
      'Walk golden sands from Laboni to Sugandha & Kolatoli Beach',
      'Explore Burmese Market & Buddhist monasteries',
      'Watch dramatic golden sunsets over the Bay of Bengal',
    ],
  },
  {
    slug: 'saint-martin-island',
    title: 'Saint Martin Island',
    district: "Cox's Bazar",
    category: 'Chattogram Division',
    tagline: 'Bangladesh’s only coral island with crystal turquoise waters & Chhera Dwip.',
    description:
      'Known locally as Narikel Jinjira, Saint Martin Island sits at the southernmost tip of Bangladesh—famed for coral reefs, coconut groves, starry nights, and Chhera Dwip.',
    price: 6890,
    duration: '3 Days',
    shortDuration: '3D',
    difficulty: 'Beginner',
    altitude: 'Coral Island',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Chattogram'],
    highlights: [
      'Cycle along turquoise coral shorelines & coconut palms',
      'Boat excursion to secluded Chhera Dwip reef',
      'Fresh coastal seafood BBQ under starry island skies',
    ],
  },
  {
    slug: 'himchari',
    title: 'Himchari',
    district: "Cox's Bazar",
    category: 'Chattogram Division',
    tagline: 'Lush coastal hill cliffs overlooking the Bay of Bengal & forest waterfall.',
    description:
      'Located 12 km south of Cox’s Bazar along Marine Drive, Himchari National Park blends steep coastal hills, panoramic ocean viewpoints, and a refreshing forest cascade.',
    price: 3490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: '350 ft Cliffs',
    adventureType: 'Trek',
    departures: ['Chattogram', "Cox's Bazar", 'Dhaka'],
    highlights: [
      'Climb Himchari hill stairs for sweeping ocean panoramas',
      'Visit Himchari forest waterfall & coastal trails',
      'Stop along iconic Marine Drive cliffs',
    ],
  },
  {
    slug: 'inani-beach',
    title: 'Inani Beach',
    district: "Cox's Bazar",
    category: 'Chattogram Division',
    tagline: 'Peaceful coral-boulder coastline south of Cox’s Bazar.',
    description:
      'Famous for its striking dark-green coral stones exposed at low tide and calm translucent waves, Inani offers a tranquil escape along Marine Drive.',
    price: 3690,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Coastal Reef',
    adventureType: 'Tour',
    departures: ['Chattogram', "Cox's Bazar", 'Dhaka'],
    highlights: [
      'Walk among natural volcanic & coral boulders at low tide',
      'Clear shallow surf ideal for beach photography',
      'Combine seamlessly with Patuartek & Marine Drive',
    ],
  },
  {
    slug: 'marine-drive',
    title: 'Marine Drive',
    district: "Cox's Bazar",
    category: 'Chattogram Division',
    tagline: '80-km scenic coastal highway wedged between green hills and open sea.',
    description:
      'Stretching from Cox’s Bazar to Teknaf, Marine Drive is one of South Asia’s most breathtaking coastal drives—featuring open-jeep rides past sampan boats, cliffs, and golden beaches.',
    price: 3790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Coastal Highway',
    adventureType: 'Tour',
    departures: ['Chattogram', "Cox's Bazar", 'Dhaka'],
    highlights: [
      'Open-roof Chander Gari cruise beside crashing waves',
      'Photo stops at Patuartek, Shamlapur & Teknaf hills',
      'Sunset seafood snacks along quiet coastal cafes',
    ],
  },
  {
    slug: 'patenga-beach',
    title: 'Patenga Beach',
    district: 'Chattogram',
    category: 'Chattogram Division',
    tagline: 'Breezy Karnaphuli River mouth & Bay of Bengal breakwater in Chattogram.',
    description:
      'Located near the mouth of the Karnaphuli River, Patenga Beach is Chattogram’s favorite seaside promenade, featuring concrete seawalls, anchored ships, and local street snacks.',
    price: 1550,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Coastal',
    adventureType: 'Tour',
    departures: ['Chattogram'],
    highlights: [
      'Watch cargo ships & sunsets over the Karnaphuli estuary',
      'Stroll the lively Patenga promenade & butterfly park nearby',
      'Try fresh coastal piyaju, crab & masala tea',
    ],
  },
  {
    slug: 'foys-lake',
    title: "Foy's Lake",
    district: 'Chattogram',
    category: 'Chattogram Division',
    tagline: '1924 hilltop reservoir surrounded by forested Chattogram slopes.',
    description:
      'Created in 1924 by the Assam Bengal Railway, Foy’s Lake offers peaceful boat cruises, wooded lakeside hillsides, birdwatching, and family resort views right inside Chattogram.',
    price: 1750,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Urban Hills',
    adventureType: 'Tour',
    departures: ['Chattogram'],
    highlights: [
      'Scenic boat ride across winding emerald lake channels',
      'Explore lush green hills & suspension walkway',
      'Relaxing half-day family escape in Chattogram',
    ],
  },
  {
    slug: 'chandranath-hill',
    title: 'Chandranath Hill',
    district: 'Chattogram',
    category: 'Chattogram Division',
    tagline: 'Sacred 1,020-ft Sitakunda peak overlooking hills and the Bay of Bengal.',
    description:
      'Climb ancient stone stairways and bamboo hill trails to the summit of Chandranath Temple in Sitakunda—rewarded with 360-degree views of misty ridges and distant sea.',
    price: 1950,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Moderate',
    altitude: '1,020 ft',
    adventureType: 'Trek',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Trek up Sitakunda’s most iconic pilgrimage & hiking ridge',
      'See both forested hill ranges and the Bay of Bengal',
      'Pair with Sitakunda Eco Park waterfalls nearby',
    ],
  },
  {
    slug: 'guliakhali-beach',
    title: 'Guliakhali Beach',
    district: 'Chattogram',
    category: 'Chattogram Division',
    tagline: 'Unique green grass-carpeted tidal channels & mangrove sea beach.',
    description:
      'Famous for its velvet green marsh grass crisscrossed by silver tidal creeks and keora mangrove roots, Guliakhali in Sitakunda feels completely unlike any sandy beach.',
    price: 1850,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Tidal Marsh',
    adventureType: 'Tour',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Walk emerald coastal meadows cut by meandering sea creeks',
      'Boat rides through peaceful keora mangrove shores',
      'Golden hour reflections over mudflats & Bay of Bengal',
    ],
  },
  {
    slug: 'sajek-valley',
    title: 'Sajek Valley',
    district: 'Rangamati',
    category: 'Chattogram Division',
    tagline: 'Queen of Hills floating above a sea of clouds at 1,800 ft.',
    description:
      'Perched on the Kasalong mountain range in Baghaichhari, Rangamati, Sajek Valley welcomes visitors to Ruilui Para and Konglak Hill where thick white clouds drift right past wooden cottages.',
    price: 4890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: '1,800 ft',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Chattogram'],
    featured: true,
    highlights: [
      'Cloud-facing wooden cottage stay in Ruilui Para',
      'Sunrise hike up Konglak Para overlooking Mizoram hills',
      'Thrilling 4x4 Chander Gari convoy through mountain bends',
    ],
  },
  {
    slug: 'kaptai-lake',
    title: 'Kaptai Lake',
    district: 'Rangamati',
    category: 'Chattogram Division',
    tagline: 'Bangladesh’s largest man-made lake framed by forested hill islands.',
    description:
      'Covering hundreds of square kilometers of serene emerald bays in Rangamati, Kaptai Lake invites travelers to cruise by wooden boat, kayak, and explore island pagodas.',
    price: 3490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Lake Basin',
    adventureType: 'Tour',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Full-day wooden boat cruise past forested lake islands',
      'Walk the famous Rangamati Hanging Bridge & Rajban Vihara',
      'Enjoy fresh lakeside grilled fish & hill-station sunsets',
    ],
  },
  {
    slug: 'shuvolong-waterfall',
    title: 'Shuvolong Waterfall',
    district: 'Rangamati',
    category: 'Chattogram Division',
    tagline: 'Cliffside cascade reached by dramatic Kaptai Lake canyon boat ride.',
    description:
      'Carved between towering mossy rock cliffs across Kaptai Lake, Shuvolong Waterfall surges brilliantly in monsoon and post-monsoon seasons along the Barkal channel.',
    price: 2390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: '450 ft',
    adventureType: 'Tour',
    departures: ['Chattogram', 'Rangamati'],
    highlights: [
      'Sail between towering rocky gorges on Kaptai Lake',
      'Cool mist beside the cascading cliffside waterfall',
      'Visit hill viewpoints overlooking Barkal channel',
    ],
  },
  {
    slug: 'nilgiri',
    title: 'Nilgiri',
    district: 'Bandarban',
    category: 'Chattogram Division',
    tagline: '2,200-ft cloud resort ridge overlooking endless Bandarban valleys.',
    description:
      'One of the highest road-accessible hill stations in Bangladesh, Nilgiri perches above Chimbuk Ridge where low monsoon and winter clouds wrap around the hilltop helipad.',
    price: 3990,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: '2,200 ft',
    adventureType: 'Tour',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Witness morning clouds rolling beneath Nilgiri helipad',
      'Scenic drive along winding Chimbuk–Thanchi ridge road',
      'Visit Shoilopropat stream & Nilachal sunset viewpoint',
    ],
  },
  {
    slug: 'boga-lake',
    title: 'Boga Lake',
    district: 'Bandarban',
    category: 'Chattogram Division',
    tagline: 'Mystical high-altitude crater lake nestled at 1,246 ft in Ruma.',
    description:
      'Surrounded by misty green ridges and peaceful Bawm hamlets in Ruma, Boga Lake shines deep emerald-blue—serving as the beloved basecamp for Keokradong treks.',
    price: 4490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Moderate',
    altitude: '1,246 ft',
    adventureType: 'Trek',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Lakeside wooden cottage stay & bonfire under clear stars',
      'Short hike up toward Darjeeling Para ridge',
      'Warm Bawm hospitality & local hill cuisine',
    ],
  },
  {
    slug: 'nafakhum-waterfall',
    title: 'Nafakhum Waterfall',
    district: 'Bandarban',
    category: 'Chattogram Division',
    tagline: 'Thunderous stepped cascade deep along the wild Sangu & Remakri valley.',
    description:
      'Often called the Niagara of Bangladesh, Nafakhum sits beyond Thanchi and Remakri—reached via thrilling Sangu River boat rapids and forested stream trails.',
    price: 5990,
    duration: '3 Days',
    shortDuration: '3D',
    difficulty: 'Moderate',
    altitude: '1,450 ft',
    adventureType: 'Trek',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Navigate Sangu River rapids past Raja Pathor & Tindu',
      'Trek through Remakri valley & swim beneath the falls',
      'Stay overnight in scenic Remakri tribal village',
    ],
  },
  {
    slug: 'alutila-cave',
    title: 'Alutila Cave',
    district: 'Khagrachari',
    category: 'Chattogram Division',
    tagline: '100-meter natural subterranean rock cave explored by torchlight.',
    description:
      'Carved naturally through Alutila Hill in Matiranga, Khagrachari, this cool underground stone tunnel with flowing spring water is a favorite stop en route to Sajek Valley.',
    price: 2990,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: '1,000 ft',
    adventureType: 'Trek',
    departures: ['Chattogram', 'Dhaka'],
    highlights: [
      'Walk the mysterious pitch-black rock tunnel with bamboo torches',
      'Enjoy sweeping valley views from Alutila hilltop observatory',
      'Combine with nearby Risang Waterfall & Tareng',
    ],
  },
  {
    slug: 'shalban-vihara',
    title: 'Shalban Vihara',
    district: 'Cumilla',
    category: 'Chattogram Division',
    tagline: '8th-century Buddhist monastery complex of the Deva Dynasty in Mainamati.',
    description:
      'Uncovered in the Lalmai–Mainamati hills of Cumilla, Shalban Vihara features a grand cruciform central stupa surrounded by 115 monastic cells and an adjacent archaeological museum.',
    price: 1590,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Archaeological Site',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Chattogram'],
    highlights: [
      'Explore 115 excavated red-brick monastic rooms & central shrine',
      'View terracotta plaques & bronze statues at Mainamati Museum',
      'Discover ancient Samatata kingdom history',
    ],
  },
  {
    slug: 'mainamati-war-cemetery',
    title: 'Mainamati War Cemetery',
    district: 'Cumilla',
    category: 'Chattogram Division',
    tagline: 'Serene Commonwealth WWII memorial gardens in Cumilla.',
    description:
      'Maintained meticulously by the Commonwealth War Graves Commission, this peaceful hillside lawn in Cumilla honors over 700 Allied soldiers from World War II.',
    price: 1490,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Memorial Garden',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Chattogram'],
    highlights: [
      'Walk tranquil terraced lawns framed by blooming frangipani trees',
      'See the Cross of Sacrifice & historic WWII inscriptions',
      'Peaceful heritage pairing with Shalban Vihara',
    ],
  },
  {
    slug: 'dharmasagar-dighi',
    title: 'Dharmasagar Dighi',
    district: 'Cumilla',
    category: 'Chattogram Division',
    tagline: '15th-century royal reservoir & shaded lakeside promenade in Cumilla city.',
    description:
      'Excavated in 1458 by Maharaja Dharma Manikya of Tripura, Dharmasagar Dighi offers tree-lined walking paths, calm lotus waters, and historic Cumilla town charm.',
    price: 1350,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Historic Reservoir',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Chattogram'],
    highlights: [
      'Breezy evening walk along shaded 15th-century lake banks',
      'Taste famous Cumilla Matri Bhandar Roshmalai nearby',
      'Visit historic Rani Kuthi & town heritage corners',
    ],
  },

  // ================= 3. SYLHET DIVISION (15) =================
  {
    slug: 'jaflong',
    title: 'Jaflong',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Stone-filled Piyain River valley beneath the hanging Dawki Bridge.',
    description:
      'Bordering the Meghalaya hills, Jaflong captivates visitors with colorful river pebbles, crystal-clear streams flowing from Dawki, Sangrampunji Waterfall, and Khasia Punji betel gardens.',
    price: 2790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Foothills',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Views of iconic Dawki Bridge & waterfall cliffs',
      'Walk colorful river boulders along Piyain Zero Point',
      'Cross by boat to Khasia Punji & Sangrampunji Falls',
    ],
  },
  {
    slug: 'ratargul-swamp-forest',
    title: 'Ratargul Swamp Forest',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Rare freshwater submerged forest explored by silent wooden boats.',
    description:
      'Known as the Amazon of Bangladesh, Ratargul in Gowainghat submerges under crystal monsoon waters beneath dense koroch and murta trees, complete with a panoramic watchtower.',
    price: 2390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Freshwater Swamp',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Country boat safari weaving beneath flooded koroch canopies',
      'Climb the 50-ft Watchtower overlooking unbroken green forest',
      'Spot egrets, monkeys & freshwater kingfishers',
    ],
  },
  {
    slug: 'bichanakandi',
    title: 'Bichanakandi',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Crystal Himalayan streams rushing over flat stone beds in Gowainghat.',
    description:
      'Where seven Meghalaya mountain streams converge across natural stone beds, Bichanakandi invites visitors to wade in icy-clear waters framed by soaring green peaks.',
    price: 2690,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Mountain Stream',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Boat ride up the Piyain River flanked by emerald hills',
      'Relax in cool crystal mountain streams over smooth boulders',
      'Panoramic border ridge scenery',
    ],
  },
  {
    slug: 'lalakhal',
    title: 'Lalakhal',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Surreal blue-green waters of the Shari River below Jaintia peaks.',
    description:
      'Tucked in Jaintiapur along the Sylhet–Tamabil highway, Lalakhal stuns travelers with mineral-rich turquoise river bends, tranquil sandbars, and lush roadside tea slopes.',
    price: 2390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Turquoise River',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Cruise along luminous emerald-blue Shari River waters',
      'Visit nearby Jaintia Rajbari ancient megalith stones',
      'Tea breaks overlooking misty frontier hills',
    ],
  },
  {
    slug: 'bholaganj-sada-pathor',
    title: 'Bholaganj Sada Pathor',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Dazzling white river boulders & rushing blue Dhalai currents.',
    description:
      'In Companiganj, Sylhet, endless smooth white stones washed down from Meghalaya form striking natural shoals surrounded by cool, crystal-blue mountain currents.',
    price: 2590,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'River Valley',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      '20-minute scenic boat ride across clear Dhalai River waters',
      'Walk gleaming white boulder banks facing misty blue cliffs',
      'Refreshingly cool stream swimming spots',
    ],
  },
  {
    slug: 'malnichhara-tea-garden',
    title: 'Malnichhara Tea Garden',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Oldest commercial tea estate in the Indian subcontinent (est. 1854).',
    description:
      'Located just minutes from Sylhet city on Airport Road, Malnichhara spans lush rolling tea hills, shaded rubber plantations, and quiet walking paths steeped in colonial history.',
    price: 1390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Tea Hills',
    adventureType: 'Tour',
    departures: ['Sylhet'],
    highlights: [
      'Stroll the oldest tea garden in South Asia founded in 1854',
      'Photograph undulating emerald tea terraces & shade trees',
      'Easy morning escape close to Sylhet town',
    ],
  },
  {
    slug: 'shahjalal-mazar',
    title: 'Shahjalal Mazar',
    district: 'Sylhet',
    category: 'Sylhet Division',
    tagline: 'Sacred 14th-century shrine complex of Hazrat Shahjalal (R.).',
    description:
      'Centered in Sylhet city, the revered dargah of Sufi saint Hazrat Shahjalal (R.) welcomes pilgrims and travelers with historic white domes, ancient wells, and peaceful jalali pigeons.',
    price: 1250,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Spiritual Heritage',
    adventureType: 'Tour',
    departures: ['Sylhet'],
    highlights: [
      'Experience the serene spiritual courtyard & historic mosque',
      'See the traditional gajar fish pond & sacred well',
      'Explore nearby historic Keane Bridge & Ali Amjad’s Clock',
    ],
  },
  {
    slug: 'sreemangal-tea-garden',
    title: 'Sreemangal Tea Garden',
    district: 'Moulvibazar',
    category: 'Sylhet Division',
    tagline: 'Tea Capital of Bangladesh with velvety green hills & 7-layer tea.',
    description:
      'Famous for carpet-like tea plantations stretching to the horizon, Sreemangal offers quiet cycling trails, iconic Nilkantha 7-color tea, and serene tea-estate bungalows.',
    price: 3290,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Tea Valley',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Sylhet'],
    highlights: [
      'Cycle or walk endless emerald terraces at Finlay & Ispahani estates',
      'Taste authentic 7-layer tea at Nilkantha Tea Cabin',
      'Visit Madhabpur Lake & Manipuri handloom villages',
    ],
  },
  {
    slug: 'lawachara-national-park',
    title: 'Lawachara National Park',
    district: 'Moulvibazar',
    category: 'Sylhet Division',
    tagline: 'Semi-evergreen rainforest home to endangered Western Hoolock Gibbons.',
    description:
      'Spanning 1,250 hectares in Kamalganj, Lawachara bursts with soaring chapalish trees, forest trails, bird calls, and the picturesque railway track cutting through the jungle.',
    price: 2390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Rainforest',
    adventureType: 'Trek',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Guided early-morning trail hike listening for hoolock gibbons',
      'Walk beneath towering tropical canopy & bamboo groves',
      'Visit the nearby Khasia tribal village inside the reserve',
    ],
  },
  {
    slug: 'madhabkunda-waterfall',
    title: 'Madhabkunda Waterfall',
    district: 'Moulvibazar',
    category: 'Sylhet Division',
    tagline: 'Iconic 200-ft rainforest waterfall cascading down Patharia rock cliffs.',
    description:
      'Plunging 200 feet into a boulder-lined jungle pool in Barlekha, Madhabkunda is Bangladesh’s most celebrated waterfall—surrounded by tea gardens and lush hillside woods.',
    price: 2490,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: '200 ft Cascade',
    adventureType: 'Trek',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Stand beside the dramatic 200-ft falling curtain of water',
      'Walk forest boardwalks through Patharia Hill reserve',
      'Short hike to hidden nearby Parikunda cascade',
    ],
  },
  {
    slug: 'baikka-beel',
    title: 'Baikka Beel',
    district: 'Moulvibazar',
    category: 'Sylhet Division',
    tagline: 'Tranquil Hail Haor bird sanctuary famous for winter migratory flocks.',
    description:
      'Protected inside Hail Haor near Sreemangal, Baikka Beel features wooden observation towers surrounded by lotus blooms, swaying reeds, and thousands of migratory waterfowl.',
    price: 2190,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Wetland Sanctuary',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Sunset birdwatching from lakeside observation towers',
      'Spot Purple Swamphens, ducks & eagles over lotus wetlands',
      'Ideal peaceful pairing with Sreemangal tea gardens',
    ],
  },
  {
    slug: 'tanguar-haor',
    title: 'Tanguar Haor',
    district: 'Sunamganj',
    category: 'Sylhet Division',
    tagline: 'UNESCO Ramsar wetland explored aboard traditional luxury houseboats.',
    description:
      'Resting beneath the blue Meghalaya hills in Tahirpur, Tanguar Haor offers serene multi-day houseboat cruises past Watchtower swamp trees, migratory birds, and Niladri Lake.',
    price: 4790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Ramsar Wetland',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Sylhet'],
    featured: true,
    highlights: [
      'Overnight wooden houseboat cruise with rooftop lounge',
      'Explore Tanguar Watchtower & turquoise Niladri Lake',
      'Freshly cooked haor fish meals & stargazing on deck',
    ],
  },
  {
    slug: 'jadukata-river',
    title: 'Jadukata River',
    district: 'Sunamganj',
    category: 'Sylhet Division',
    tagline: 'Crystal mountain river winding past Barikka Tila & golden sandbars.',
    description:
      'Flowing from the Khasi hills into Tahirpur, the Jadukata River dazzles visitors with shimmering blue-green currents, wooden sand-boats, and dramatic hilltop vistas from Barikka Tila.',
    price: 3690,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'River Valley',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Sylhet'],
    highlights: [
      'Sweeping panoramic bend views from Barikka Tila cliff',
      'Swim and kayak in clear sandy Jadukata currents',
      'Combine with Shimul Garden & Niladri Lake',
    ],
  },
  {
    slug: 'shimul-garden',
    title: 'Shimul Garden',
    district: 'Sunamganj',
    category: 'Sylhet Division',
    tagline: 'Blazing crimson silk-cotton orchard of 3,000 trees beside Jadukata River.',
    description:
      'Planted along the sandy Jadukata banks in Tahirpur, Joynal Abedin Shimul Bagan erupts into breathtaking scarlet blossoms every February–March and stays lush year-round.',
    price: 3490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'River Orchard',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Sylhet'],
    highlights: [
      'Walk symmetrical avenues of towering Shimul silk-cotton trees',
      'Crimson floral canopy every spring against Meghalaya hills',
      'Horseback & photography walks overlooking Jadukata River',
    ],
  },
  {
    slug: 'hakaluki-haor',
    title: 'Hakaluki Haor',
    district: 'Moulvibazar / Sylhet',
    category: 'Sylhet Division',
    tagline: 'Bangladesh’s largest inland wetland basin spanning five upazilas.',
    description:
      'Covering over 18,000 hectares across Moulvibazar and Sylhet, Hakaluki Haor blends endless monsoon water horizons with winter green pastures and teeming birdlife.',
    price: 2790,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Largest Haor',
    adventureType: 'Tour',
    departures: ['Sylhet', 'Dhaka'],
    highlights: [
      'Boat journey across Bangladesh’s largest freshwater wetland',
      'Spot migratory birds & traditional fishing boats at dawn',
      'Combine easily with Barlekha & Madhabkunda',
    ],
  },

  // ================= 4. RAJSHAHI DIVISION (12) =================
  {
    slug: 'varendra-research-museum',
    title: 'Varendra Research Museum',
    district: 'Rajshahi',
    category: 'Rajshahi Division',
    tagline: 'Bangladesh’s oldest archaeological museum (est. 1910) housing Pala stone art.',
    description:
      'Founded in 1910 by Kumar Sarat Kumar Ray, Varendra Research Museum displays extraordinary black-basalt Pala & Sena sculptures, Sanskrit manuscripts, and Sultanate inscriptions.',
    price: 2190,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Heritage Museum',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'See centuries-old Pala dynasty stone carvings & bronze statues',
      'Admire the museum’s colonial-heritage brick facade',
      'Explore Rajshahi’s famous silk & mango city streets',
    ],
  },
  {
    slug: 'padma-river-t-badh',
    title: 'Padma River T-Badh',
    district: 'Rajshahi',
    category: 'Rajshahi Division',
    tagline: 'Breezy T-shaped river embankment & sunset promenade in Rajshahi.',
    description:
      'Jutting gracefully into the broad Padma River, Rajshahi’s T-Badh embankment is the city’s favorite twilight gathering spot for river cruises, mango-season breezes, and sunsets.',
    price: 1790,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'River Embankment',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'Golden sunset reflections across the wide Padma River',
      'Breezy boat ride past distant river char islands',
      'Evening kalai ruti & local tea along Padma Garden',
    ],
  },
  {
    slug: 'puthia-temple-complex',
    title: 'Puthia Temple Complex',
    district: 'Rajshahi',
    category: 'Rajshahi Division',
    tagline: 'Largest cluster of historic terracotta Hindu temples in Bangladesh.',
    description:
      'Surrounding the grand 1895 Puthia Rajbari palace, Puthia boasts exquisite shrines including Pancharatna Govinda Temple, Shiva Temple, and Dolmancha overlooking quiet moats.',
    price: 2390,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Temple Town',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'Marvel at the ornate terracotta panels of Govinda Temple',
      'Walk past the five-spired Shiva Temple & serene Shiv Sagar moat',
      'Tour the colonial Puthia Rajbari courtyard',
    ],
  },
  {
    slug: 'bagha-mosque',
    title: 'Bagha Mosque',
    district: 'Rajshahi',
    category: 'Rajshahi Division',
    tagline: '1523 Sultanate ten-domed brick mosque adorned with terracotta mango motifs.',
    description:
      'Built in 1523 by Sultan Nusrat Shah beside a grand 52-bigha pond, Bagha Mosque stands as a masterpiece of Bengal Sultanate terracotta art—featured on Bangladesh’s 50-taka note.',
    price: 2290,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Sultanate Heritage',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'Inspect intricate terracotta floral & mango carvings on arched walls',
      'Walk the peaceful 500-year-old dighi shaded by mango groves',
      'Visit the small local archaeological museum beside the mosque',
    ],
  },
  {
    slug: 'mahasthangarh',
    title: 'Mahasthangarh',
    district: 'Bogura',
    category: 'Rajshahi Division',
    tagline: 'Oldest urban archaeological citadel in Bengal dating back to 3rd century BC.',
    description:
      'Once the fortified ancient capital of Pundranagara beside the Karatoya River, Mahasthangarh features towering brick ramparts, Govinda Bhita, Behula’s Lakshindarer Medh, and a rich museum.',
    price: 2690,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Ancient Citadel',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Bogura', 'Rajshahi'],
    highlights: [
      'Walk 2,300-year-old Mauryan & Gupta citadel walls',
      'Visit Gokul Medh (Behula’s Bridal Chamber) & Govinda Bhita',
      'Taste authentic Bogura sweet Doi after the tour',
    ],
  },
  {
    slug: 'paharpur-buddhist-vihara',
    title: 'Paharpur Buddhist Vihara',
    district: 'Naogaon',
    category: 'Rajshahi Division',
    tagline: 'UNESCO World Heritage 8th-century Somapura Mahavihara monastery.',
    description:
      'Built by Pala Emperor Dharmapala in Badalgachhi, Naogaon, Somapura Mahavihara is one of the largest ancient Buddhist monasteries south of the Himalayas, adorned with 2,000+ terracotta plaques.',
    price: 2890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'UNESCO Site',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rajshahi', 'Bogura'],
    featured: true,
    highlights: [
      'Explore the monumental 21-acre cruciform stupa & 177 monastic cells',
      'Examine expressive 8th-century terracotta wall reliefs',
      'Visit the Paharpur site museum preserving ancient stone icons',
    ],
  },
  {
    slug: 'kusumba-mosque',
    title: 'Kusumba Mosque',
    district: 'Naogaon',
    category: 'Rajshahi Division',
    tagline: '1558 black-basalt stone mosque featured on Bangladesh’s 5-taka note.',
    description:
      'Known as the "Black Pearl of Bengal", Kusumba Mosque in Manda, Naogaon was crafted in 1558 out of sculpted black stone blocks with six domes and ornate lotus mihrabs.',
    price: 2490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Stone Heritage',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'Admire rare carved black-basalt stonework across facade & mihrab',
      'Relax beside the tranquil Kusumba Dighi pond',
      'Seamless heritage circuit with Paharpur Vihara',
    ],
  },
  {
    slug: 'uttara-ganabhaban',
    title: 'Uttara Ganabhaban',
    district: 'Natore',
    category: 'Rajshahi Division',
    tagline: '18th-century Dighapatia Royal Palace surrounded by moats & Italian sculptures.',
    description:
      'Serving as the northern official residence of the Head of State, Natore’s Uttara Ganabhaban delights visitors with sweeping palace lawns, marble fountains, clocktower gates, and royal halls.',
    price: 2190,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Royal Palace',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rajshahi'],
    highlights: [
      'Walk through manicured royal gardens & European marble statues',
      'Photograph the grand pyramid-roofed gatehouse clocktower',
      'Enjoy famous Natore Kanchagolla sweets nearby',
    ],
  },
  {
    slug: 'chalan-beel',
    title: 'Chalan Beel',
    district: 'Natore',
    category: 'Rajshahi Division',
    tagline: 'Vast shimmering wetland & submersible highway in the heart of North Bengal.',
    description:
      'Stretching across Natore, Sirajganj, and Pabna, Chalan Beel turns into an endless freshwater sea during monsoon—crossed by scenic Halti Beel roads and country boats.',
    price: 2290,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Wetland Basin',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rajshahi'],
    highlights: [
      'Boat sail across monsoon Chalan Beel & Halti Beel islands',
      'Drive the dramatic floating highway surrounded by water',
      'Visit nearby Chalan Beel Museum in Gurudaspur',
    ],
  },
  {
    slug: 'choto-sona-mosque',
    title: 'Choto Sona Mosque',
    district: 'Chapainawabganj',
    category: 'Rajshahi Division',
    tagline: 'Gem of medieval Gour Sultanate architecture with gilded Chauchala domes.',
    description:
      'Constructed around 1493–1519 during Sultan Alauddin Husain Shah’s reign in historic Gour, Choto Sona Mosque combines sculpted granite masonry with exquisite curved Bengal roofs.',
    price: 2890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Gour Heritage',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'Inspect finely carved granite arches & curved Chauchala dome',
      'Visit the nearby Liberation War graves of Bir Shrestha Mohiuddin Jahangir',
      'Combine with Tahkhana Complex & Darasbari Mosque',
    ],
  },
  {
    slug: 'tahkhana-complex',
    title: 'Tahkhana Complex',
    district: 'Chapainawabganj',
    category: 'Rajshahi Division',
    tagline: '17th-century Mughal winter palace, mosque & tomb built by Shah Shuja.',
    description:
      'Overlooking a serene pond in Shibganj’s ancient Gour quarter, the two-story Tahkhana vaulted palace, three-domed mosque, and Shah Niamatullah Wali tomb embody classic Mughal craft.',
    price: 2890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Mughal Palace',
    adventureType: 'Tour',
    departures: ['Rajshahi', 'Dhaka'],
    highlights: [
      'Explore vaulted subterranean cooling chambers inside Tahkhana',
      'Walk historic Gour gardens linking Tahkhana & Choto Sona Mosque',
      'Enjoy world-famous Chapainawabganj Fazli mangoes in summer',
    ],
  },
  {
    slug: 'rabindra-kachharibari',
    title: 'Rabindra Kachharibari',
    district: 'Sirajganj',
    category: 'Rajshahi Division',
    tagline: 'Ancestral Tagore estate in Shahzadpur where timeless poems were written.',
    description:
      'Set amid quiet mango orchards in Shahzadpur, Sirajganj, Rabindra Kachharibari preserves Rabindranath Tagore’s family mansion, personal furniture, manuscripts, and tranquil verandas.',
    price: 1990,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Literary Estate',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Bogura'],
    highlights: [
      'Walk the cream-and-terracotta verandas where Tagore wrote Chhinnapatra',
      'View preserved Tagore family artifacts, photographs & piano',
      'Relax beneath serene Jamuna-basin estate trees',
    ],
  },

  // ================= 5. KHULNA DIVISION (12) =================
  {
    slug: 'sundarbans',
    title: 'Sundarbans',
    district: 'Khulna / Satkhira / Bagerhat',
    category: 'Khulna Division',
    tagline: 'UNESCO World Heritage largest tidal mangrove forest on Earth.',
    description:
      'Spanning 10,000 sq km of winding tidal rivers and Sundari groves along the Bay of Bengal, the Sundarbans shelters the Royal Bengal Tiger, spotted deer, dolphins, and ancient creeks.',
    price: 9490,
    duration: '3 Days',
    shortDuration: '3D',
    difficulty: 'Beginner',
    altitude: 'Mangrove Delta',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    highlights: [
      '3-day luxury cruiser sail through Kotka, Kachikhali & Harbaria creeks',
      'Silent early-morning rowboat safaris listening to forest wildlife',
      'Walk secluded Jamtola Sea Beach where mangroves meet the sea',
    ],
  },
  {
    slug: 'karamjal',
    title: 'Karamjal',
    district: 'Bagerhat',
    category: 'Khulna Division',
    tagline: 'Accessible Sundarbans gateway with wooden canopy walkways & wildlife center.',
    description:
      'Located just a short boat ride across the Passur River from Mongla Port, Karamjal offers raised wooden trails through mangrove roots, a watchtower, deer & crocodile conservation.',
    price: 3790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Mangrove Edge',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    highlights: [
      'Walk elevated wooden bridges winding over breathing mangrove roots',
      'Visit Bangladesh’s saltwater crocodile & batagur turtle breeding center',
      'Climb the observation tower above the Passur River',
    ],
  },
  {
    slug: 'hiron-point',
    title: 'Hiron Point',
    district: 'Sundarbans',
    category: 'Khulna Division',
    tagline: 'Remote southern Sundarbans outpost where forest meets the open Bay of Bengal.',
    description:
      'Also known as Nilkamal, Hiron Point sits at the confluence of the Kunga River and Bay of Bengal—famous for dramatic tidal horizons, spotted deer herds, and tiger tracks.',
    price: 10990,
    duration: '4 Days',
    shortDuration: '4D',
    difficulty: 'Moderate',
    altitude: 'Deep Mangrove',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    highlights: [
      'Navigate outer Sundarbans estuaries toward the open sea',
      'Spot Irrawaddy dolphins, kingfishers & Bengal monitor lizards',
      'Guided armed-guard forest walk at Nilkamal',
    ],
  },
  {
    slug: 'dublar-char',
    title: 'Dublar Char',
    district: 'Sundarbans',
    category: 'Khulna Division',
    tagline: 'Picturesque Sundarbans island famed for dried-fish camps & golden sands.',
    description:
      'Situated near the southern edge of the Sundarbans between Kunga and Marjata rivers, Dublar Char combines wild coastal beaches, seasonal fisherfolk camps, and scenic Rash Mela traditions.',
    price: 10490,
    duration: '4 Days',
    shortDuration: '4D',
    difficulty: 'Moderate',
    altitude: 'Coastal Char',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    highlights: [
      'Walk sweeping sandy shores bordered by Sundarbans mangroves',
      'Witness traditional winter artisanal fishing communities',
      'Unrivaled sunrise photography over the Bay of Bengal',
    ],
  },
  {
    slug: 'sixty-dome-mosque',
    title: 'Sixty Dome Mosque',
    district: 'Bagerhat',
    category: 'Khulna Division',
    tagline: '15th-century UNESCO World Heritage marvel built by Khan Jahan Ali.',
    description:
      'The largest historic Sultanate mosque in Bangladesh, Shat Gombuj Masjid features 77 low brick domes (including 4 corner towers) supported by 60 slender stone pillars in Bagerhat.',
    price: 2790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'UNESCO Heritage',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    featured: true,
    highlights: [
      'Step inside the grand hypostyle prayer hall of 60 stone columns',
      'Explore the Bagerhat Museum & Ghora Dighi pond',
      'Admire distinctive Khan Jahan terracotta arches & corner turrets',
    ],
  },
  {
    slug: 'khan-jahan-ali-mazar',
    title: 'Khan Jahan Ali Mazar',
    district: 'Bagerhat',
    category: 'Khulna Division',
    tagline: '1459 domed tomb of Bagerhat’s legendary warrior-saint & Thakur Dighi.',
    description:
      'Resting beside the historic Thakur Dighi lake in Bagerhat, the single-domed stone and brick mausoleum of Ulugh Khan Jahan (d. 1459) remains a deeply revered heritage site.',
    price: 2590,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: '15th-Century Tomb',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    highlights: [
      'See the carved black-stone sarcophagus & Arabic calligraphy',
      'Walk the tranquil shores of historic Thakur Dighi reservoir',
      'Explore adjacent Nine-Dome & Singair mosques nearby',
    ],
  },
  {
    slug: 'rupsha-bridge',
    title: 'Rupsha Bridge',
    district: 'Khulna',
    category: 'Khulna Division',
    tagline: 'Illuminated Khanjahan Ali Bridge spanning the broad Rupsha River.',
    description:
      'Connecting Khulna city toward Bagerhat and Mongla, Rupsha Bridge offers sweeping views of river barges, bustling shipyard lights, and breezy evening promenades below its spans.',
    price: 1690,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'River Bridge',
    adventureType: 'Tour',
    departures: ['Khulna'],
    highlights: [
      'Evening breeze & sunset photography beneath the soaring bridge piers',
      'Cruise along the Rupsha River past Khulna riverfront',
      'Enjoy iconic Khulna Chui Jhal cuisine nearby',
    ],
  },
  {
    slug: 'shaheed-hadis-park',
    title: 'Shaheed Hadis Park',
    district: 'Khulna',
    category: 'Khulna Division',
    tagline: 'Historic lakeside freedom park & cultural heart of Khulna city.',
    description:
      'Originally established in 1884 beside a tranquil central pond, Shaheed Hadis Park honors the 1969 Mass Uprising with a tall Shaheed Minar, fountains, and shaded walkways.',
    price: 1490,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Civic Park',
    adventureType: 'Tour',
    departures: ['Khulna'],
    highlights: [
      'Relax beside the peaceful fountain pond & lakeside steps',
      'Visit the illuminated Shaheed Minar & Khulna Clock Tower',
      'Central starting hub for Khulna city food & heritage walks',
    ],
  },
  {
    slug: 'shilaidaha-kuthibari',
    title: 'Shilaidaha Kuthibari',
    district: 'Kushtia',
    category: 'Khulna Division',
    tagline: 'Historic three-story Tagore country house where Gitanjali was inspired.',
    description:
      'Standing amid peaceful Kushtia greenery near the Padma River, Shilaidaha Kuthibari preserves Rabindranath Tagore’s study, palanquin, boat model, and serene rooftop terrace.',
    price: 2490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Literary Heritage',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Kushtia', 'Khulna'],
    highlights: [
      'Tour the red-trimmed 3-story mansion & Tagore’s rooftop study',
      'See manuscripts & portraits connected to Sonar Tari & Gitanjali',
      'Combine with Kushtia’s Lalon Shah Shrine',
    ],
  },
  {
    slug: 'lalon-shah-mazar',
    title: 'Lalon Shah Mazar',
    district: 'Kushtia',
    category: 'Khulna Division',
    tagline: 'Spiritual shrine & Baul music sanctuary of philosopher Fakir Lalon Shah.',
    description:
      'Located at Chheuria in Kushtia beside the Kaliganga River, Lalon Akhara echoes daily with soulful ektara melodies celebrating humanity, mysticism, and Baul poetry.',
    price: 2390,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Cultural Shrine',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Kushtia', 'Khulna'],
    highlights: [
      'Listen to live Baul folk songs inside the peaceful Akhara courtyard',
      'Visit the Lalon Museum & white-domed mausoleum',
      'Experience Kushtia’s rich mystic & literary atmosphere',
    ],
  },
  {
    slug: 'michael-madhusudan-dutta-house',
    title: 'Michael Madhusudan Dutta House',
    district: 'Jashore',
    category: 'Khulna Division',
    tagline: 'Sagardari riverside manor honoring the pioneer of Bengali sonnet & epic poetry.',
    description:
      'Overlooking the Kapotakkha River in Keshabpur, Jashore, Sagardari preserves the childhood estate of poet Michael Madhusudan Dutta, his study, library, and literary museum.',
    price: 2390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Literary Manor',
    adventureType: 'Tour',
    departures: ['Khulna', 'Jashore', 'Dhaka'],
    highlights: [
      'Walk the tranquil courtyards overlooking the Kapotakkha River',
      'Explore period artifacts & first editions inside Sagardari Museum',
      'Rest beneath historic banyan & mango trees along the riverbank',
    ],
  },
  {
    slug: 'mosque-city-of-bagerhat',
    title: 'Mosque City of Bagerhat',
    district: 'Bagerhat',
    category: 'Khulna Division',
    tagline: 'Historic 15th-century Sultanate town of Khalifatabad across 360+ monuments.',
    description:
      'Designated a UNESCO World Heritage property, Khalifatabad encompasses Bagerhat’s extraordinary cluster of medieval mosques, brick roads, bridges, and reservoirs built under Khan Jahan.',
    price: 2890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'UNESCO Town',
    adventureType: 'Tour',
    departures: ['Khulna', 'Dhaka'],
    highlights: [
      'Visit Nine-Dome Mosque, Chunakhola Mosque & Bibi Begni Mosque',
      'Cycle quiet brick village lanes linking medieval Sultanate monuments',
      'Guided storytelling on 15th-century urban water engineering',
    ],
  },

  // ================= 6. BARISHAL DIVISION (10) =================
  {
    slug: 'kuakata-sea-beach',
    title: 'Kuakata Sea Beach',
    district: 'Patuakhali',
    category: 'Barishal Division',
    tagline: 'Sagar Kanya — rare panoramic beach offering both sunrise & sunset over the sea.',
    description:
      'Stretching 18 km along Patuakhali’s coast, Kuakata lets travelers witness the sun both rise and dip into the Bay of Bengal, paired with Gangamati mangrove forests and Rakhaine heritage.',
    price: 3990,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Coastal Beach',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Barishal', 'Patuakhali'],
    featured: true,
    highlights: [
      'Early-morning sunrise & twilight sunset from the same coastline',
      'Explore Lebur Char, Gangamati forest & Shutki Palli',
      'Visit the historic 200-year-old Kuakata Well & Rakhaine temple',
    ],
  },
  {
    slug: 'fatrar-char',
    title: 'Fatrar Char',
    district: 'Patuakhali',
    category: 'Barishal Division',
    tagline: 'Untouched mangrove island sanctuary accessible by speedboat from Kuakata.',
    description:
      'Just across the tidal channel west of Kuakata, Fatrar Forest (Tengragiri Wildlife Sanctuary) mirrors the Sundarbans with dense golpata palms, wild macaques, and quiet forest boardwalks.',
    price: 3290,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Mangrove Island',
    adventureType: 'Tour',
    departures: ['Barishal', 'Patuakhali', 'Dhaka'],
    highlights: [
      'Scenic engine boat crossing from Kuakata to untouched mangroves',
      'Spot wild macaques, forest deer & coastal crabs along quiet creeks',
      'Relax on secluded sandy edges bordering green woodland',
    ],
  },
  {
    slug: 'sonar-char',
    title: 'Sonar Char',
    district: 'Patuakhali',
    category: 'Barishal Division',
    tagline: 'Serene island of red-crab shores & mangrove forest in Rangabali.',
    description:
      'Located off Patuakhali’s Rangabali coast, Sonar Char rewards adventurous travelers with sweeping golden beaches dotted with thousands of tiny red crabs and peaceful mangrove woodlands.',
    price: 4490,
    duration: '3 Days',
    shortDuration: '3D',
    difficulty: 'Moderate',
    altitude: 'Remote Island',
    adventureType: 'Tour',
    departures: ['Barishal', 'Patuakhali', 'Dhaka'],
    highlights: [
      'Witness vibrant red-crab carpets along quiet sandy beaches',
      'Walk shaded keora & sundari mangrove trails',
      'Authentic island-boat expedition far from crowds',
    ],
  },
  {
    slug: 'lebukhali-bridge',
    title: 'Lebukhali Bridge',
    district: 'Patuakhali',
    category: 'Barishal Division',
    tagline: 'Modern cable-stayed Payra Bridge linking Barishal and Kuakata.',
    description:
      'Soaring gracefully across the Payra River in Dumki, Lebukhali (Payra) Bridge features sleek concrete pylons, sweeping cable-stayed spans, and breezy river-junction vistas.',
    price: 1790,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Cable Bridge',
    adventureType: 'Tour',
    departures: ['Barishal', 'Patuakhali'],
    highlights: [
      'Evening light views along the graceful cable-stayed pylons',
      'Smooth scenic corridor connecting Barishal to Kuakata',
      'Riverfront tea breaks overlooking Payra shipping traffic',
    ],
  },
  {
    slug: 'durga-sagar',
    title: 'Durga Sagar',
    district: 'Barishal',
    category: 'Barishal Division',
    tagline: 'Grand 1780 royal reservoir & leafy sanctuary island in Babuganj.',
    description:
      'Excavated in 1780 by Raja Joynarayan’s mother Rani Durgabati, Durga Sagar is southern Bengal’s largest dighi—complete with a tree-crowned central island and shaded coconut embankments.',
    price: 1690,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Historic Reservoir',
    adventureType: 'Tour',
    departures: ['Barishal', 'Dhaka'],
    highlights: [
      'Stroll shaded 45-acre coconut-palm embankments around the dighi',
      'Watch migratory winter ducks circle the central tree island',
      'Combine with Guthia Mosque & Lakutia Zamindar Bari',
    ],
  },
  {
    slug: 'guthia-mosque',
    title: 'Guthia Mosque',
    district: 'Barishal',
    category: 'Barishal Division',
    tagline: 'Striking Baitul Aman Jame Masjid set beside reflective pools & gardens.',
    description:
      'Completed in 2006 in Wazirpur, Barishal, Guthia Mosque stands out for its soaring 193-ft minaret, gleaming white domes, symmetrical gardens, and tranquil reflecting pond.',
    price: 1690,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Architectural Gem',
    adventureType: 'Tour',
    departures: ['Barishal', 'Dhaka'],
    highlights: [
      'Admire ornate calligraphy, 20 domes & towering 193-ft minaret',
      'Evening illuminations mirrored across the courtyard pond',
      'Peaceful garden lawns ideal for family visits',
    ],
  },
  {
    slug: 'floating-guava-market',
    title: 'Floating Guava Market',
    district: 'Jhalokathi',
    category: 'Barishal Division',
    tagline: '200-year-old Bhimruli canal market bursting with wooden boat harvests.',
    description:
      'Every July–September, hundreds of narrow dingi boats brimming with fresh green guavas gather along Bhimruli, Kuriana, and Atghar canals—creating Bengal’s most colorful floating bazaar.',
    price: 2690,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Backwater Canals',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Barishal'],
    highlights: [
      'Row alongside hundreds of wooden boats heaped with fresh guavas',
      'Explore orchard canals of Bhimruli, Atghar & Kuriana',
      'Enjoy traditional Barishal launch travel from Sadarghat',
    ],
  },
  {
    slug: '30-godown',
    title: '30 Godown',
    district: 'Barishal',
    category: 'Barishal Division',
    tagline: 'Scenic Kirtankhola riverside park & Liberation War memorial site.',
    description:
      'Set beside the peaceful banks of the Kirtankhola River in Barishal town, 30 Godown (Trish Godown) pairs poignant 1971 history with breezy sunset boardwalks and river views.',
    price: 1390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Riverfront Park',
    adventureType: 'Tour',
    departures: ['Barishal'],
    highlights: [
      'Stroll the lively riverside walkway beside Kirtankhola boats',
      'Pay respects at the historic Liberation War memorial monument',
      'Watch passenger launches glide past at dusk',
    ],
  },
  {
    slug: 'lakutia-zamindar-bari',
    title: 'Lakutia Zamindar Bari',
    district: 'Barishal',
    category: 'Barishal Division',
    tagline: 'Romantic 17th-century ruined estate, temple spires & lotus ponds.',
    description:
      'Just 8 km north of Barishal city, the weathered red-brick palace and towering conical shikhara temples of Lakutia Zamindar Bari evoke Bengal’s literary past amid quiet palm groves.',
    price: 1590,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Heritage Estate',
    adventureType: 'Tour',
    departures: ['Barishal'],
    highlights: [
      'Photograph dramatic conical temple spires & arched colonial halls',
      'Walk peaceful overgrown courtyards & historic water tanks',
      'Easy morning heritage circuit from Barishal town',
    ],
  },
  {
    slug: 'payra-river',
    title: 'Payra River',
    district: 'Patuakhali',
    category: 'Barishal Division',
    tagline: 'Broad coastal estuary river & scenic southern launch corridor.',
    description:
      'Winding powerfully through Patuakhali and Barguna into the Bay of Bengal, the Payra River delights travelers with dolphin sightings, golden sunsets, and tranquil country-boat crossings.',
    price: 1990,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Coastal River',
    adventureType: 'Tour',
    departures: ['Patuakhali', 'Barishal'],
    highlights: [
      'Breezy evening river cruise beneath Payra Bridge pylons',
      'Watch traditional fishing sampans cast nets at sunset',
      'Connects effortlessly with Kuakata & Paira Seaport viewpoints',
    ],
  },

  // ================= 7. RANGPUR DIVISION (10) =================
  {
    slug: 'kantajew-temple',
    title: 'Kantajew Temple',
    district: 'Dinajpur',
    category: 'Rangpur Division',
    tagline: '18th-century terracotta masterpiece depicting epics across every inch of brick.',
    description:
      'Completed in 1752 by Maharaja Ramnath of Dinajpur beside the Dhepa River, Kantajew Temple is famed worldwide for over 15,000 finely sculpted terracotta narrative plaques.',
    price: 2890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Heritage Jewel',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rangpur', 'Dinajpur'],
    featured: true,
    highlights: [
      'Examine 15,000+ intricate Ramayana, Mahabharata & Mughal terracotta panels',
      'Admire the majestic three-story Navaratna brick base',
      'Walk across the peaceful Dhepa riverbank nearby',
    ],
  },
  {
    slug: 'ramsagar-national-park',
    title: 'Ramsagar National Park',
    district: 'Dinajpur',
    category: 'Rangpur Division',
    tagline: 'Historic 18th-century artificial lake & forested wildlife reserve.',
    description:
      'Excavated in 1750 by Raja Ramnath, Ramsagar Dighi spans 1,079 meters framed by wooded hills, picnic gardens, and peaceful waters in Dinajpur.',
    price: 2390,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Forest Lake',
    adventureType: 'Tour',
    departures: ['Dinajpur', 'Rangpur', 'Dhaka'],
    highlights: [
      'Walk shaded earthen trails circling the grand historic dighi',
      'Climb lakeside watchtowers & visit the mini wildlife park',
      'Combine smoothly with Kantajew Temple & Nayabad Mosque',
    ],
  },
  {
    slug: 'nayabad-mosque',
    title: 'Nayabad Mosque',
    district: 'Dinajpur',
    category: 'Rangpur Division',
    tagline: '1793 three-domed Mughal mosque built by Kantajew Temple artisans.',
    description:
      'Standing beside the Dhepa River just across from Kantajew Temple, Nayabad Mosque was erected in 1793 by Muslim master builders invited from Delhi—adorned with delicate floral terracotta tiles.',
    price: 2490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Mughal Mosque',
    adventureType: 'Tour',
    departures: ['Dinajpur', 'Rangpur', 'Dhaka'],
    highlights: [
      'Admire 104 surviving rectangular terracotta floral panels',
      'See octagonal corner minarets & three classic domes',
      'Hear the shared story linking Nayabad artisans to Kantajew',
    ],
  },
  {
    slug: 'tajhat-palace',
    title: 'Tajhat Palace',
    district: 'Rangpur',
    category: 'Rangpur Division',
    tagline: 'Grand 20th-century marble-staircase palace & Rangpur heritage museum.',
    description:
      'Built by Maharaja Kumar Gopal Lal Roy in classic Baroque-inspired grandeur, Tajhat Rajbari dazzles with white Italian marble stairs, lofty Corinthian columns, and royal manuscripts.',
    price: 2490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Royal Palace',
    adventureType: 'Tour',
    departures: ['Rangpur', 'Dhaka'],
    highlights: [
      'Ascend the iconic grand white-marble central staircase',
      'Explore archaeological treasures inside Tajhat Museum',
      'Walk expansive manicured palace lawns shaded by ancient trees',
    ],
  },
  {
    slug: 'teesta-barrage',
    title: 'Teesta Barrage',
    district: 'Lalmonirhat',
    category: 'Rangpur Division',
    tagline: 'Mighty 615-meter irrigation barrage & wide sandy horizons in Hatibandha.',
    description:
      'Spanning the Himalayan Teesta River at Dalia–Doani between Lalmonirhat and Nilphamari, Teesta Barrage draws travelers for vast shimmering river views, winter boats, and fresh river fish.',
    price: 2590,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'River Barrage',
    adventureType: 'Tour',
    departures: ['Rangpur', 'Lalmonirhat', 'Dhaka'],
    highlights: [
      'Walk the lakeside embankment & view all 44 barrage sluice gates',
      'Breezy country-boat ride across wide Himalayan sandbars',
      'Golden northern sunsets over Teesta waters',
    ],
  },
  {
    slug: 'chilmari-river-port',
    title: 'Chilmari River Port',
    district: 'Kurigram',
    category: 'Rangpur Division',
    tagline: 'Fabled Brahmaputra river port immortalized in Abbasuddin folk songs.',
    description:
      'Celebrated in classic Bhawaiya melodies ("O ki garial bhai..."), Chilmari in Kurigram sits beside the majestic Brahmaputra River—dotted with sails, river chars, and rustic ghat life.',
    price: 2790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Brahmaputra Port',
    adventureType: 'Tour',
    departures: ['Rangpur', 'Kurigram', 'Dhaka'],
    highlights: [
      'Cruise the vast braided channels of the Brahmaputra River',
      'Experience Bhawaiya folk heritage along Ramna Ghat',
      'Watch dramatic golden sunrises over misty northern chars',
    ],
  },
  {
    slug: 'shopnopuri',
    title: 'Shopnopuri Artificial Amusement Park',
    district: 'Dinajpur',
    category: 'Rangpur Division',
    tagline: 'Expansive botanical gardens, artificial hills, lakes & family park in Nawabganj.',
    description:
      'Spanning over 100 acres in Aftabganj, Nawabganj (Dinajpur), Shopnopuri is North Bengal’s largest recreational park featuring landscaped lakes, cable cars, zoo habitats, and picnic pavilions.',
    price: 2290,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Eco Leisure Park',
    adventureType: 'Tour',
    departures: ['Dinajpur', 'Rangpur'],
    highlights: [
      'Cable-car & boat rides across serene landscaped lakes',
      'Family picnic grounds framed by flowering trees & sculptures',
      'Great full-day group & campus outing in Dinajpur',
    ],
  },
  {
    slug: 'nilphamari-railway-station',
    title: 'Nilphamari Railway Station',
    district: 'Nilphamari',
    category: 'Rangpur Division',
    tagline: 'Historic northern broad-gauge rail junction linking Dhaka to Chilahati.',
    description:
      'Part of Bengal’s historic northern railway corridor since the late 19th century, Nilphamari Railway Station welcomes train travelers exploring northern tea gardens and Teesta plains.',
    price: 1890,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Heritage Rail',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rangpur', 'Nilphamari'],
    highlights: [
      'Experience classic northern Bangladesh intercity train travel',
      'Explore peaceful Nilphamari town & Nil Sagar lake nearby',
      'Gateway stop toward Teesta Barrage & Chilahati',
    ],
  },
  {
    slug: 'banglabandha-zero-point',
    title: 'Banglabandha Zero Point',
    district: 'Panchagarh',
    category: 'Rangpur Division',
    tagline: 'Northernmost tip of Bangladesh bordering India, Nepal & Bhutan corridors.',
    description:
      'Located at Tetulia’s northern frontier along the Mahananda River, Banglabandha Zero Point marks Bangladesh’s topmost geographic landmark where Himalayan foothills rise clearly in winter.',
    price: 3490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Northern Frontier',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rangpur', 'Panchagarh'],
    highlights: [
      'Stand at the historic northernmost Zero Point milestone of Bangladesh',
      'Stroll along the quiet Mahananda River border banks',
      'Combine with Tetulia Dakbungalow & plain-land tea estates',
    ],
  },
  {
    slug: 'tetulia',
    title: 'Tetulia',
    district: 'Panchagarh',
    category: 'Rangpur Division',
    tagline: 'Rolling plain-land tea gardens & crisp winter views of Mount Kanchenjunga.',
    description:
      'Famous nationwide as the only place in Bangladesh where snow-capped Himalayan Kanchenjunga is visible on clear autumn-winter mornings, Tetulia charms with lush tea gardens and quiet river plains.',
    price: 3690,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Himalayan Foothills',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Rangpur', 'Panchagarh'],
    highlights: [
      'Witness glowing sunrise over Mount Kanchenjunga (Oct–Nov mornings)',
      'Walk organic plain-land tea estates around Kazi & Kazi',
      'Visit historic Tetulia Dakbungalow overlooking the Mahananda',
    ],
  },

  // ================= 8. MYMENSINGH DIVISION (10) =================
  {
    slug: 'shashi-lodge',
    title: 'Shashi Lodge',
    district: 'Mymensingh',
    category: 'Mymensingh Division',
    tagline: 'Iconic 1911 Muktagacha Rajbari mansion with Venus fountain & museum.',
    description:
      'Built in Mymensingh city in 1911 by Maharaja Shashikanta Acharya Chowdhury, Shashi Lodge stands out for its pastel pink facade, marble Venus fountain, musical staircase, and lush lawns.',
    price: 1590,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Royal Palace',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'Admire the 1911 palace hall, marble Venus fountain & pond pavilion',
      'Tour Mymensingh Museum artifacts displayed inside the halls',
      'Combine with Zainul Abedin Art Gallery & Alexander Castle',
    ],
  },
  {
    slug: 'alexander-castle',
    title: 'Alexander Castle',
    district: 'Mymensingh',
    category: 'Mymensingh Division',
    tagline: '1879 iron-and-wood palace nicknamed Loha Kuthi near the Brahmaputra.',
    description:
      'Constructed in 1879 by Maharaja Suryakanta Acharya to host distinguished guests—and once visited by Rabindranath Tagore and Mahatma Gandhi—Alexander Castle now shines beside scenic garden lawns.',
    price: 1490,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: '1879 Landmark',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'See the unique cast-iron & teak architecture of Loha Kuthi',
      'Walk shaded Brahmaputra riverside parks nearby',
      'Explore Mymensingh’s rich cultural heritage',
    ],
  },
  {
    slug: 'bau-mymensingh',
    title: 'Bangladesh Agricultural University',
    district: 'Mymensingh',
    category: 'Mymensingh Division',
    tagline: 'Sprawling 1,200-acre riverside green campus along the Old Brahmaputra.',
    description:
      'Renowned as one of South Asia’s loveliest university campuses, BAU in Mymensingh features tree-lined boulevards, the Botanical Garden, Krishi Museum, and tranquil riverfront embankments.',
    price: 1390,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Riverside Campus',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'Walk along the shaded Old Brahmaputra riverbank embankment',
      'Explore the rich BAU Botanical Garden & Agricultural Museum',
      'Relaxing evening tea around Jabbar’s Mor & Krishna Chura Square',
    ],
  },
  {
    slug: 'muktagacha-zamindar-bari',
    title: 'Muktagacha Zamindar Bari',
    district: 'Mymensingh',
    category: 'Mymensingh Division',
    tagline: '18th-century Rajbari palace complex famous for authentic Muktagacha Monda.',
    description:
      'Once the opulent seat of the Muktagacha zamindars, Aat Ani Rajbari features an ornate entrance archway, temple courtyards, revolving stage hall, and timeless historical charm.',
    price: 1690,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Zamindar Estate',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'Explore the historic Aat Ani Rajbari gatehouse & stone temples',
      'Taste legendary Gopal Pal’s original Muktagacha Monda',
      'Easy heritage pairing with Shashi Lodge',
    ],
  },
  {
    slug: 'gajni-leisure-centre',
    title: 'Gajni Leisure Centre',
    district: 'Sherpur',
    category: 'Mymensingh Division',
    tagline: 'Wooded Garo Hills picnic retreat & suspension bridge in Jhenaigati.',
    description:
      'Set amidst Sal and Shegun forests along the Meghalaya foothills in Sherpur, Gajni Obokash Kendra offers hilltop observation towers overlooking India’s Tura hills, lakes, and hanging bridges.',
    price: 2290,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Garo Foothills',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh', 'Sherpur'],
    highlights: [
      'Climb the hilltop watchtower for sweeping Garo Hill panoramas',
      'Cross the wooden suspension bridge & forest walkways',
      'Visit artificial caves, lake boats & Garo cultural crafts',
    ],
  },
  {
    slug: 'madhutila-eco-park',
    title: 'Madhutila Eco Park',
    district: 'Sherpur',
    category: 'Mymensingh Division',
    tagline: 'Emerald hill trails, star bridge & peaceful lakeside forest in Nalitabari.',
    description:
      'Nestled across 380 acres of rolling Garo Hills woodland in Nalitabari, Sherpur, Madhutila Eco Park charms visitors with Star Bridge lake crossings, canopy watchtowers, and fresh mountain breezes.',
    price: 2290,
    duration: '1 Day',
    shortDuration: '1D',
    difficulty: 'Beginner',
    altitude: 'Eco Forest',
    adventureType: 'Trek',
    departures: ['Dhaka', 'Mymensingh', 'Sherpur'],
    highlights: [
      'Walk across the iconic Star Bridge & tranquil forest trails',
      'Spot misty border peaks from the 100-ft hilltop tower',
      'Combine seamlessly with Gajni Leisure Centre',
    ],
  },
  {
    slug: 'birishiri',
    title: 'Birishiri',
    district: 'Netrokona',
    category: 'Mymensingh Division',
    tagline: 'Serene Someshwari River valleys, Garo hills & turquoise clay lagoons.',
    description:
      'In Durgapur, Netrokona, Birishiri enchants travelers with the crystal Someshwari River, the Tribal Cultural Academy, historic Ranikhong Church, and vibrant white-clay hills.',
    price: 2790,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Foothill Valley',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    featured: true,
    highlights: [
      'Cross the wide Someshwari River & climb Ranikhong hill church',
      'Explore Vijaypur’s famous turquoise mineral lakes',
      'Experience Hajong & Garo cultural heritage',
    ],
  },
  {
    slug: 'china-matir-pahar',
    title: 'China Matir Pahar',
    district: 'Netrokona',
    category: 'Mymensingh Division',
    tagline: 'Dramatic white & rose ceramic-clay hills framing deep emerald pools.',
    description:
      'Located at Bijoypur in Durgapur, Netrokona, the China Clay Hills showcase striking pink, cream, and snowy white mineral slopes wrapping around vivid turquoise quarry lakes.',
    price: 2690,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Clay Hills',
    adventureType: 'Trek',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'Photograph vivid turquoise & emerald mineral lakes',
      'Hike colorful white-and-ochre clay ridges of Bijoypur',
      'Combine effortlessly with Birishiri & Someshwari River',
    ],
  },
  {
    slug: 'durgapur-netrokona',
    title: 'Durgapur',
    district: 'Netrokona',
    category: 'Mymensingh Division',
    tagline: 'Picturesque Garo-hill border town along the clear Someshwari River.',
    description:
      'Gateway to Birishiri and Bijoypur, Durgapur blends rustic Susang rajbari history, bustling riverside ferries, and serene misty border hillocks.',
    price: 2490,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Border Foothills',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'Visit historic Susang Durgapur Rajbari & Kamlarani Dighi',
      'Motorbike or rickshaw ride through quiet green village roads',
      'Relaxing sunset views over Someshwari sandbars',
    ],
  },
  {
    slug: 'netrokona-haor-region',
    title: 'Haor Region',
    district: 'Netrokona',
    category: 'Mymensingh Division',
    tagline: 'Peaceful Khaliajuri & Mohanganj freshwater wetlands off the beaten path.',
    description:
      'Stretching across Netrokona’s eastern basin toward Sunamganj, the Mohanganj and Khaliajuri haors offer serene boat safaris, swamp trees, and authentic rural river culture.',
    price: 2890,
    duration: '2 Days',
    shortDuration: '2D',
    difficulty: 'Beginner',
    altitude: 'Haor Wetlands',
    adventureType: 'Tour',
    departures: ['Dhaka', 'Mymensingh'],
    highlights: [
      'Country boat cruise across tranquil Dingapota & Khaliajuri waters',
      'Spot migratory winter birds & traditional bamboo fish traps',
      'Fresh haor fish hospitality away from tourist crowds',
    ],
  },
];

export const TREK_PACKAGES: TrekPackage[] = PLACE_SEEDS.map((seed, idx) => ({
  id: `pkg-${idx + 1}`,
  slug: seed.slug,
  title: seed.title,
  district: seed.district,
  tagline: seed.tagline,
  description: seed.description,
  image: `/assets/places/${seed.slug}.jpg`,
  imageClass: 'object-cover object-center',
  price: seed.price,
  duration: seed.duration,
  shortDuration: seed.shortDuration,
  difficulty: seed.difficulty,
  altitude: seed.altitude,
  gender: 'Both',
  ageGroup: 'Open for all',
  category: seed.category,
  departureCities: seed.departures,
  adventureType: seed.adventureType,
  audience: ['Open for all', 'Beginners', 'Families'],
  featured: Boolean(seed.featured),
  popularRank: idx + 1,
  highlights: seed.highlights,
  inclusions: DEFAULT_BD_INCLUSIONS,
  itinerary: seed.adventureType === 'Trek' ? POTHIK_TREK_ITINERARY : POTHIK_TOUR_ITINERARY,
}));

export const GLOBE_ITEMS = [
  { id: 'g1', title: 'Lalbagh Fort', location: 'Dhaka', image: '/assets/places/lalbagh-fort.jpg', pos: 'object-center' },
  { id: 'g2', title: 'Ahsan Manzil', location: 'Dhaka', image: '/assets/places/ahsan-manzil.jpg', pos: 'object-center' },
  { id: 'g3', title: 'Panam City', location: 'Narayanganj', image: '/assets/places/panam-city.jpg', pos: 'object-center' },
  { id: 'g4', title: 'National Parliament House', location: 'Dhaka', image: '/assets/places/national-parliament-house.jpg', pos: 'object-center' },
  { id: 'g5', title: 'Sajek Valley', location: 'Rangamati', image: '/assets/places/sajek-valley.jpg', pos: 'object-center' },
  { id: 'g6', title: 'Saint Martin Island', location: "Cox's Bazar", image: '/assets/places/saint-martin-island.jpg', pos: 'object-center' },
  { id: 'g7', title: 'Nafakhum Waterfall', location: 'Bandarban', image: '/assets/places/nafakhum-waterfall.jpg', pos: 'object-center' },
  { id: 'g8', title: 'Boga Lake', location: 'Bandarban', image: '/assets/places/boga-lake.jpg', pos: 'object-center' },
  { id: 'g9', title: 'Shalban Vihara', location: 'Cumilla', image: '/assets/places/shalban-vihara.jpg', pos: 'object-center' },
  { id: 'g10', title: 'Tanguar Haor', location: 'Sunamganj', image: '/assets/places/tanguar-haor.jpg', pos: 'object-center' },
  { id: 'g11', title: 'Ratargul Swamp Forest', location: 'Sylhet', image: '/assets/places/ratargul-swamp-forest.jpg', pos: 'object-center' },
  { id: 'g12', title: 'Sreemangal Tea Garden', location: 'Moulvibazar', image: '/assets/places/sreemangal-tea-garden.jpg', pos: 'object-center' },
  { id: 'g13', title: 'Jaflong', location: 'Sylhet', image: '/assets/places/jaflong.jpg', pos: 'object-center' },
  { id: 'g14', title: 'Paharpur Buddhist Vihara', location: 'Naogaon', image: '/assets/places/paharpur-buddhist-vihara.jpg', pos: 'object-center' },
  { id: 'g15', title: 'Mahasthangarh', location: 'Bogura', image: '/assets/places/mahasthangarh.jpg', pos: 'object-center' },
  { id: 'g16', title: 'Puthia Temple Complex', location: 'Rajshahi', image: '/assets/places/puthia-temple-complex.jpg', pos: 'object-center' },
  { id: 'g17', title: 'Sixty Dome Mosque', location: 'Bagerhat', image: '/assets/places/sixty-dome-mosque.jpg', pos: 'object-center' },
  { id: 'g18', title: 'Sundarbans', location: 'Khulna', image: '/assets/places/sundarbans.jpg', pos: 'object-center' },
  { id: 'g19', title: 'Kuakata Sea Beach', location: 'Patuakhali', image: '/assets/places/kuakata-sea-beach.jpg', pos: 'object-center' },
  { id: 'g20', title: 'Floating Guava Market', location: 'Jhalokathi', image: '/assets/places/floating-guava-market.jpg', pos: 'object-center' },
  { id: 'g21', title: 'Kantajew Temple', location: 'Dinajpur', image: '/assets/places/kantajew-temple.jpg', pos: 'object-center' },
  { id: 'g22', title: 'Tajhat Palace', location: 'Rangpur', image: '/assets/places/tajhat-palace.jpg', pos: 'object-center' },
  { id: 'g23', title: 'Birishiri', location: 'Netrokona', image: '/assets/places/birishiri.jpg', pos: 'object-center' },
  { id: 'g24', title: 'Shashi Lodge', location: 'Mymensingh', image: '/assets/places/shashi-lodge.jpg', pos: 'object-center' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Tanvir Ahmed',
    trek: 'Sajek Valley · Rangamati',
    rating: 5,
    quote:
      'Pothik organized our Sajek and Alutila Cave trip flawlessly from Dhaka! Waking up above clouds in Ruilui Para was pure magic.',
  },
  {
    id: 't2',
    name: 'Nusrat Jahan',
    trek: 'Tanguar Haor · Sunamganj',
    rating: 5,
    quote:
      'Sailing across Tanguar Haor to Shimul Garden and Jadukata River with Pothik was unforgettable. Fresh haor fish and spotless cabins!',
  },
  {
    id: 't3',
    name: 'Mehedi Hasan',
    trek: 'Nafakhum Waterfall · Bandarban',
    rating: 5,
    quote:
      'Our Pothik team handled every BGB checkpoint, Sangu River boat, and Remakri homestay without a single hiccup.',
  },
  {
    id: 't4',
    name: 'Farhana Yasmin',
    trek: 'Sundarbans & Sixty Dome Mosque',
    rating: 5,
    quote:
      'Combining Bagerhat’s Sixty Dome Mosque with a Sundarbans mangrove cruise was the best family trip we have ever taken.',
  },
  {
    id: 't5',
    name: 'Sajjad Hossain',
    trek: 'Kantajew Temple & Tetulia',
    rating: 5,
    quote:
      'Seeing Kantajew Temple’s terracotta walls and catching Mount Kanchenjunga from Tetulia in the same trip was surreal.',
  },
  {
    id: 't6',
    name: 'Tasnima Chowdhury',
    trek: 'Kuakata & Floating Guava Market',
    rating: 5,
    quote:
      'Pothik planned our Barishal launch, Bhimruli floating guava boats, and Kuakata sunrise to perfection.',
  },
  {
    id: 't7',
    name: 'Rakibul Islam',
    trek: 'Birishiri & China Matir Pahar',
    rating: 5,
    quote:
      'The turquoise lakes of Bijoypur and crossing the Someshwari River with our Pothik guide felt effortless and safe.',
  },
  {
    id: 't8',
    name: 'Maliha Kabir',
    trek: 'Paharpur & Panam City Heritage',
    rating: 5,
    quote:
      'Loved the storytelling! From Panam City in Narayanganj to UNESCO Paharpur in Naogaon, every monument came alive.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'Does Pothik cover all 8 divisions of Bangladesh?',
    answer:
      'Yes! Pothik curates all 101 iconic destinations across Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, and Mymensingh divisions—complete with transport, local guides, and verified stays.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Can solo travelers or female travelers join safely?',
    answer:
      'Absolutely. Roughly 45% of our travelers join solo. Every Pothik departure is led by vetted coordinators, features verified family resorts/cottages, and guarantees safe group transport.',
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'Which season is best for Hill Tracts, Haors, and North Bengal?',
    answer:
      'Monsoon (June–September) brings lush waterfalls in Chattogram & Sylhet plus full waters at Tanguar Haor, Nikli Haor, and Bhimruli Guava Market. Winter (November–February) is ideal for Sajek clouds, Saint Martin Island, Sundarbans, heritage sites, and Kanchenjunga views from Tetulia.',
  },
  {
    id: 'faq-4',
    category: 'General',
    question: 'Do I need special permits for Bandarban or Sundarbans?',
    answer:
      'Remote Bandarban spots (Nafakhum, Boga Lake) and Sundarbans Forest Department entry require NID/passport registration and permits. Pothik coordinates all paperwork and local guide approvals for you.',
  },
  {
    id: 'faq-5',
    category: 'General',
    question: 'Can I filter destinations by District on Pothik?',
    answer:
      'Yes! Open the Destinations page, pick any of the 8 divisions (or view all 101 places), and select a specific district or search by place name directly.',
  },
  {
    id: 'faq-6',
    category: 'Booking',
    question: 'How do I book a trip with Pothik?',
    answer:
      'Click any destination card, press Explore Destination, pick your departure hub, date, and traveler count, and confirm instantly. You will receive a Pothik reference code (PTH-...) and itinerary confirmation.',
  },
  {
    id: 'faq-7',
    category: 'Booking',
    question: 'Can I pay via bKash, Nagad, or bank card?',
    answer:
      'Yes! We accept bKash, Nagad, Rocket, SSLCommerz Visa/Mastercard, and direct bank transfers with transparent BDT pricing.',
  },
  {
    id: 'faq-8',
    category: 'Booking',
    question: 'Do you arrange customized university, family, or corporate tours?',
    answer:
      'Yes! Whether it is a Dhaka Old Town heritage walk, a Rajshahi–Bogura university study tour, or a Tanguar Haor private houseboat retreat, our team builds custom packages.',
  },
  {
    id: 'faq-9',
    category: 'Booking',
    question: 'Where do Pothik buses and launches depart from?',
    answer:
      'Dhaka departures run from Arambagh, Kalyanpur, and Abdullahpur (and Sadarghat for Barishal launches). Regional join-ins are also available at Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, and Mymensingh hubs.',
  },
  {
    id: 'faq-10',
    category: 'Booking',
    question: 'How early should we book for Sajek, Saint Martin, or Tanguar Haor?',
    answer:
      'For winter long weekends, Eid holidays, and peak monsoon weekends, we recommend booking 10–14 days in advance to lock in the best cottages, AC seats, and houseboat cabins.',
  },
  {
    id: 'faq-11',
    category: 'Safety',
    question: 'What safety measures are followed on river and hill trips?',
    answer:
      'Every boat trip in Tanguar Haor, Ratargul, Kaptai Lake, and the Sundarbans includes mandatory life jackets. Hill treks include first-aid kits, registered local guides, and army/BGB checkpoint compliance.',
  },
  {
    id: 'faq-12',
    category: 'Safety',
    question: 'Do I need to carry my original NID or Passport?',
    answer:
      'Yes, carrying your original National ID card (or Passport/Birth Certificate for students) is mandatory for Sajek, Bandarban, Khagrachari, Sundarbans, and border areas like Jaflong or Banglabandha.',
  },
  {
    id: 'faq-13',
    category: 'Safety',
    question: 'What happens if bad weather affects a ship or boat sailing?',
    answer:
      'If BIWTA suspends Saint Martin ships or Tanguar Haor boats due to storm signals, Pothik provides a full reschedule option or alternative land itinerary with zero cancellation penalty.',
  },
  {
    id: 'faq-14',
    category: 'Safety',
    question: 'Are beginners and families welcome on hill and island tours?',
    answer:
      'Over 85 of our 101 destinations are rated Beginner—accessible by car, launch, or gentle walk—making them ideal for families, seniors, and first-time explorers.',
  },
  {
    id: 'faq-15',
    category: 'Gear',
    question: 'What should I pack for coastal beaches and hill valleys?',
    answer:
      'Pack light breathable cottons, sunscreen, sunglasses, sandals, a power bank, and a light jacket during November–February nights in Sajek, Sreemangal, or Tetulia.',
  },
  {
    id: 'faq-16',
    category: 'Gear',
    question: 'What footwear is best for waterfalls and muddy hills?',
    answer:
      'Good-grip rubber trek sandals or trail shoes are essential for Chandranath Hill, Nafakhum, Madhabkunda, and monsoon trails.',
  },
  {
    id: 'faq-17',
    category: 'Gear',
    question: 'Is mobile network available in remote haors and hills?',
    answer:
      'Robi and Teletalk work reliably in Sajek, Bandarban hubs, and most upazila towns; Grameenphone is strong across river plains and heritage cities. Offline maps are also carried by our leaders.',
  },
  {
    id: 'faq-18',
    category: 'Gear',
    question: 'Are meals suitable for vegetarian or special-diet travelers?',
    answer:
      'Yes! Just mention your preference during booking and our Pothik kitchen teams will prepare fresh vegetarian, halal, or allergy-safe regional dishes.',
  },
  {
    id: 'faq-19',
    category: 'Cancellation',
    question: 'What is Pothik’s cancellation policy?',
    answer:
      'Cancel 7+ days before departure for a 75% refund or 100% future travel credit; 3–6 days prior for 50% credit; within 48 hours seat transfers to another traveler remain open.',
  },
  {
    id: 'faq-20',
    category: 'Cancellation',
    question: 'Can I transfer my confirmed seat to a friend?',
    answer:
      'Yes! Notify us via WhatsApp or support@pothik.bd at least 24 hours before departure with your friend’s NID details.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'ultimate-guide-8-divisions-bangladesh',
    category: 'Guide',
    title: 'Exploring All 8 Divisions of Bangladesh with Pothik',
    excerpt:
      'From Old Dhaka’s Mughal palaces and Rajshahi’s ancient viharas to Sajek clouds, Kuakata beaches, and Netrokona’s blue clay lakes—your complete division-by-division guide.',
    readTime: '6 min read',
    date: 'Nov 2026',
    author: 'Pothik Editorial Team',
    featured: true,
    image: '/assets/places/sajek-valley.jpg',
    tags: ['#PothikBD', '#BangladeshTravel', '#8Divisions', '#Heritage'],
    callout:
      'Bangladesh packs 2,300 years of civilization, the world’s largest mangrove forest, the longest sea beach, and emerald hill tracts into one unforgettable country.',
    sections: [
      {
        heading: 'Hills, Coast & Wetlands: Chattogram and Sylhet',
        paragraphs: [
          'For mountain clouds and waterfalls, Chattogram Division shines with Sajek Valley, Nilgiri, Boga Lake, and Nafakhum, alongside golden stretches of Cox’s Bazar and Saint Martin Island.',
          'Head northeast to Sylhet Division for Tanguar Haor houseboats, Ratargul Swamp Forest, Jadukata River, and the misty tea estates of Sreemangal.',
        ],
        bullets: [
          'Visit Sajek Valley & Nilgiri for November–February cloud seas',
          'Experience Tanguar Haor & Ratargul at peak water during July–September',
          'Walk white boulders at Bholaganj Sada Pathor & Jaflong year-round',
        ],
      },
      {
        heading: 'Ancient Kingdoms & Southern Canals',
        paragraphs: [
          'Rajshahi and Rangpur divisions preserve Bengal’s oldest treasures: Mahasthangarh, UNESCO Paharpur Vihara, terracotta Kantajew Temple, and winter views of Mount Kanchenjunga from Tetulia.',
          'Down south, Khulna and Barishal unite the Sundarbans and Sixty Dome Mosque with Kuakata Sea Beach and Jhalokathi’s bustling Floating Guava Market.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which heritage sites are easiest for a weekend trip from Dhaka?',
        a: 'Panam City & Sonargaon, Lalbagh Fort, Ahsan Manzil, Shalban Vihara in Cumilla, and Shashi Lodge in Mymensingh make effortless 1-day trips.',
      },
      {
        q: 'Where can we see Mount Kanchenjunga inside Bangladesh?',
        a: 'On clear October–November mornings, visitors in Tetulia (Panchagarh, Rangpur Division) enjoy crisp views of Kanchenjunga on the northern horizon.',
      },
    ],
  },
  {
    id: 'b2',
    slug: 'haor-to-birishiri-monsoon-trail-guide',
    category: 'Stories',
    title: 'Monsoon Magic: Tanguar Haor, Nikli & Birishiri Clay Lakes',
    excerpt:
      'Why Bangladesh’s monsoon turns Tanguar Haor, Bhimruli Floating Guava Market, and Netrokona’s China Matir Pahar into living watercolor paintings.',
    readTime: '5 min read',
    date: 'Oct 2026',
    author: 'Pothik Trail Team',
    featured: false,
    image: '/assets/places/tanguar-haor.jpg',
    tags: ['#TanguarHaor', '#Birishiri', '#MonsoonBD'],
    callout:
      'Monsoon isn’t the off-season in Bangladesh—it is the season when rivers breathe, waterfalls roar, and turquoise lagoons glow.',
    sections: [
      {
        heading: 'Sailing the Wetlands of Sunamganj & Kishoreganj',
        paragraphs: [
          'From July through September, Tanguar Haor and Nikli Haor swell into vast freshwater mirrors framed by Meghalaya cliffs. Wooden houseboats offer comfortable cabins, hot meals, and starlit decks.',
        ],
      },
      {
        heading: 'Mymensingh & Barishal Highlights',
        paragraphs: [
          'Cross the Someshwari River to Birishiri’s white-and-pink China Clay Hills in Netrokona, or glide through Jhalokathi’s Bhimruli canals as hundreds of boats trade fresh guavas.',
        ],
      },
    ],
  },
  {
    id: 'b3',
    slug: 'essential-bangladesh-packing-checklist',
    category: 'Gear Tips',
    title: 'Smart Packing List for Bangladesh Treks, Boats & Heritage Walks',
    excerpt:
      'What to bring for slippery waterfall trails in Bandarban, sunny coral beaches in Saint Martin, and winter mornings in Tetulia.',
    readTime: '4 min read',
    date: 'Sep 2026',
    author: 'Pothik Operations',
    featured: false,
    image: '/assets/places/paharpur-buddhist-vihara.jpg',
    tags: ['#PackingGuide', '#PothikTips', '#SmartTravel'],
    callout:
      'Packing light with good-grip footwear, dry bags, and your original NID makes every trip smoother from Dhaka to Teknaf.',
    sections: [
      {
        heading: 'Must-Haves Across All 8 Divisions',
        paragraphs: [
          'Whether you are climbing Chandranath Hill or walking Paharpur’s vast brick courtyard, breathable fabrics, hydration, and sun protection keep energy high all day.',
        ],
        bullets: [
          'Original NID / Passport (mandatory for Hill Tracts, Sundarbans & border sites)',
          'Non-slip rubber trek sandals for waterfalls & boat landings',
          'Waterproof phone pouch & power bank for haors and islands',
          'Light windbreaker or fleece for Nov–Feb in Sajek, Sreemangal & Tetulia',
        ],
      },
    ],
  },
];
