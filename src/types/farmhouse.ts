// MEDIA ASSETS TAG - CUSTOMIZATION GUIDE
// Each farm house has 7 images and 3 videos
//
// FARM IMAGE URL: Replace URLs in images[] array with your farm photos
// FARM VIDEO URL: Replace URLs in videos[] array with YouTube/Vimeo embeds
// MAP URL EMBED: Replace mapUrl property with your Google Maps location
// PHONE NUMBER: Phone is stored in phone property (used for WhatsApp)
//
// Total: 42 images and 18 videos across all 6 farm houses
//
// Example structure:
// 'FarmName': {
//   images: ['URL1', 'URL2', ...],  // FARM IMAGE URLS HERE
//   videos: ['VIMEO_URL1', 'VIMEO_URL2', ...], // FARM VIDEO URLS HERE
//   mapUrl: 'GOOGLE_MAPS_URL', // MAP URL HERE
//   phone: 'PHONE_NUMBER' // PHONE NUMBER HERE
// }

export interface FarmHouse {
  id: string;
  name: string;
  instagram: string;
  mapUrl: string;
  images: string[];
  videos: string[];
  description: string;
  amenities: string[];
  price: number;
  phone: string;
}

export const farmHousesData: Record<string, FarmHouse> = {
  'Nature': {
    id: 'nature',
    name: 'Nature',
    instagram: 'https://www.instagram.com/natureretreatbyv1',
    mapUrl: 'https://maps.app.goo.gl/HB58rYCwFJYtmNbU7',
    price: 5000,
    phone: '7981634286',
    images: [
      "https://scontent.cdninstagram.com/v/t51.29350-15/446212204_1354210518593110_6868614334719491214_n.jpg?stp=c216.0.648.648a_dst-jpg_e35_s640x640_tt6&_nc_cat=100&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=Ivn1i5izrtgQ7kNvwHg1lzj&_nc_oc=AdmEmJZw_DX4s2h3lErVb5p0E-ADbBMOcjuyA_o5hrs9jNTg8ctSk1iElUN3oSEmyF4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=bY5v1MiVtgoZ0kZLI84ijg&oh=00_Afjcr6dqnwcwpraie4cWsP1NQe7apdgu7KiVYKOMlp7dhw&oe=69174C21",
      'https://scontent.cdninstagram.com/v/t51.29350-15/446121968_1026850095524893_4954106849493290988_n.jpg?stp=c216.0.648.648a_dst-jpg_e35_s640x640_tt6&_nc_cat=101&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=UFySIFQ1E84Q7kNvwHP4IEq&_nc_oc=AdlGY0Y3Z8Vnx7WADuxakYo7QmozvFtYEdegL7e0Xli24MM9RUX_PDJvr53TjPftaBM&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=9SoUCwA_LDmbkrYZlUxdSw&oh=00_AfhSXctl-xEuHD9hTGbiLFFgaL7rGuXxRMxt4VxAgiVqtg&oe=691738BB',
      'https://scontent.cdninstagram.com/v/t51.29350-15/441314677_1150992836044884_5151201407881345875_n.jpg?stp=c216.0.648.648a_dst-jpg_e35_s640x640_tt6&_nc_cat=104&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=xGfJ-6t6H6IQ7kNvwE2_N8L&_nc_oc=AdnFk2433aHAcVRhGFdTwUCxkOAPtQeBbxVIBiv4Cf1YGFJIZepkBAENfWDkb5Cs9Lo&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=yM1ZzXmx9GPqCeMjIseP1A&oh=00_Afg28cnsszp2oBujV7Ks7dCzYnwzCxG855dt2iLavm2xWQ&oe=691748D9',
      'https://scontent.cdninstagram.com/v/t51.29350-15/441343226_1493115624911773_4705152416642819214_n.jpg?stp=c216.0.648.648a_dst-jpg_e35_s640x640_tt6&_nc_cat=102&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=q9Ljtf-evdYQ7kNvwGMjhu-&_nc_oc=AdnaCwXgR9MGzjwmaeCTJ4LI5EzF2Sp-yAp9B_skxURIaPmlGIBrLqktILqH75x4Bpw&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=o1MwE0kkq-RT6WFnEGpA9A&oh=00_AfiRh71RWC0K_v8HviyAf44cE7lGnCWYgsC445-2qJNtqg&oe=69175484',
      'https://scontent.cdninstagram.com/v/t51.29350-15/441232688_3124288501041769_2537943900388571603_n.jpg?stp=c216.0.648.648a_dst-jpg_e35_s640x640_tt6&_nc_cat=105&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=HniFZxs0BIMQ7kNvwHs1aMv&_nc_oc=AdmFi-Je18-cIUuouaEzkDu-t24LmHOZR4L77HbdAsBT5C4g_Tzbzky_vNQ_kbP73Is&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=ltsNcZ6jGPaymYAaAmNc4A&oh=00_AfiqBbMm4P05S1_oBZ5acBmdWXXVW-RHUuMpIXiYbQfTVA&oe=691737F8',
      'https://scontent.cdninstagram.com/v/t51.29350-15/448474422_435075772727561_3269369846439539625_n.jpg?stp=c191.0.576.575a_dst-jpg_e35_s640x640_tt6&amp;_nc_cat=103&amp;ccb=1-7&amp;_nc_sid=18de74&amp;efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&amp;_nc_ohc=jFxz7OmOCwUQ7kNvwFFrvsz&amp;_nc_oc=AdmmXwqDr6muiKEsa_sL5ozsUS-sPG05PhUL7tZu7LrbcWCiwM8L9NjjUdewWwVgIs8&amp;_nc_zt=23&amp;_nc_ht=scontent.cdninstagram.com&amp;_nc_gid=tmplETyOl2MwcaFRk3okAw&amp;oh=00_AfhZexTiwfDp5s4bHhe9SLXVWRAM25kEovjwDyccfvi_Gw&amp;oe=69174FBB'
    ],
    videos: [
      'https://instagram.fhyd5-2.fna.fbcdn.net/o1/v/t2/f2/m367/AQN2YPXs0BvcFA55zWC9SiVn2A6jv6u5Q5PBv5x28C2Mf2xNxRUH1xg2Z3BxDxIWedcT7L2fYVHnegBg_Y2mfZCIIJaJMSHvASCLzAY.mp4',
      'https://instagram.fhyd5-2.fna.fbcdn.net/o1/v/t2/f2/m367/AQN2YPXs0BvcFA55zWC9SiVn2A6jv6u5Q5PBv5x28C2Mf2xNxRUH1xg2Z3BxDxIWedcT7L2fYVHnegBg_Y2mfZCIIJaJMSHvASCLzAY.mp4',
      'https://instagram.fhyd5-2.fna.fbcdn.net/o1/v/t2/f2/m367/AQO75nWgZ8Giwu01tcv1dNiXLl8QhNlDTdRimoeH5WW4akDnkMhGJ0zykwmjBnO4kRSK1qR0Z10l9qAABKhTc75jnNi-tdY-oDm94iE.mp4'
    ],
    description: 'Experience luxury surrounded by nature. Our Nature Retreat offers an unparalleled escape from city life with world-class amenities, pristine landscapes, and unforgettable memories. Perfect for intimate gatherings, corporate events, or peaceful family getaways.',
    amenities: ['Swimming Pool', 'Bonfire', 'Cycling Track', 'Projector & Outdoor Screening', 'Fully Air-Conditioned Bedrooms', 'Landscaped Gardens', 'BBQ Area', 'Indoor Games']
  },
  'Casablanca': {
    id: 'casablanca',
    name: 'Casablanca',
    instagram: 'https://www.instagram.com/casablancabyv1',
    mapUrl: 'https://maps.app.goo.gl/cAxaL9UKFboKKSuz7',
    price: 6000,
    phone: '7981634286',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg',
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg',
      'https://images.pexels.com/photos/2670135/pexels-photo-2670135.jpeg',
      'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
      'https://images.pexels.com/photos/2506988/pexels-photo-2506988.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
    ],
    videos: [
      'https://player.vimeo.com/video/273896821?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/237239097?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/158620872?background=1&autoplay=1&loop=1&byline=0&title=0'
    ],
    description: 'Step into Mediterranean elegance at Casablanca. Inspired by Moroccan architecture and luxury, this premium villa offers stunning white-washed aesthetics, lush greenery, and state-of-the-art facilities for an extraordinary experience.',
    amenities: ['Swimming Pool', 'Bonfire', 'Cycling Track', 'Projector & Outdoor Screening', 'Fully Air-Conditioned Bedrooms', 'Rooftop Lounge', 'Spa & Wellness', 'Private Chef Available']
  },
  'Santorini': {
    id: 'santorini',
    name: 'Santorini',
    instagram: 'https://www.instagram.com/santorini_farmhousebyv1',
    mapUrl: 'https://maps.app.goo.gl/8ZAKXUsxyshtnL249',
    price: 7000,
    phone: '7981634286',
    images: [
      'https://images.pexels.com/photos/2417842/pexels-photo-2417842.jpeg',
      'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg',
      'https://images.pexels.com/photos/2459/stairs-home-loft-lifestyle.jpg',
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg',
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg',
      'https://images.pexels.com/photos/2886937/pexels-photo-2886937.jpeg',
      'https://images.pexels.com/photos/3555615/pexels-photo-3555615.jpeg'
    ],
    videos: [
      'https://player.vimeo.com/video/273896821?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/237239097?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/158620872?background=1&autoplay=1&loop=1&byline=0&title=0'
    ],
    description: 'Inspired by the Greek island paradise, Santorini brings white-washed luxury and azure blue accents to Hyderabad. Enjoy breathtaking views, elegant architecture, and premium hospitality in this exclusive retreat.',
    amenities: ['Swimming Pool', 'Bonfire', 'Cycling Track', 'Projector & Outdoor Screening', 'Fully Air-Conditioned Bedrooms', 'Infinity Pool', 'Sunset Deck', 'Wine Cellar']
  },
  'Creek Valley': {
    id: 'creek-valley',
    name: 'Creek Valley',
    instagram: 'https://www.instagram.com/creekvalleybyv1',
    mapUrl: 'https://maps.app.goo.gl/eaL2h2bxEwaTDZVb6',
    price: 8000,
    phone: '7981634286',
    images: [
      'https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg',
      'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
      'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
      'https://images.pexels.com/photos/2102597/pexels-photo-2102597.jpeg',
      'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
      'https://images.pexels.com/photos/1486064/pexels-photo-1486064.jpeg'
    ],
    videos: [
      'https://player.vimeo.com/video/273896821?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/237239097?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/158620872?background=1&autoplay=1&loop=1&byline=0&title=0'
    ],
    description: 'Nestled along a serene creek, this valley retreat offers tranquility and luxury in perfect harmony. Ideal for those seeking peace, natural beauty, and modern comforts in an idyllic countryside setting.',
    amenities: ['Swimming Pool', 'Bonfire', 'Cycling Track', 'Projector & Outdoor Screening', 'Fully Air-Conditioned Bedrooms', 'Creek-side Seating', 'Nature Trails', 'Outdoor Yoga Deck']
  },
  'Le Ceilo': {
    id: 'le-ceilo',
    name: 'Le Ceilo',
    instagram: 'https://www.instagram.com/farm_houses_by_v1h',
    mapUrl: 'https://maps.app.goo.gl/HB58rYCwFJYtmNbU7',
    price: 9000,
    phone: '7981634286',
    images: [
      'https://images.pexels.com/photos/1797393/pexels-photo-1797393.jpeg',
      'https://images.pexels.com/photos/3214161/pexels-photo-3214161.jpeg',
      'https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg',
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg',
      'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg',
      'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg'
    ],
    videos: [
      'https://player.vimeo.com/video/273896821?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/237239097?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/158620872?background=1&autoplay=1&loop=1&byline=0&title=0'
    ],
    description: 'Le Ceilo represents the pinnacle of luxury farm living. With its contemporary design, premium amenities, and attention to detail, this villa promises an unforgettable experience for the discerning guest.',
    amenities: ['Swimming Pool', 'Bonfire', 'Cycling Track', 'Projector & Outdoor Screening', 'Fully Air-Conditioned Bedrooms', 'Sky Lounge', 'Helipad Access', 'Concierge Service']
  },
  'Dream Land Farm Stay': {
    id: 'dreamland',
    name: 'Dream Land Farm Stay',
    instagram: 'https://www.instagram.com/dreamlandfarmstaybyv1',
    mapUrl: 'https://maps.app.goo.gl/8ZAKXUsxyshtnL249',
    price: 10000,
    phone: '7981634286',
    images: [
      'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg',
      'https://images.pexels.com/photos/2115367/pexels-photo-2115367.jpeg',
      'https://images.pexels.com/photos/276671/pexels-photo-276671.jpeg',
      'https://images.pexels.com/photos/2102582/pexels-photo-2102582.jpeg',
      'https://images.pexels.com/photos/2351290/pexels-photo-2351290.jpeg',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg',
      'https://images.pexels.com/photos/1438834/pexels-photo-1438834.jpeg'
    ],
    videos: [
      'https://player.vimeo.com/video/273896821?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/237239097?background=1&autoplay=1&loop=1&byline=0&title=0',
      'https://player.vimeo.com/video/158620872?background=1&autoplay=1&loop=1&byline=0&title=0'
    ],
    description: 'Live your dream at our signature Dream Land Farm Stay. Combining rustic charm with modern luxury, this property offers sprawling gardens, premium facilities, and warm hospitality for the perfect countryside escape.',
    amenities: ['Swimming Pool', 'Bonfire', 'Cycling Track', 'Projector & Outdoor Screening', 'Fully Air-Conditioned Bedrooms', 'Farm Experience', 'Kids Play Area', 'Pet Friendly']
  }
};
