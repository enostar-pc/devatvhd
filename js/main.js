/**
 * DEVA TV - Main Interactive Logic
 */

// Global State
let cart = JSON.parse(localStorage.getItem('devatv_cart') || '[]');
let currentScheduleFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initChannelInfo();
  initTicker();
  initLivePlayer();
  initCurrentProgramBadge();
  initSchedule();
  initServices();
  initShows();
  initDevaMart();
  initDthList();
  initDonation();
  initMobileMenu();
  updateCartBadge();
});

// Toast notification utility
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  if (type === 'success') toast.style.borderLeftColor = '#10b981';
  if (type === 'error') toast.style.borderLeftColor = '#ef4444';
  
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle text-green-400' : 'fa-bell text-amber-400'}"></i>
    <span class="text-sm font-medium">${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// 1. Channel Info Initialization
function initChannelInfo() {
  document.querySelectorAll('.channel-name').forEach(el => el.textContent = CHANNEL_CONFIG.name);
  document.querySelectorAll('.channel-tagline').forEach(el => el.textContent = CHANNEL_CONFIG.tagline);
  document.querySelectorAll('.channel-tamil-tagline').forEach(el => el.textContent = CHANNEL_CONFIG.tamilTagline);
  document.querySelectorAll('.channel-phone').forEach(el => el.textContent = CHANNEL_CONFIG.contact.phone1);
  document.querySelectorAll('.channel-hotline').forEach(el => el.textContent = CHANNEL_CONFIG.contact.prayerHotline);
  document.querySelectorAll('.channel-email').forEach(el => el.textContent = CHANNEL_CONFIG.contact.email);
  document.querySelectorAll('.channel-address').forEach(el => el.textContent = CHANNEL_CONFIG.contact.address);

  // Social links
  const ytLinks = document.querySelectorAll('.social-yt');
  ytLinks.forEach(a => a.href = CHANNEL_CONFIG.social.youtube);
  const fbLinks = document.querySelectorAll('.social-fb');
  fbLinks.forEach(a => a.href = CHANNEL_CONFIG.social.facebook);
  const igLinks = document.querySelectorAll('.social-ig');
  igLinks.forEach(a => a.href = CHANNEL_CONFIG.social.instagram);
}

// 2. Broadcast Ticker
function initTicker() {
  const tickerEl = document.getElementById('ticker-text');
  if (!tickerEl) return;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  tickerEl.textContent = `🔴 LIVE 24x7 BROADCAST | Today: ${dateStr} | Prayer Hotline: ${CHANNEL_CONFIG.contact.prayerHotline} | Daily Holy Mass at 06:30 AM & 06:30 PM | Book Mass Intentions, Rosary and Birthday Blessings Online on Deva TV`;
}

// 3. Live Player
function initLivePlayer() {
  const playerContainer = document.getElementById('live-player-wrapper');
  if (!playerContainer) return;

  if (CHANNEL_CONFIG.youtubeStream.enabled) {
    const videoId = CHANNEL_CONFIG.youtubeStream.videoId;
    playerContainer.innerHTML = `
      <iframe 
        src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=0&rel=0&modestbranding=1&playsinline=1" 
        title="Deva TV 24x7 Live Stream" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen>
      </iframe>
    `;
  } else if (CHANNEL_CONFIG.hlsStream.enabled) {
    playerContainer.innerHTML = `
      <video id="hls-player" controls autoplay muted class="w-full h-full object-cover"></video>
    `;
    const video = document.getElementById('hls-player');
    if (window.Hls && Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(CHANNEL_CONFIG.hlsStream.url);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = CHANNEL_CONFIG.hlsStream.url;
    }
  }
}

// 4. Currently Playing & Up Next badge
function initCurrentProgramBadge() {
  const currentTitleEl = document.getElementById('now-playing-title');
  const currentCategoryEl = document.getElementById('now-playing-category');
  const nextTitleEl = document.getElementById('next-playing-title');

  // Pick program based on current time or default
  const schedule = CHANNEL_CONFIG.schedule;
  const currentHour = new Date().getHours();
  // Find matching program
  let activeIndex = Math.floor((currentHour / 24) * schedule.length) % schedule.length;
  const current = schedule[activeIndex];
  const next = schedule[(activeIndex + 1) % schedule.length];

  if (currentTitleEl) currentTitleEl.textContent = `${current.title} (${current.tamilTitle})`;
  if (currentCategoryEl) currentCategoryEl.textContent = `${current.time} • ${current.category} • Host: ${current.host}`;
  if (nextTitleEl) nextTitleEl.textContent = `Up Next: ${next.time} - ${next.title}`;
}

// 5. Schedule Table / Cards
function initSchedule() {
  const scheduleGrid = document.getElementById('schedule-grid');
  if (!scheduleGrid) return;

  renderScheduleCards(CHANNEL_CONFIG.schedule);

  // Filter Buttons
  const filterButtons = document.querySelectorAll('.schedule-filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('bg-amber-500', 'text-white');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      btn.classList.add('bg-amber-500', 'text-white');
      btn.classList.remove('bg-slate-100', 'text-slate-700');
      
      const filter = btn.dataset.filter;
      if (filter === 'all') {
        renderScheduleCards(CHANNEL_CONFIG.schedule);
      } else {
        const filtered = CHANNEL_CONFIG.schedule.filter(item => item.category.toLowerCase().includes(filter.toLowerCase()));
        renderScheduleCards(filtered);
      }
    });
  });
}

function renderScheduleCards(items) {
  const scheduleGrid = document.getElementById('schedule-grid');
  if (!scheduleGrid) return;

  if (items.length === 0) {
    scheduleGrid.innerHTML = `
      <div class="col-span-full text-center py-12 text-slate-400">
        <i class="fas fa-calendar-times text-4xl mb-3"></i>
        <p>No programs found for this category.</p>
      </div>
    `;
    return;
  }

  scheduleGrid.innerHTML = items.map(item => `
    <div class="bg-white rounded-xl p-5 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between relative overflow-hidden">
      ${item.isLive ? '<span class="absolute top-3 right-3 bg-red-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-white animate-ping"></span> Live Broadcast</span>' : ''}
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md border border-amber-200/60">${item.time}</span>
          <span class="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-600 rounded">${item.category}</span>
        </div>
        <h4 class="font-bold text-slate-800 text-lg leading-snug">${item.title}</h4>
        <p class="text-xs text-amber-600 font-medium mt-0.5">${item.tamilTitle}</p>
        <p class="text-xs text-slate-500 mt-2 flex items-center gap-1">
          <i class="fas fa-user-circle text-slate-400"></i> ${item.host} • ${item.duration}
        </p>
      </div>
      <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <button onclick="setReminder('${item.title}', '${item.time}')" class="text-xs font-semibold text-slate-600 hover:text-amber-600 flex items-center gap-1 transition">
          <i class="far fa-bell"></i> Set Reminder
        </button>
        <a href="#live-tv" class="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1">
          Watch Channel <i class="fas fa-arrow-right text-[10px]"></i>
        </a>
      </div>
    </div>
  `).join('');
}

function setReminder(title, time) {
  showToast(`Reminder set for "${title}" at ${time}!`, 'success');
}

// 6. Services & Sponsorship
function initServices() {
  const container = document.getElementById('services-grid');
  if (!container) return;

  container.innerHTML = CHANNEL_CONFIG.services.map(svc => `
    <div class="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
      <div class="relative h-44 overflow-hidden">
        <img src="${svc.image}" alt="${svc.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
          <span class="text-white font-bold text-lg">${svc.title}</span>
        </div>
        <span class="absolute top-3 right-3 bg-amber-500 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow">
          ₹${svc.suggestedOffering}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p class="text-xs text-amber-600 font-semibold mb-1">${svc.tamilTitle}</p>
          <p class="text-sm text-slate-600 leading-relaxed">${svc.description}</p>
        </div>
        <button onclick="openBookingModal('${svc.id}')" class="mt-5 w-full py-2.5 px-4 rounded-xl btn-gold font-medium text-sm flex items-center justify-center gap-2">
          <i class="fas fa-calendar-check"></i> Book / Sponsor Online
        </button>
      </div>
    </div>
  `).join('');
}

// Booking Modal
function openBookingModal(serviceId) {
  const service = CHANNEL_CONFIG.services.find(s => s.id === serviceId) || CHANNEL_CONFIG.services[0];
  const modal = document.getElementById('booking-modal');
  if (!modal) return;

  document.getElementById('booking-service-title').textContent = service.title;
  document.getElementById('booking-service-tamil').textContent = service.tamilTitle;
  document.getElementById('booking-offering-amount').value = service.suggestedOffering;
  document.getElementById('booking-service-id').value = service.id;
  
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('booking-name').value;
  const intention = document.getElementById('booking-intention').value;
  const date = document.getElementById('booking-date').value;
  const amount = document.getElementById('booking-offering-amount').value;

  closeBookingModal();
  showToast(`Thank you, ${name}! Your offering of ₹${amount} for ${date} has been recorded. Our pastoral team will contact you.`, 'success');
  event.target.reset();
}

// 7. Featured Shows (VOD)
function initShows() {
  const container = document.getElementById('shows-grid');
  if (!container) return;

  container.innerHTML = CHANNEL_CONFIG.shows.map(show => `
    <div class="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm card-hover flex flex-col">
      <div class="relative h-48 overflow-hidden group">
        <img src="${show.thumbnail}" alt="${show.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
        <div class="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition flex items-center justify-center">
          <span class="w-12 h-12 rounded-full bg-amber-500/90 text-white flex items-center justify-center text-lg shadow-lg group-hover:scale-110 transition">
            <i class="fas fa-play ml-0.5"></i>
          </span>
        </div>
        <span class="absolute bottom-3 left-3 bg-black/70 text-white text-[11px] px-2 py-0.5 rounded backdrop-blur-sm">
          ${show.episodes} Episodes
        </span>
        <span class="absolute bottom-3 right-3 bg-amber-600/90 text-white text-[11px] px-2 py-0.5 rounded font-semibold">
          ${show.duration}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span class="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded">${show.category}</span>
          <h4 class="font-bold text-slate-800 text-lg mt-2">${show.title}</h4>
          <p class="text-xs text-slate-500 font-medium">${show.tamilTitle}</p>
          <p class="text-xs text-slate-600 mt-2 line-clamp-2">${show.description}</p>
        </div>
        <button onclick="playShowModal('${show.title}', '${show.description}')" class="mt-4 w-full py-2 border border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2">
          <i class="fas fa-tv"></i> Watch Episodes
        </button>
      </div>
    </div>
  `).join('');
}

function playShowModal(title, desc) {
  showToast(`Opening "${title}" episodes stream...`, 'info');
  const liveSection = document.getElementById('live-tv');
  if (liveSection) liveSection.scrollIntoView({ behavior: 'smooth' });
}

// 8. Deva Mart
function initDevaMart() {
  const container = document.getElementById('mart-grid');
  if (!container) return;

  container.innerHTML = CHANNEL_CONFIG.martProducts.map(prod => `
    <div class="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
      <div class="relative h-48 overflow-hidden bg-slate-100 flex items-center justify-center">
        <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover">
        <span class="absolute top-3 left-3 bg-slate-900/70 text-white text-[10px] px-2 py-0.5 rounded font-medium backdrop-blur-sm">
          ${prod.category}
        </span>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-1 text-amber-400 text-xs mb-1">
            <i class="fas fa-star"></i><span class="text-slate-600 font-semibold ml-1">${prod.rating}</span>
          </div>
          <h4 class="font-bold text-slate-800 text-sm leading-snug">${prod.name}</h4>
          <p class="text-xs text-amber-600 font-medium mt-0.5">${prod.tamilName}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span class="text-lg font-black text-slate-900">₹${prod.price}</span>
          <button onclick="addToCart('${prod.id}')" class="bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold py-2 px-3.5 rounded-xl transition flex items-center gap-1.5 shadow-sm">
            <i class="fas fa-shopping-bag"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(productId) {
  const product = CHANNEL_CONFIG.martProducts.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  localStorage.setItem('devatv_cart', JSON.stringify(cart));
  updateCartBadge();
  showToast(`Added "${product.name}" to cart!`, 'success');
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count-badge');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (badge) {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
  }
}

function toggleCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  drawer.classList.toggle('translate-x-full');
  renderCartDrawer();
}

function renderCartDrawer() {
  const list = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total-amount');
  if (!list || !totalEl) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="text-center py-16 text-slate-400">
        <i class="fas fa-shopping-basket text-4xl mb-3"></i>
        <p class="text-sm">Your sacred cart is empty.</p>
      </div>
    `;
    totalEl.textContent = '₹0';
    return;
  }

  let total = 0;
  list.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
      <div class="flex items-center gap-3 py-3 border-b border-slate-100">
        <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-lg object-cover">
        <div class="flex-1">
          <h5 class="text-xs font-bold text-slate-800 line-clamp-1">${item.name}</h5>
          <span class="text-xs text-amber-600 font-semibold">₹${item.price} x ${item.qty}</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="changeCartQty('${item.id}', -1)" class="w-6 h-6 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 text-xs font-bold">-</button>
          <span class="text-xs font-bold px-1">${item.qty}</span>
          <button onclick="changeCartQty('${item.id}', 1)" class="w-6 h-6 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 text-xs font-bold">+</button>
        </div>
      </div>
    `;
  }).join('');

  totalEl.textContent = `₹${total}`;
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  localStorage.setItem('devatv_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function checkoutCart() {
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }
  toggleCartDrawer();
  showToast('Order received! We will ship your blessed articles to your address.', 'success');
  cart = [];
  localStorage.setItem('devatv_cart', JSON.stringify(cart));
  updateCartBadge();
}

// 9. DTH & Cable Guide
function initDthList() {
  const container = document.getElementById('dth-grid');
  if (!container) return;

  container.innerHTML = CHANNEL_CONFIG.dthPlatforms.map(p => `
    <div class="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between shadow-sm">
      <div class="flex items-center gap-3">
        <span class="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-lg">
          <i class="fas fa-tv"></i>
        </span>
        <div>
          <h5 class="font-bold text-slate-800 text-sm">${p.name}</h5>
          <span class="text-[11px] text-slate-400 uppercase font-semibold">${p.quality}</span>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs text-slate-500">Channel</span>
        <p class="font-black text-amber-600 text-lg">${p.channelNo}</p>
      </div>
    </div>
  `).join('');
}

// 10. Donation & UPI
function initDonation() {
  const upiIdEl = document.getElementById('bank-upi-id');
  const accNoEl = document.getElementById('bank-acc-no');
  const ifscEl = document.getElementById('bank-ifsc');
  const bankNameEl = document.getElementById('bank-name');
  const qrImgEl = document.getElementById('upi-qr-image');

  if (upiIdEl) upiIdEl.textContent = CHANNEL_CONFIG.donation.upiId;
  if (accNoEl) accNoEl.textContent = CHANNEL_CONFIG.donation.accountNumber;
  if (ifscEl) ifscEl.textContent = CHANNEL_CONFIG.donation.ifscCode;
  if (bankNameEl) bankNameEl.textContent = `${CHANNEL_CONFIG.donation.bankName}, ${CHANNEL_CONFIG.donation.branch}`;

  // Generate dynamic QR code
  if (qrImgEl) {
    const upiUri = encodeURIComponent(`upi://pay?pa=${CHANNEL_CONFIG.donation.upiId}&pn=${encodeURIComponent(CHANNEL_CONFIG.name)}&cu=INR`);
    qrImgEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${upiUri}`;
  }
}

function copyToClipboard(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied ${label}: ${text} to clipboard!`, 'success');
  }).catch(() => {
    showToast(`Copied: ${text}`, 'info');
  });
}

// 11. Prayer Request Form
function handlePrayerSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('prayer-name').value;
  const intention = document.getElementById('prayer-intention').value;

  showToast(`Thank you, ${name}. Your prayer request has been placed before the Blessed Sacrament.`, 'success');
  event.target.reset();
}

// 12. Contact Form
function handleContactSubmit(event) {
  event.preventDefault();
  showToast('Thank you for contacting Deva TV. We will respond shortly.', 'success');
  event.target.reset();
}

// 13. Mobile Menu
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggleBtn || !menu) return;

  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.add('hidden'));
  });
}
