const mixedList = [
  {
    id: 1,
    name: 'Kashmir',
    tag: 'Mountains',
    description:
      'Srinagar, Dal Lake and spectacular mountain scenery.',
    image: '/images/destination/Kashmir.jpg',
  },

  {
    id: 2,
    name: 'Ladakh',
    tag: 'Mountains',
    description:
      'High-altitude landscapes, monasteries and Pangong Lake.',
    image: '/images/destination/Ladakh.jpg',
  },

  {
    id: 3,
    name: 'Varanasi + Kashi Vishwanath',
    tag: 'Temples',
    description:
      'Ghats, temples and the magical evening Ganga Aarti.',
    image:
      '/images/destination/varanasi-ancient-city-architectuur-bij-zonsondergang-gezien-vanaf-een-boot-op-de-ganges.jpg',
  },

  {
    id: 4,
    name: 'Hampi + Virupaksha Temple',
    tag: 'Heritage',
    description:
      'Ancient ruins scattered through a surreal boulder landscape.',
    image: '/images/destination/hampi-4708210_1280.jpg',
  },

  {
    id: 5,
    name: 'Madurai + Meenakshi Temple',
    tag: 'Temples',
    description:
      'Vibrant city centred around a magnificent temple complex.',
    image: '/images/destination/Tamil Nadu Temple Circuit.jpg',
  },

  {
    id: 6,
    name: 'Rajasthan Desert',
    tag: 'Desert',
    description:
      'Golden sand dunes, historic forts and unforgettable royal heritage.',
    image: '/images/destination/jaislmair.jpg',
  },

  {
    id: 7,
    name: 'Meghalaya',
    tag: 'Nature',
    description:
      'Living root bridges, waterfalls and misty green hills.',
    image: '/images/destination/Meghalaya.jpg',
  },

  {
    id: 8,
    name: 'Kerala Backwaters',
    tag: 'Nature',
    description:
      'Peaceful houseboats, lagoons and lush tropical greenery.',
    image: '/images/destination/Varkala, Kerala.jpg',
  },

  {
    id: 9,
    name: 'Puri + Konark',
    tag: 'Temples',
    description:
      'Sacred pilgrimage sites combined with the magnificent Konark Sun Temple.',
    image: '/images/destination/Puri + Konark.jpg',
  },

  {
    id: 10,
    name: 'Tamil Nadu Temple Circuit',
    tag: 'Temples',
    description:
      "A fascinating trail through some of South India's grandest temples.",
    image: '/images/destination/Tamil Nadu Temple Circuit.jpg',
  },

  {
    id: 11,
    name: 'Andaman Islands',
    tag: 'Islands',
    description:
      'Turquoise waters, tropical beaches and beautiful island scenery.',
    image: '/images/destination/andaman-2413073_1280.jpg',
  },

  {
    id: 12,
    name: 'Sikkim',
    tag: 'Mountains',
    description:
      'Himalayan views, peaceful monasteries and beautiful mountain lakes.',
    image: '/images/destination/sikim.jpg',
  },

  {
    id: 13,
    name: 'Goa',
    tag: 'Beach',
    description:
      'Beautiful beaches, coastal sunsets and a relaxed tropical atmosphere.',
    image: '/images/destination/Goa.jpg',
  },

  {
    id: 14,
    name: 'Golden Temple',
    tag: 'Temples',
    description:
      'Experience the peaceful atmosphere and stunning beauty of Amritsar.',
    image: '/images/destination/golden temple.jpg',
  },

  {
    id: 15,
    name: 'Hampi',
    tag: 'Heritage',
    description:
      'Explore magnificent ancient ruins and the historic landscapes of Hampi.',
    image: '/images/destination/hampi-4708210_1280.jpg',
  },

  {
    id: 16,
    name: 'Mysore',
    tag: 'Heritage',
    description:
      'Royal palaces, colourful markets and the grand heritage of Karnataka.',
    image: '/images/destination/mysore.jpg',
  },

  {
    id: 17,
    name: 'Somnath + Dwarka + Rann of Kutch',
    tag: 'Heritage & Temples',
    description:
      'A unique Gujarat journey combining sacred temples and the spectacular Rann of Kutch.',
    image: '/images/destination/Rann of Kutch, Gujarat.jpg',
  },

  {
    id: 18,
    name: 'Tirupati',
    tag: 'Temples',
    description:
      "One of India's most famous pilgrimage destinations and temple experiences.",
    image: '/images/destination/Tirupati.jpg',
  },

  {
    id: 19,
    name: 'Udaipur',
    tag: 'Heritage',
    description:
      'The City of Lakes, surrounded by magnificent palaces and royal architecture.',
    image: '/images/destination/Udaipur, Rajasthan.jpg',
  },

  {
    id: 20,
    name: 'Ranthambore',
    tag: 'Wildlife',
    description:
      'A thrilling combination of wildlife, forests and the historic Ranthambore Fort.',
    image: '/images/destination/Ranthambore.jpg',
  },
];

const randomList = [
  {
    id: 101,
    name: 'Gokarna',
    tag: 'Beach & Temples',
    description:
      'A quieter coastal escape combining beautiful beaches with temple culture.',
    image: '/images/destination/gokarna.jpg',
  },

  {
    id: 102,
    name: 'Coorg',
    tag: 'Nature',
    description:
      'Coffee plantations, misty hills and peaceful countryside in Karnataka.',
    image: '/images/destination/Coorg, Karnataka.jpg',
  },

  {
    id: 103,
    name: 'Ranthambore',
    tag: 'Wildlife',
    description:
      'A famous tiger reserve surrounded by forests and historic landscapes.',
    image: '/images/destination/Ranthambore.jpg',
  },

  {
    id: 104,
    name: 'Udaipur',
    tag: 'Heritage',
    description:
      'The City of Lakes with beautiful palaces, lakes and royal heritage.',
    image: '/images/destination/Udaipur, Rajasthan.jpg',
  },

  {
    id: 105,
    name: 'Munnar',
    tag: 'Nature',
    description:
      'Rolling green tea gardens, cool weather and peaceful mountain scenery.',
    image: '/images/destination/munnar-3992529_1280.jpg',
  },

  {
    id: 106,
    name: 'Rameswaram',
    tag: 'Beach & Temples',
    description:
      'A sacred pilgrimage destination surrounded by beautiful coastal scenery.',
    image: '/images/destination/Temples-In-Rameswaram-988457754.jpg',
  },

  {
    id: 107,
    name: 'Khajuraho',
    tag: 'Heritage',
    description:
      'Extraordinary medieval temples famous for their detailed stone carvings.',
    image: '/images/destination/Khajuraho, Madhya Pradesh.jpg',
  },

  {
    id: 108,
    name: 'Amritsar + Golden Temple',
    tag: 'Temples',
    description:
      'Explore the magnificent Golden Temple and the historic city of Amritsar.',
    image: '/images/destination/golden temple.jpg',
  },

  {
    id: 109,
    name: 'Mysore',
    tag: 'Heritage',
    description:
      'Royal architecture, colourful markets and the famous Mysore Palace.',
    image: '/images/destination/mysore.jpg',
  },

  {
    id: 110,
    name: 'Tirupati',
    tag: 'Temples',
    description:
      'A spiritual journey to one of the most visited pilgrimage sites in India.',
    image: '/images/destination/Tirupati.jpg',
  },

  {
    id: 111,
    name: 'Somnath & Dwarka',
    tag: 'Temples',
    description:
      'Discover two important pilgrimage destinations along Gujarat’s western coast.',
    image: '/images/destination/Rann of Kutch, Gujarat.jpg',
  },

  {
    id: 112,
    name: 'Varanasi',
    tag: 'Temples & Culture',
    description:
      'Experience ancient ghats, spiritual traditions and the Ganga Aarti.',
    image:
      '/images/destination/varanasi-ancient-city-architectuur-bij-zonsondergang-gezien-vanaf-een-boot-op-de-ganges.jpg',
  },
];

module.exports = {
  mixedList,
  randomList,
};