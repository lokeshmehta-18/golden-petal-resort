// Cloudinary .heic files can't be rendered by browsers — serve them as JPEG
// by injecting the f_jpg format flag after /upload/.
const cdn = (url) =>
  url.includes('.heic') ? url.replace('/upload/', '/upload/f_jpg/') : url

const img = (...paths) => paths.map(cdn)

export const ROOMS = [
  {
    id: '101',
    name: 'The Golden Orchid',
    tier: 'Family Suite',
    guests: '2 Guests',
    size: '52 m²',
    price: '₹18,500',
    desc: 'A sun-drenched retreat with a private balcony overlooking the infinity edge.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795945978/IMG_3461_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795945957/IMG_3465_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795945918/IMG_3516_1.jpg',
    ),
  },
  {
    id: '102',
    name: 'The Royal Petal',
    tier: 'Superior Suites',
    guests: '2 Guests',
    size: '55 m²',
    price: '₹19,900',
    desc: 'Champagne-toned interiors, a deep soaking tub and garden-facing windows.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946463/IMG_3586.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946510/IMG_3622.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946489/IMG_3626.jpg',
    ),
  },
  {
    id: '103',
    name: 'The Silk Blossom',
    tier: 'Superior Suites',
    guests: '3 Guests',
    size: '58 m²',
    price: '₹21,400',
    desc: 'A generous suite with a separate reading nook and rainfall shower.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946697/IMG_3403.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946683/IMG_3427.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946655/IMG_3442.heic',
    ),
  },
  {
    id: '201',
    name: 'The Emerald Vista',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '68 m²',
    price: '₹28,900',
    desc: 'Floor-to-ceiling glass framing the lagoon, with a private terrace lounge.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946950/IMG_3253.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946921/IMG_3244.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795946921/IMG_3244.heic',
    ),
  },
  {
    id: '202',
    name: 'The Amethyst Hour',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '66 m²',
    price: '₹28,900',
    desc: 'Dusky plum accents, ambient candlelight and a marble-clad ensuite.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947053/IMG_3428.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947029/IMG_3440.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947041/IMG_3435.heic',
    ),
  },
  {
    id: '203',
    name: 'The Celadon Dream',
    tier: 'Deluxe Room',
    guests: '4 Guests',
    size: '72 m²',
    price: '₹31,500',
    desc: 'A serene green-toned sanctuary with a daybed and garden outlook.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947193/IMG_3354.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947156/IMG_3352.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947177/IMG_3374.heic',
    ),
  },
  {
    id: '204',
    name: 'The Rose Quartz',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '69 m²',
    price: '₹30,200',
    desc: 'Soft rose marble, sheer drapery and a private balcony for sunset rituals.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947328/IMG_3301.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947314/IMG_3312.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947302/IMG_3326.heic',
    ),
  },
  {
    id: '205',
    name: 'The Ivory Crescent',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '70 m²',
    price: '₹31,500',
    desc: 'A crescent-shaped reading alcove beneath a vaulted, hand-painted ceiling.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947444/IMG_3274.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947431/IMG_3283.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947417/IMG_3298.heic',
    ),
  },
  {
    id: '301',
    name: 'The Gilded Sanctuary',
    tier: 'Premium Room',
    guests: '4 Guests',
    size: '94 m²',
    price: '₹48,000',
    desc: 'A penthouse-level royal suite with a private plunge pool and 360° views.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947569/IMG_3090.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947543/IMG_3102.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947556/IMG_3127.heic',
    ),
  },
  {
    id: '302',
    name: 'The Saffron Regent',
    tier: 'Premium Room',
    guests: '4 Guests',
    size: '96 m²',
    price: '₹52,000',
    desc: 'Warm saffron tones, a double-height living room and personal butler.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947688/IMG_3141.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947676/IMG_3143.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947662/IMG_3177.heic',
    ),
  },
  {
    id: '303',
    name: 'The Imperial Petal',
    tier: 'Premium Room',
    guests: '4 Guests',
    size: '110 m²',
    price: '₹68,000',
    desc: 'Our crown jewel — a private terrace, champagne bar and dedicated chef.',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947848/IMG_3188.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947836/IMG_3198.heic',
      'https://res.cloudinary.com/oregalqa/image/upload/v1795947818/IMG_3220.heic',
    ),
  },
]

// Cloudinary can transcode the .mov to MP4 on the fly via the f_mp4 flag —
// .mov files often fail to play in Chrome/Firefox/Android otherwise.
export const HERO_VIDEO_MP4 =
  'https://res.cloudinary.com/oregalqa/video/upload/f_mp4/v1795940412/IMG_0261.mov'
export const HERO_VIDEO_MOV =
  'https://res.cloudinary.com/oregalqa/video/upload/v1795940412/IMG_0261.mov'

export const WELCOME_PHOTO =
  'https://res.cloudinary.com/oregalqa/image/upload/v1795942037/IMG_1426.jpg'

export const GALLERY_PHOTOS = img(
  'https://res.cloudinary.com/oregalqa/image/upload/v1795942037/IMG_1426.jpg',
  'https://res.cloudinary.com/oregalqa/image/upload/v1795942083/IMG_1429.jpg',
)
