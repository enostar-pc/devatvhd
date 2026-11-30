/**
 * DEVA TV - Global Channel Configuration
 * Updated with official YouTube (@devatvin), Elanthavilai address, and contact numbers.
 */
const CHANNEL_CONFIG = {
  // Channel Identity
  name: "DEVA TV",
  channelFullName: "Deva TV HD - St. Devasahayam Television",
  tagline: "Voice of Faith, Light of Hope",
  tamilTagline: "அருள் தரும் தேவ குரல் | புனித தேவசகாயம் தொலைக்காட்சி",
  shortDesc: "Deva TV is a 24x7 Christian Devotional & Cultural Television Channel broadcasting Live Tamil Holy Masses, Saint Devasahayam devotions, biblical animated stories, church festivals, novenas, and sacred hymns from Kanyakumari to homes worldwide.",

  // Live Streaming Settings (YouTube: @devatvin)
  youtubeStream: {
    enabled: true,
    channelHandle: "@devatvin",
    channelUrl: "https://www.youtube.com/@devatvin",
    videoId: "live_stream"
  },
  hlsStream: {
    enabled: false,
    url: "https://stream.devatvhd.in/live/stream.m3u8"
  },

  // Contact & Studio Info (Official data)
  contact: {
    landmark: "Near St. George's Kurusady",
    village: "Elanthavilai",
    postOffice: "Thickanamcode",
    town: "Neyyoor",
    district: "Kanyakumari District",
    state: "Tamil Nadu",
    pincode: "629804",
    address: "Deva TV Media Centre, Near St. George's Kurusady, Elanthavilai, Thickanamcode, Neyyoor, Kanyakumari District, Tamil Nadu - 629804",
    phone1: "083444 68696",
    phone2: "+91 63794 88536",
    prayerHotline: "+91 83444 68696",
    whatsapp: "+91 83444 68696",
    email: "devatvin@gmail.com",
    prayerEmail: "devatvin@gmail.com",
    sponsorEmail: "devatvin@gmail.com",
    website: "https://devatvhd.in"
  },

  // Social Links
  social: {
    youtube: "https://www.youtube.com/@devatvin",
    facebook: "https://facebook.com/devatvin",
    instagram: "https://instagram.com/devatvin",
    whatsapp: "https://wa.me/918344468696",
    playStore: "https://play.google.com/store/apps/details?id=com.devatv.app"
  },

  // Donation / Bank Details
  donation: {
    trustName: "DEVA TV BROADCASTING",
    bankName: "State Bank of India",
    branch: "Thickanamcode / Neyyoor Branch, Kanyakumari",
    accountNumber: "394820110482",
    ifscCode: "SBIN0003841",
    upiId: "8344468696@upi",
    qrNote: "Scan with any UPI app (GPay, PhonePe, Paytm, BHIM to 8344468696)"
  },

  // Television Broadcast Availability
  dthPlatforms: [
    { name: "Deva TV HD App", channelNo: "Play Store & Android TV", quality: "Full HD", icon: "tv" },
    { name: "YouTube Live", channelNo: "@devatvin (24x7)", quality: "1080p 60fps", icon: "wifi" },
    { name: "JioTV / JioFiber", channelNo: "Deva TV Channel", quality: "Full HD", icon: "wifi" },
    { name: "Kanyakumari Local Cable", channelNo: "Channel 108", quality: "Digital", icon: "cast" },
    { name: "TCCL / SCV Cable", channelNo: "Channel 244", quality: "Digital", icon: "cast" },
    { name: "Siti Cable", channelNo: "Channel 198", quality: "Digital", icon: "cast" }
  ],

  // Daily Schedule Programs
  schedule: [
    { id: 1, time: "05:30 AM", title: "Morning Prayer & Holy Rosary", tamilTitle: "விடியல் ஜெபமாலை மன்றாட்டு", category: "Prayer", host: "St. George Kurusady", duration: "30 min" },
    { id: 2, time: "06:00 AM", title: "Word of Grace & Reflection", tamilTitle: "அருள்வாக்கு விடியல் தியானம்", category: "Meditation", host: "Fr. Celebrant", duration: "30 min" },
    { id: 3, time: "06:30 AM", title: "Holy Mass Live from Shrine", tamilTitle: "திருப்பலி நேரலை (நேரலை ஒளிபரப்பு)", category: "Holy Mass", host: "Diocese Priests", duration: "60 min", isLive: true },
    { id: 4, time: "07:30 AM", title: "St. Devasahayam Novena & History", tamilTitle: "புனித தேவசகாயம் நவநாள் & வரலாறு", category: "Prayer", host: "Shrine Fathers", duration: "30 min" },
    { id: 5, time: "08:00 AM", title: "Bible Insight & Spiritual Exposition", tamilTitle: "வேத ஆராய்ச்சி விளக்கம்", category: "Biblical", host: "Spiritual Team", duration: "45 min" },
    { id: 6, time: "08:45 AM", title: "Tamil Christian Devotional Hymns", tamilTitle: "அருள்நாத பக்திப் பாடல்கள்", category: "Music", host: "Deva TV Choir", duration: "45 min" },
    { id: 7, time: "09:30 AM", title: "Animated Bible Stories in Tamil", tamilTitle: "விவிலிய கதைகள் (அனிமேஷன்)", category: "Kids", host: "Uncle David & Team", duration: "30 min" },
    { id: 8, time: "10:00 AM", title: "St. George Kurusady Special Devotion", tamilTitle: "புனித கிகோரியார் குருசடி வழிபாடு", category: "Prayer", host: "Elanthavilai Priests", duration: "45 min" },
    { id: 9, time: "11:00 AM", title: "Testimonies & Healing Prayers", tamilTitle: "விசுவாச சாட்சியங்களும் சுகமளிக்கும் ஜெபமும்", category: "Testimony", host: "Intercessory Team", duration: "60 min" },
    { id: 10, time: "12:00 PM", title: "Noon Angelus & Shrine Mass", tamilTitle: "மூவேளை ஜெபம் & நண்பகல் திருப்பலி", category: "Holy Mass", host: "Shrine Celebrants", duration: "60 min" },
    { id: 11, time: "01:00 PM", title: "Tamil Church History & Shrines", tamilTitle: "வரலாற்று சிறப்புமிக்க தமிழக ஆலயங்கள்", category: "Docuseries", host: "Deva TV Media", duration: "60 min" },
    { id: 12, time: "02:00 PM", title: "Youth Inspiration & Faith Talks", tamilTitle: "இளைஞர் விசுவாச களம்", category: "Youth", host: "Youth Ministry", duration: "45 min" },
    { id: 13, time: "03:00 PM", title: "Divine Mercy Chaplet Live", tamilTitle: "இறை இரக்கத்தின் ஜெபமாலை நேரலை", category: "Prayer", host: "Convent Sisters", duration: "30 min" },
    { id: 14, time: "03:30 PM", title: "Stories of Jesus & Parables (Tamil)", tamilTitle: "இயேசுவின் உவமைகள் (தமிழ்)", category: "Kids", host: "Media Team", duration: "45 min" },
    { id: 15, time: "04:30 PM", title: "Christian Family Counseling", tamilTitle: "குடும்ப அமைதி நல்வழி", category: "Family", host: "Counselor Team", duration: "45 min" },
    { id: 16, time: "05:30 PM", title: "Evening Worship & Chants", tamilTitle: "மாலை ஆராதனை கீதங்கள்", category: "Worship", host: "Parish Choir", duration: "30 min" },
    { id: 17, time: "06:00 PM", title: "Evening Rosary & Intentions", tamilTitle: "மாலை ஜெபமாலை மன்றாட்டு", category: "Prayer", host: "Fathers & Sisters", duration: "30 min" },
    { id: 18, time: "06:30 PM", title: "Evening Holy Mass Live", tamilTitle: "மாலை திருப்பலி நேரலை", category: "Holy Mass", host: "Live Broadcast", duration: "60 min" },
    { id: 19, time: "07:30 PM", title: "Catholic World & Regional News", tamilTitle: "கிறிஸ்தவ செய்திகள்", category: "News", host: "News Desk", duration: "30 min" },
    { id: 20, time: "08:00 PM", title: "Night Eucharistic Adoration & Blessing", tamilTitle: "நற்கருணை ஆசீர்வாதம் & ஆராதனை", category: "Adoration", host: "Fr. Celebrant", duration: "60 min" },
    { id: 21, time: "09:00 PM", title: "Life of Saints (Saint Devasahayam)", tamilTitle: "புனிதர் வாழ்வும் வழியும்", category: "Teachings", host: "Historians & Fathers", duration: "45 min" },
    { id: 22, time: "09:45 PM", title: "Night Compline & Pastoral Benediction", tamilTitle: "இரவு ஜெபமும் அருளாசீரும்", category: "Prayer", host: "Deva TV Fathers", duration: "45 min" }
  ],

  // Online Services (Mass Sponsoring, Bookings)
  services: [
    {
      id: "church_feast_live",
      title: "Church Festival Live Telecast",
      tamilTitle: "பங்கு திருவிழா நேரலை ஒளிபரப்பு",
      description: "Book complete multi-camera HD live broadcast for your parish feast, flag hoisting, car procession, and solemn high mass on Deva TV YouTube and Cable.",
      suggestedOffering: 5000,
      image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "mass_sponsor",
      title: "Holy Mass Sponsorship",
      tamilTitle: "திருப்பலி ஒப்புக்கொடுத்தல்",
      description: "Sponsor a daily Holy Mass telecast live on Deva TV for your family's blessings, thanksgiving, or departed souls.",
      suggestedOffering: 1000,
      image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "rosary_sponsor",
      title: "Holy Rosary Sponsorship",
      tamilTitle: "ஜெபமாலை மன்றாட்டு",
      description: "Have your special prayer petitions recited during the daily broadcast of the Holy Rosary with names displayed on screen.",
      suggestedOffering: 500,
      image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "birthday_wishes",
      title: "Birthday Blessings on TV",
      tamilTitle: "பிறந்தநாள் நல்வாழ்த்து",
      description: "Telecast birthday greetings with photo, name, and special pastoral prayer on Deva TV throughout the day.",
      suggestedOffering: 750,
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "wedding_anniversary",
      title: "Wedding Anniversary Telecast",
      tamilTitle: "திருமண நாள் வாழ்த்து",
      description: "Celebrate marriage milestones with couple photos, family greetings, and special prayers broadcast on Deva TV.",
      suggestedOffering: 1000,
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "memorial_anjali",
      title: "Remembrance / Memorial Anjali",
      tamilTitle: "நினைவாஞ்சலி ஒளிபரப்பு",
      description: "Honor departed loved ones with a commemorative photo, obituary message, and prayers telecast on their anniversary.",
      suggestedOffering: 1500,
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
    }
  ],

  // Featured Shows
  shows: [
    {
      id: "show-1",
      title: "Animated Bible Stories in Tamil",
      tamilTitle: "விவிலிய கதைகள் (தமிழ் அனிமேஷன்)",
      category: "Kids & Animation",
      episodes: 65,
      duration: "20m",
      thumbnail: "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=600&q=80",
      description: "Captivating animated Bible stories including the Baptism of Jesus, Parables, and Three Wise Men in pure Tamil."
    },
    {
      id: "show-2",
      title: "St. Devasahayam Life & Legacy",
      tamilTitle: "புனித தேவசகாயம் வாழ்வும் வழியும்",
      category: "Documentary & Saint History",
      episodes: 28,
      duration: "35m",
      thumbnail: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
      description: "In-depth documentary series on Saint Devasahayam Pillai's martyrdom and canonization from Kanyakumari."
    },
    {
      id: "show-3",
      title: "Tamil Parish Feasts & Celebrations",
      tamilTitle: "பங்கு பெருவிழா நேரலைத் தொகுப்பு",
      category: "Feasts & Live Events",
      episodes: 84,
      duration: "90m",
      thumbnail: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&w=600&q=80",
      description: "High-definition recordings of historic church feasts, flag hoisting, car processions, and pontifical masses across South Tamil Nadu."
    },
    {
      id: "show-4",
      title: "Divine Mercy Chaplet & Adoration",
      tamilTitle: "இறை இரக்கத்தின் மணிநேரம்",
      category: "Adoration & Prayer",
      episodes: 120,
      duration: "30m",
      thumbnail: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=600&q=80",
      description: "Daily 3:00 PM Divine Mercy chaplet and Eucharistic adoration with intercessory petitions."
    },
    {
      id: "show-5",
      title: "St. George Kurusady Special Devotions",
      tamilTitle: "புனித கிகோரியார் குருசடி வழிபாடு",
      category: "Devotion",
      episodes: 52,
      duration: "40m",
      thumbnail: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=600&q=80",
      description: "Devotional services, novenas, and blessings from St. George Kurusady, Elanthavilai."
    },
    {
      id: "show-6",
      title: "Soulful Tamil Christian Hymns",
      tamilTitle: "அருள்நாத பக்திப் பாடல்கள்",
      category: "Sacred Music",
      episodes: 95,
      duration: "25m",
      thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
      description: "Traditional Tamil Catholic hymns, choir recordings, and newly composed prayer songs."
    }
  ],

  // Deva Mart Products
  martProducts: [
    {
      id: "prod-1",
      name: "Holy Bible (Tamil Roman Catholic Edition)",
      tamilName: "திருவிவிலியம் (பொது மொழிபெயர்ப்பு)",
      price: 450,
      category: "Bibles & Books",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80",
      rating: 5.0,
      inStock: true
    },
    {
      id: "prod-2",
      name: "St. Devasahayam Blessed Statue & Frame",
      tamilName: "புனித தேவசகாயம் திருவுருவ படம்",
      price: 490,
      category: "Frames & Statues",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=500&q=80",
      rating: 5.0,
      inStock: true
    },
    {
      id: "prod-3",
      name: "Handcrafted Olive Wood Rosary with Pouch",
      tamilName: "மர ஜெபமாலை பேழையுடன்",
      price: 320,
      category: "Rosaries",
      image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=500&q=80",
      rating: 4.9,
      inStock: true
    },
    {
      id: "prod-4",
      name: "St. George Protection Medal & Wall Cross",
      tamilName: "புனித கிகோரியார் பதக்கம் & சிலுவை",
      price: 350,
      category: "Medals & Crosses",
      image: "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=500&q=80",
      rating: 4.9,
      inStock: true
    },
    {
      id: "prod-5",
      name: "Deva TV Prayer & Hymnal Book (Tamil)",
      tamilName: "தேவா டிவி பாடல் & ஜெப புத்தகம்",
      price: 180,
      category: "Bibles & Books",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=80",
      rating: 4.8,
      inStock: true
    },
    {
      id: "prod-6",
      name: "Sanctuary Devotional Candles Set",
      tamilName: "அர்ப்பணிப்பு வாசனை மெழுகுவர்த்தி",
      price: 320,
      category: "Sanctuary Items",
      image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=500&q=80",
      rating: 4.7,
      inStock: true
    }
  ]
};
