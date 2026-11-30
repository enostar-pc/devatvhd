# DEVA TV - React Web Application

A modern, high-performance, responsive React application cloned and customized from the architecture of **Madha TV** for **Deva TV**.

Built with **React 18 + Vite + Tailwind CSS + Lucide React**.

---

## 🌟 Key Features

1. **24x7 Live TV Broadcast Player**:
   - YouTube Live embed or direct HLS (`.m3u8`) streaming.
   - Pulsing "ON AIR" badge, real-time live program detector, and "Up Next" lineup.
2. **Electronic Program Guide (EPG / Daily Schedule)**:
   - 24-hour daily schedule with category filter tabs (*Holy Mass, Rosary & Prayer, Music, Kids & Youth*).
   - Interactive **"Set Reminder"** alerts with custom toast notifications.
3. **Online Devotional Services & Sponsoring**:
   - Holy Mass Sponsorship (`திருப்பலி ஒப்புக்கொடுத்தல்`)
   - Holy Rosary Sponsorship (`ஜெபமாலை மன்றாட்டு`)
   - Birthday Wishes on TV (`பிறந்தநாள் நல்வாழ்த்து`)
   - Wedding Anniversary Telecast (`திருமண நாள் வாழ்த்து`)
   - Remembrance Memorial tribute (`நினைவாஞ்சலி`)
   - Interactive modal booking wizard with offering calculations and intention submission.
4. **Prayer Request Hub**:
   - Online prayer intention submission form linked to daily adoration remembrance.
   - Direct 24x7 WhatsApp Prayer line and pastoral hotline.
5. **Video on Demand (VOD) Library**:
   - Categorized archive of spiritual shows, Tamil choirs, documentaries, and children's programs.
6. **Deva Mart (Sacred Articles & Bookstore)**:
   - Devotional store with Tamil Catholic Bibles, olive wood rosaries, hymnals, and wall frames.
   - Interactive shopping cart slide-drawer with quantity controls and instant checkout.
7. **Donations & Sponsorship Support**:
   - Instant dynamic **UPI QR Code generator** (`devatv@sbi`).
   - 1-click copy for Bank Account number, IFSC code, and UPI ID.
   - 80G Tax Exemption badge.
8. **Where to Watch (DTH & Cable Guide)**:
   - Channel numbers for Tata Play, Airtel DTH, Sun Direct, Dish TV, JioTV, Siti Cable, and Hathway.

---

## 📁 React Project Architecture

```
d:\deva tv website\
├── src\
│   ├── config\
│   │   └── channelConfig.js       # ⚙️ All channel info, streams, schedules & phone numbers
│   ├── context\
│   │   └── ChannelContext.jsx     # 📦 Global state (cart, booking modal, toasts, reminders)
│   ├── components\
│   │   ├── BroadcastTicker.jsx    # Top breaking marquee & live prayer line
│   │   ├── Navbar.jsx             # Responsive header with cart counter & mobile menu
│   │   ├── HeroSection.jsx        # Live player & now playing guide
│   │   ├── QuickPillars.jsx       # 4 quick action cards
│   │   ├── ScheduleSection.jsx    # EPG 24-hour schedule guide with filter tabs
│   │   ├── ServicesSection.jsx    # Holy Mass & devotion sponsorship cards
│   │   ├── BookingModal.jsx       # Booking popup form
│   │   ├── PrayerRequestSection.jsx # Prayer intention submission form
│   │   ├── ShowsSection.jsx       # VOD series & episodes
│   │   ├── MartSection.jsx        # Deva Mart religious store items
│   │   ├── CartDrawer.jsx         # Slide-out shopping cart drawer
│   │   ├── DthSection.jsx         # TV satellite & cable channel guide
│   │   ├── DonationSection.jsx    # Dynamic UPI QR & Bank NEFT/RTGS details
│   │   ├── AboutSection.jsx       # Channel history, vision & studio info
│   │   ├── ContactSection.jsx     # Studio address, phones & direct message form
│   │   ├── Footer.jsx             # Comprehensive footer with links & hotline
│   │   └── ToastContainer.jsx     # Toast notification manager
│   ├── App.jsx                    # Main application component
│   ├── main.jsx                   # React root entry point
│   └── index.css                  # Tailwind styles and animations
├── index.html                     # HTML root template
├── vite.config.js                 # Vite bundler configuration
├── tailwind.config.js             # Tailwind CSS theme configuration
└── package.json
```

---

## ⚙️ How to Customize for Your Channel

Everything is centrally located in **`src/config/channelConfig.js`**. You don't have to edit individual components!

Open **`src/config/channelConfig.js`** to change:
- **`name`**: Channel name (e.g. `DEVA TV`)
- **`tagline`** & **`tamilTagline`**: Channel slogans
- **`youtubeStream.videoId`**: YouTube Live video ID
- **`contact`**: Phone numbers, WhatsApp prayer hotline, email, and studio address
- **`donation`**: Trust name, Bank account, IFSC, and UPI ID (QR code updates automatically)
- **`schedule`**: Add, remove, or modify daily TV programs and timings
- **`services`**: Modify booking packages and suggested offerings
- **`martProducts`**: Add or modify devotional store items and prices

---

## 🚀 How to Run the React App

In your terminal / PowerShell:

```powershell
# 1. Start development server with hot-reload
npm run dev
```

Visit **`http://localhost:3000`** in your browser.

To build an optimized production build:
```powershell
npm run build
```
The output will be in the `dist/` folder, ready for deployment to any web host, Vercel, Netlify, or Apache/Nginx.
