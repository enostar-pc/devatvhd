import { getSecureStreamUrl } from '../utils/security';

export const CHANNEL_CONFIG = {
  // Channel Identity
  name: "DEVA TV",
  channelFullName: "Deva TV HD - St. Devasahayam Television",
  tagline: "Voice of Faith, Light of Hope",
  tamilTagline: "அருள் தரும் தேவ குரல் | புனித தேவசகாயம் தொலைக்காட்சி",
  shortDesc: "Deva TV is a 24x7 Christian Devotional & Cultural Television Channel broadcasting Live from Kanyakumari to homes worldwide.",

  // Animated Logo Settings
  // Using 744 frames from D:\DEVA TV LOGO\Pre-comp 1
  animatedLogo: {
    enabled: true, // Now ACTIVE with your custom 744-frame logo sequence!
    mode: "sequence", // 'sequence' | 'gif' | 'video' | 'fallback'
    sequence: {
      folder: "/logo-sequence/",
      prefix: "Pre-comp 1_",
      extension: ".png",
      startFrame: 1,
      totalFrames: 744,
      fps: 25,
      padZeroes: 5 // e.g. Pre-comp 1_00001.png to Pre-comp 1_00744.png
    },
    singleFile: "/logo.gif",
    videoFile: "/logo.webm"
  },

  // Live Streaming Settings (HLS Direct Broadcast & YouTube Backup)
  liveStreamType: "hls", // "hls" | "youtube"
  hlsStream: {
    enabled: true,
    name: "Deva TV HD Direct Live",
    token: "2c160c043b4f455538214f405a42667e673034d993c5c993acada1c6f6eeefd9fae8a0f7e70a0e1b5f5127683e",
    get url() {
      return getSecureStreamUrl(this.token);
    }
  },
  youtubeStream: {
    enabled: true,
    channelHandle: "@devatvin",
    channelId: "UCtqDOPTpuo7Yoi2sGiqGxqQ",
    channelUrl: "https://www.youtube.com/@devatvin",
    // Latest broadcast video ID from @devatvin feed
    videoId: "ZQO6hPNUWKY", 
    liveEmbedUrl: "https://www.youtube-nocookie.com/embed/ZQO6hPNUWKY?autoplay=1&mute=0"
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
    website: "https://devatvhd.in",
    googleMapsUrl: "https://www.google.com/maps/place/Deva+Tv/@8.2118295,77.2894792,19z/data=!4m6!3m5!1s0x3b04f94a25555555:0xe4e4d7de5d89483d!8m2!3d8.2118295!4d77.2894792!16s%2Fg%2F11y76n6hyw",
    mapEmbedUrl: "https://maps.google.com/maps?q=8.2118295,77.2894792+(Deva+Tv)&hl=en&z=18&output=embed",
    coordinates: {
      lat: 8.2118295,
      lng: 77.2894792
    }
  },

  // Social Links
  social: {
    youtube: "https://www.youtube.com/@devatvin",
    facebook: "https://www.facebook.com/devatvhd.in",
    instagram: "https://www.instagram.com/deva_tv_hd/",
    instagramHandle: "@deva_tv_hd",
    instagramQr: "/images/instagram-qr.png",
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
    { name: "Deva TV HD App", channelNo: "(24x7)", quality: "Full HD", icon: "Tv" },
    { name: "YouTube Live", channelNo: "@devatvin (24x7)", quality: "1080p 60fps", icon: "Wifi" },
    { name: "TAC TV", channelNo: "Deva TV Channel", quality: "Full HD", icon: "Wifi" },
    { name: "Kanyakumari Local Cable", channelNo: "Channel 108", quality: "Digital", icon: "Cast" },
    { name: "TCCL / SCV Cable", channelNo: "Channel 244", quality: "Digital", icon: "Cast" },
    { name: "Siti Cable", channelNo: "Channel 198", quality: "Digital", icon: "Cast" }
  ],

  // Daily Schedule Programs (Official Deva TV Program Lineup)
  schedule: [
    { id: 1, time: "05:00 AM", title: "Suprabadam", tamilTitle: "காலை சுப்ரபாதம் & திருப்பள்ளி எழுச்சி", category: "Prayer", host: "Deva TV", duration: "60 min", image: "/images/schedule/suprabadam.jpg" },
    { id: 2, time: "06:00 AM", title: "Morning Prayer by Father", tamilTitle: "தந்தை வழங்கும் விடியல் ஆசீர்வாத ஜெபம்", category: "Prayer", host: "Priest / Father", duration: "10 min" , image: "/images/schedule/morning-prayer.jpg" },
    { id: 3, time: "06:10 AM", title: "Daily Rosary", tamilTitle: "தினசரி காலை ஜெபமாலை மன்றாட்டு", category: "Prayer", host: "Deva TV Intercessors", duration: "50 min" , image: "/images/rosary-sponsorship.png" },
    { id: 4, time: "07:00 AM", title: "Arul Thedal Holy Mass", tamilTitle: "அருள் தேடல் திருப்பலி நேரலை", category: "Holy Mass", host: "Celebrant Priest", duration: "60 min", isLive: true , image: "/images/church-festival-live.jpg" },
    { id: 5, time: "08:00 AM", title: "Saints History", tamilTitle: "புனிதர்கள் வரலாறு (புனித தேவசகாயம் & திருச்சபை புனிதர்கள்)", category: "Saints", host: "Deva TV Media", duration: "180 min" , image: "/images/saint-devasahayam.jpg" },
    { id: 6, time: "11:00 AM", title: "Yesuvai Kanbom Program", tamilTitle: "இயேசுவைக் காண்போம் நற்செய்தி நிகழ்ச்சி", category: "Teachings", host: "Bro. Yesudas", duration: "60 min" , image: "/images/schedule/yesuvai-kanbom.jpg" },
    { id: 7, time: "12:00 PM", title: "KC Trichy Holy Mass", tamilTitle: "திருச்சி KC நண்பகல் திருப்பலி நேரலை", category: "Holy Mass", host: "KC Trichy Celebrants", duration: "120 min", isLive: true , image: "/images/schedule/trichy-mass.jpg" },
    { id: 8, time: "02:00 PM", title: "Bible Movies", tamilTitle: "விவிலியத் திரைப்படங்கள் (காவிய சினிமா)", category: "Movies", host: "Deva TV Cinema Desk", duration: "210 min" , image: "/images/schedule/bible-movies.jpg" },
    { id: 9, time: "05:30 PM", title: "Children's Time", tamilTitle: "சிறுவர் நேரம் (விவிலியக் கதைகள் & பாடல்கள்)", category: "Kids", host: "Children Ministry", duration: "30 min" , image: "/images/schedule/children-time.jpg" },
    { id: 10, time: "06:00 PM", title: "Evening Rosary", tamilTitle: "மாலை ஜெபமாலை மன்றாட்டு", category: "Prayer", host: "St. George Kurusady", duration: "60 min" , image: "/images/schedule/evening-rosary.jpg" },
    { id: 11, time: "07:00 PM", title: "Saints History", tamilTitle: "புனிதர்களின் வரலாறு & திருத்தூதர் பணி", category: "Saints", host: "Deva TV Media", duration: "60 min" , image: "/images/schedule/saints-history.jpg" },
    { id: 12, time: "08:00 PM", title: "Vailankanni Holy Mass", tamilTitle: "வேளாங்கண்ணி பேராலய மாலை திருப்பலி நேரலை", category: "Holy Mass", host: "Vailankanni Shrine Priests", duration: "60 min", isLive: true , image: "/images/schedule/vailankanni-mass.jpg" },
    { id: 13, time: "09:00 PM", title: "Malayalam Devotional Songs", tamilTitle: "மலையாள பக்தி கீதங்கள் (Malayalam Devotional Songs)", category: "Music", host: "Deva TV Choir", duration: "30 min" , image: "/images/schedule/malayalam-songs.jpg" },
    { id: 14, time: "09:30 PM", title: "Eucharistic Adoration", tamilTitle: "நற்கருணை ஆராதனை & ஆசீர்வாதம்", category: "Prayer", host: "Adoration Fathers", duration: "30 min" , image: "/images/schedule/eucharistic-adoration.jpg" },
    { id: 15, time: "10:00 PM", title: "Night Prayer by Fathers", tamilTitle: "தந்தையர் வழங்கும் இரவு ஜெபம் & நிறைவு ஆசீர்வாதம்", category: "Prayer", host: "Deva TV Fathers", duration: "10 min" , image: "/images/schedule/night-prayer.jpg" },
    { id: 16, time: "10:10 PM", title: "Bible Night Movie", tamilTitle: "இரவு விவிலியக் காவியத் திரைப்படம்", category: "Movies", host: "Deva TV Media", duration: "120 min" , image: "/images/schedule/bible-night-movie.jpg" }
  ],

  // Online Services (Mass Sponsoring, Bookings)
  services: [
    {
      id: "church_feast_live",
      title: "Church Festival Live Telecast",
      tamilTitle: "பங்கு திருவிழா நேரலை ஒளிபரப்பு",
      description: "Book complete multi-camera HD live broadcast for your parish feast, flag hoisting, car procession, and solemn high mass on Deva TV YouTube and Cable.",
      suggestedOffering: 5000,
      image: "/images/church-festival-live.jpg"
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
      image: "/images/rosary-sponsorship.png"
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
      image: "/images/memorial-anjali.jpg"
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
