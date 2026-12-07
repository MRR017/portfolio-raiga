/**
 * KLI'S HOTEL BALI - ART-INSPIRED BOUTIQUE HOTEL
 * Interactive Experience Engine & Booking Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- 1. Sticky Navigation & Scroll Spy ---
  const header = document.getElementById('main-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('nav-scrolled');
    } else {
      header.classList.remove('nav-scrolled');
    }

    // Scroll spy
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // --- 2. Mobile Menu Drawer ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    mobileMenuDrawer.classList.remove('translate-x-full');
    document.body.classList.add('overflow-hidden');
  }

  function closeMobileMenu() {
    mobileMenuDrawer.classList.add('translate-x-full');
    document.body.classList.remove('overflow-hidden');
  }

  if (mobileMenuBtn && mobileMenuDrawer) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (closeMobileMenuBtn) closeMobileMenuBtn.addEventListener('click', closeMobileMenu);
    mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
  }

  // --- 3. Scroll Reveal Animation (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 4. Floating Booking Widget Setup ---
  const checkinInput = document.getElementById('booking-checkin');
  const checkoutInput = document.getElementById('booking-checkout');
  const guestsBtn = document.getElementById('guests-dropdown-btn');
  const guestsModal = document.getElementById('guests-dropdown-modal');
  const guestsDisplayText = document.getElementById('guests-display-text');
  
  // Set default dates: check-in = tomorrow, checkout = 3 days after
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkoutDefault = new Date(tomorrow);
  checkoutDefault.setDate(checkoutDefault.getDate() + 2);

  const formatDateValue = (d) => d.toISOString().split('T')[0];

  if (checkinInput && checkoutInput) {
    checkinInput.value = formatDateValue(tomorrow);
    checkinInput.min = formatDateValue(today);
    checkoutInput.value = formatDateValue(checkoutDefault);
    checkoutInput.min = formatDateValue(tomorrow);

    checkinInput.addEventListener('change', () => {
      const selectedCheckin = new Date(checkinInput.value);
      const nextDay = new Date(selectedCheckin);
      nextDay.setDate(nextDay.getDate() + 1);
      checkoutInput.min = formatDateValue(nextDay);
      if (new Date(checkoutInput.value) <= selectedCheckin) {
        checkoutInput.value = formatDateValue(nextDay);
      }
    });
  }

  // Guest Counters
  let adultsCount = 2;
  let childrenCount = 0;
  let roomsCount = 1;

  function updateGuestsDisplay() {
    const totalGuests = adultsCount + childrenCount;
    guestsDisplayText.textContent = `${totalGuests} Tamu, ${roomsCount} Kamar`;
  }

  window.adjustCounter = function(type, delta) {
    if (type === 'adults') {
      adultsCount = Math.max(1, Math.min(8, adultsCount + delta));
      document.getElementById('count-adults').textContent = adultsCount;
    } else if (type === 'children') {
      childrenCount = Math.max(0, Math.min(6, childrenCount + delta));
      document.getElementById('count-children').textContent = childrenCount;
    } else if (type === 'rooms') {
      roomsCount = Math.max(1, Math.min(5, roomsCount + delta));
      document.getElementById('count-rooms').textContent = roomsCount;
    }
    updateGuestsDisplay();
  };

  if (guestsBtn && guestsModal) {
    guestsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpening = guestsModal.classList.contains('hidden');
      if (isOpening) {
        // Smart dynamic positioning: check space above vs below
        const rect = guestsBtn.getBoundingClientRect();
        const spaceAbove = rect.top;
        const spaceBelow = window.innerHeight - rect.bottom;
        
        // When floating at bottom, open upwards (bottom-full) unless space above is cramped
        if (spaceAbove > 240 || spaceBelow < 240) {
          guestsModal.classList.remove('top-full', 'mt-2', 'mt-3');
          guestsModal.classList.add('bottom-full', 'mb-3');
        } else {
          guestsModal.classList.remove('bottom-full', 'mb-2', 'mb-3');
          guestsModal.classList.add('top-full', 'mt-2');
        }
        guestsModal.classList.remove('hidden');
      } else {
        guestsModal.classList.add('hidden');
      }
    });

    const closeGuestsDropdownBtn = document.getElementById('close-guests-dropdown-btn');
    if (closeGuestsDropdownBtn) {
      closeGuestsDropdownBtn.addEventListener('click', () => {
        guestsModal.classList.add('hidden');
      });
    }

    document.addEventListener('click', (e) => {
      if (!guestsModal.contains(e.target) && !guestsBtn.contains(e.target)) {
        guestsModal.classList.add('hidden');
      }
    });
  }

  // --- 5. Room Data & Room Details Modal ---
  const roomsData = {
    superior: {
      title: "Superior Art Room",
      subtitle: "Intimate Serenity for Mindful Travelers",
      size: "32 m²",
      capacity: "2 Tamu Dewasa",
      bed: "1 King Bed atau 2 Twin Beds",
      view: "Courtyard Sculpture Garden",
      priceNum: 1250000,
      price: "IDR 1.250.000",
      description: "Dirancang secara harmonis untuk merefleksikan ketenangan ruang studio seniman Bali modern. Dinding bertekstur alami dihiasi lukisan abstrak karya perupa lokal Gianyar, dipadukan dengan furnitur kayu jati solid berkelanjutan dan pencahayaan aksen hangat yang menyejukkan.",
      images: [
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85"
      ],
      features: [
        "Koleksi lukisan seni orisinil bersertifikat",
        "Kamar mandi teraso artisan dengan rain shower",
        "Tempat tidur premium dengan linen katun 400 TC",
        "Artisan pour-over coffee bar & teh organik Bali",
        "Speaker bluetooth Marshall Acton III",
        "Akses Wi-Fi serat optik 100 Mbps",
        "Smart TV 50 inci dengan Netflix & Art Cast",
        "Balkon pribadi dengan pemandangan taman patung"
      ]
    },
    deluxe: {
      title: "Deluxe Art Suite",
      subtitle: "Elevated Aesthetics with Private Terrazzo Tub",
      size: "48 m²",
      capacity: "2 Tamu Dewasa + 1 Anak",
      bed: "1 Custom Handcrafted King Bed",
      view: "Reflecting Water Garden & Palms",
      priceNum: 1850000,
      price: "IDR 1.850.000",
      description: "Suite bernuansa galeri kontemporer yang lapang dengan ruang santai terpisah dan balkon privat dengan daybed berjemur. Sorotan utama adalah bak mandi teraso bundar yang dibuat tangan oleh pengrajin lokal Sanur, menghadirkan ritual relaksasi yang puitis di bawah bayang-bayang dedaunan tropis.",
      images: [
        "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85"
      ],
      features: [
        "Bak mandi teraso 'Sanur Handcrafted' ukuran ekstra",
        "Karya seni instalasi keramik kontemporer eksklusif",
        "Mesin kopi espresso illy dengan pilihan kapsul lokal",
        "Lounge santai dengan daybed custom bertekstur linen",
        "Balkon privat luas dengan tempat duduk santai",
        "Layanan turn-down malam bertema aromaterapi Bali",
        "Minibar gratis yang diisi ulang setiap hari",
        "Gratis 2 koktail artisan harian di Sora Sky Bar"
      ]
    },
    executive: {
      title: "Executive Sanctuary Suite",
      subtitle: "Architectural Grandeur with Private Plunge Pool",
      size: "75 m²",
      capacity: "3 Tamu Dewasa",
      bed: "1 Emperor King Bed + Daybed",
      view: "Tropical Canopy & Sunset Horizon",
      priceNum: 3200000,
      price: "IDR 3.200.000",
      description: "Puncak kemewahan artistik Kli's Hotel. Menampilkan plunge pool pribadi berbatu andesit vulkanik hitam, ruang tamu terbuka berlantai marmer travertine, serta kurasi patung dan lukisan kontemporer dari kurator ternama Bali. Pengalaman menginap yang tak tertandingi bagi penikmat estetika sejati.",
      images: [
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
      ],
      features: [
        "Kolam renang pribadi (Private Plunge Pool) batu hitam",
        "Paviliun ruang tamu dan ruang makan terpisah",
        "Layanan Butler pribadi 24 jam",
        "Ruang ganti walk-in closet luas dengan cermin artis",
        "Peralatan mandi mewah lokal dari Sensatia Botanicals",
        "Sarapan pagi ala carte dapat disajikan di dalam suite",
        "Akses VIP ke semua pameran di The Gallery & Atelier",
        "Transfer bandara pulang-pergi mobil mewah gratis"
      ]
    },
    signature: {
      title: "The Kli's Signature Pavilion",
      subtitle: "Two-Bedroom Private Art Sanctuary",
      size: "115 m²",
      capacity: "4 Tamu Dewasa",
      bed: "2 Master King Bedrooms",
      view: "Lush Private Tropical Garden",
      priceNum: 5500000,
      price: "IDR 5.500.000",
      description: "Paviliun dua kamar tidur eksklusif yang dirancang layaknya rumah kolektor seni pribadi. Dikelilingi taman tropis rimbun dengan kolam renang pribadi sepanjang 9 meter, dapur mini terbuka, paviliun yoga pribadi, dan deretan mahakarya seni rupa modern Indonesia.",
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85"
      ],
      features: [
        "2 Kamar Tidur Master independen dengan kamar mandi ensuite",
        "Kolam renang pribadi 9 meter & sundeck berjemur",
        "Ruang keluarga megah dengan plafon tinggi kayu ulin",
        "Sistem audio premium Bowers & Wilkins di setiap sudut",
        "Dapur terbuka (Pantry) & meja makan jamuan untuk 6 orang",
        "Gratis jamuan makan malam 5-course di Kala Bistro",
        "Dedicated Art Concierge untuk tur galeri seni Bali",
        "Layanan butler pribadi sepanjang masa menginap"
      ]
    }
  };

  const roomModal = document.getElementById('room-detail-modal');
  const closeRoomModalBtn = document.getElementById('close-room-modal');

  window.openRoomModal = function(roomKey) {
    const data = roomsData[roomKey];
    if (!data || !roomModal) return;

    document.getElementById('modal-room-title').textContent = data.title;
    document.getElementById('modal-room-subtitle').textContent = data.subtitle;
    document.getElementById('modal-room-size').textContent = data.size;
    document.getElementById('modal-room-capacity').textContent = data.capacity;
    document.getElementById('modal-room-bed').textContent = data.bed;
    document.getElementById('modal-room-view').textContent = data.view;
    document.getElementById('modal-room-price').textContent = data.price;
    document.getElementById('modal-room-description').textContent = data.description;

    // Main Image
    const mainImg = document.getElementById('modal-room-main-image');
    mainImg.src = data.images[0];

    // Thumbnails
    const thumbsContainer = document.getElementById('modal-room-thumbnails');
    thumbsContainer.innerHTML = '';
    data.images.forEach((imgUrl, idx) => {
      const thumb = document.createElement('img');
      thumb.src = imgUrl;
      thumb.className = `w-20 h-14 object-cover cursor-pointer rounded border transition-all ${idx === 0 ? 'border-[#C5A059] opacity-100 ring-2 ring-[#C5A059]/40' : 'border-transparent opacity-60 hover:opacity-100'}`;
      thumb.addEventListener('click', () => {
        mainImg.src = imgUrl;
        thumbsContainer.querySelectorAll('img').forEach(t => {
          t.className = 'w-20 h-14 object-cover cursor-pointer rounded border transition-all border-transparent opacity-60 hover:opacity-100';
        });
        thumb.className = 'w-20 h-14 object-cover cursor-pointer rounded border transition-all border-[#C5A059] opacity-100 ring-2 ring-[#C5A059]/40';
      });
      thumbsContainer.appendChild(thumb);
    });

    // Features list
    const featuresList = document.getElementById('modal-room-features');
    featuresList.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.className = 'flex items-center gap-2.5 text-sm text-[#575757]';
      li.innerHTML = `
        <svg class="w-4 h-4 text-[#C5A059] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${feat}</span>
      `;
      featuresList.appendChild(li);
    });

    // Set target room for booking action
    const bookBtn = document.getElementById('modal-book-now-btn');
    bookBtn.onclick = () => {
      closeRoomModal();
      openBookingModal(roomKey);
    };

    roomModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  function closeRoomModal() {
    if (roomModal) {
      roomModal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeRoomModalBtn) closeRoomModalBtn.addEventListener('click', closeRoomModal);
  if (roomModal) {
    roomModal.addEventListener('click', (e) => {
      if (e.target === roomModal) closeRoomModal();
    });
  }

  // --- 6. Booking Availability Modal & Calculations ---
  const bookingModal = document.getElementById('booking-summary-modal');
  const closeBookingModalBtn = document.getElementById('close-booking-modal');

  window.openBookingModal = function(preferredRoomKey = 'superior') {
    const checkin = checkinInput ? checkinInput.value : formatDateValue(tomorrow);
    const checkout = checkoutInput ? checkoutInput.value : formatDateValue(checkoutDefault);
    const promoCode = document.getElementById('booking-promo') ? document.getElementById('booking-promo').value.trim().toUpperCase() : '';

    const d1 = new Date(checkin);
    const d2 = new Date(checkout);
    const diffTime = Math.abs(d2 - d1);
    const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const selectedRoom = roomsData[preferredRoomKey] || roomsData.superior;
    let roomRate = selectedRoom.priceNum;
    let discountPercent = 0;
    let discountName = '';

    if (promoCode === 'KLISART15' || promoCode === 'KILIART15' || promoCode === 'ARTEBALI') {
      discountPercent = 15;
      discountName = 'Art Connoisseur Special (15% OFF)';
    } else if (promoCode === 'BALI2026') {
      discountPercent = 10;
      discountName = 'Exclusive Seasonal Privilege (10% OFF)';
    }

    const subtotal = roomRate * nights * roomsCount;
    const discountAmount = Math.round(subtotal * (discountPercent / 100));
    const serviceAndTax = Math.round((subtotal - discountAmount) * 0.21); // 21% Govt Tax & Service
    const totalAmount = (subtotal - discountAmount) + serviceAndTax;

    const formatIDR = (num) => 'IDR ' + num.toLocaleString('id-ID');

    // Populate Modal fields
    document.getElementById('summary-room-name').textContent = selectedRoom.title;
    document.getElementById('summary-dates').textContent = `${checkin} — ${checkout} (${nights} Malam)`;
    document.getElementById('summary-guests').textContent = `${adultsCount + childrenCount} Tamu, ${roomsCount} Kamar`;
    document.getElementById('summary-nightly-rate').textContent = formatIDR(roomRate) + ' / malam';
    document.getElementById('summary-subtotal').textContent = formatIDR(subtotal);
    
    const discountRow = document.getElementById('summary-discount-row');
    if (discountPercent > 0) {
      discountRow.classList.remove('hidden');
      document.getElementById('summary-discount-label').textContent = discountName;
      document.getElementById('summary-discount-val').textContent = '-' + formatIDR(discountAmount);
    } else {
      discountRow.classList.add('hidden');
    }

    document.getElementById('summary-tax').textContent = formatIDR(serviceAndTax);
    document.getElementById('summary-total').textContent = formatIDR(totalAmount);

    // WhatsApp Direct Reservation Link
    const waMessage = encodeURIComponent(
      `Halo Concierge Kli's Hotel Bali,\n\nSaya ingin memesan reservasi kamar:\n` +
      `• Tipe Kamar: ${selectedRoom.title}\n` +
      `• Tanggal: ${checkin} s/d ${checkout} (${nights} malam)\n` +
      `• Tamu: ${adultsCount} Dewasa, ${childrenCount} Anak (${roomsCount} Kamar)\n` +
      (promoCode ? `• Kode Promo: ${promoCode}\n` : '') +
      `• Estimasi Total: ${formatIDR(totalAmount)}\n\nMohon konfirmasi ketersediaan unit. Terima kasih!`
    );
    const waBtn = document.getElementById('booking-whatsapp-confirm');
    if (waBtn) {
      waBtn.href = `https://wa.me/6281234567890?text=${waMessage}`;
    }

    bookingModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  function closeBookingModal() {
    if (bookingModal) {
      bookingModal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeBookingModalBtn) closeBookingModalBtn.addEventListener('click', closeBookingModal);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBookingModal();
    });
  }

  // Check Availability button in Floating Bar
  const checkAvailBtn = document.getElementById('btn-check-availability');
  if (checkAvailBtn) {
    checkAvailBtn.addEventListener('click', () => {
      openBookingModal('superior');
    });
  }

  // --- 7. Dining & Facilities Menu Modal ---
  const diningModal = document.getElementById('dining-menu-modal');
  const closeDiningModalBtn = document.getElementById('close-dining-modal');
  const openDiningModalBtn = document.getElementById('open-dining-modal-btn');

  if (openDiningModalBtn && diningModal) {
    openDiningModalBtn.addEventListener('click', () => {
      diningModal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    });
  }

  function closeDiningModal() {
    if (diningModal) {
      diningModal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeDiningModalBtn) closeDiningModalBtn.addEventListener('click', closeDiningModal);
  if (diningModal) {
    diningModal.addEventListener('click', (e) => {
      if (e.target === diningModal) closeDiningModal();
    });
  }

  // --- 8. Local Experience Filter ---
  const attractionFilters = document.querySelectorAll('.attraction-filter-btn');
  const attractionCards = document.querySelectorAll('.attraction-card');

  attractionFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      attractionFilters.forEach(b => {
        b.classList.remove('bg-[#1A1A1A]', 'text-white');
        b.classList.add('bg-[#F8F8F8]', 'text-[#575757]');
      });
      btn.classList.add('bg-[#1A1A1A]', 'text-white');
      btn.classList.remove('bg-[#F8F8F8]', 'text-[#575757]');

      const filter = btn.getAttribute('data-filter');
      attractionCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 9. Guest Reviews Carousel ---
  const reviewSlides = document.querySelectorAll('.review-slide');
  const prevReviewBtn = document.getElementById('prev-review-btn');
  const nextReviewBtn = document.getElementById('next-review-btn');
  const reviewDots = document.querySelectorAll('.review-dot');
  let currentReview = 0;
  let reviewInterval;

  function showReview(index) {
    reviewSlides.forEach((slide, idx) => {
      if (idx === index) {
        slide.classList.remove('opacity-0', 'pointer-events-none', 'hidden');
        slide.classList.add('opacity-100');
      } else {
        slide.classList.add('opacity-0', 'pointer-events-none', 'hidden');
        slide.classList.remove('opacity-100');
      }
    });

    reviewDots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add('w-8', 'bg-[#C5A059]');
        dot.classList.remove('w-2', 'bg-gray-300');
      } else {
        dot.classList.remove('w-8', 'bg-[#C5A059]');
        dot.classList.add('w-2', 'bg-gray-300');
      }
    });
    currentReview = index;
  }

  function nextReview() {
    let next = (currentReview + 1) % reviewSlides.length;
    showReview(next);
  }

  function prevReview() {
    let prev = (currentReview - 1 + reviewSlides.length) % reviewSlides.length;
    showReview(prev);
  }

  if (nextReviewBtn && prevReviewBtn && reviewSlides.length > 0) {
    nextReviewBtn.addEventListener('click', () => {
      nextReview();
      resetReviewTimer();
    });
    prevReviewBtn.addEventListener('click', () => {
      prevReview();
      resetReviewTimer();
    });

    reviewDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showReview(idx);
        resetReviewTimer();
      });
    });

    function resetReviewTimer() {
      clearInterval(reviewInterval);
      reviewInterval = setInterval(nextReview, 6000);
    }
    reviewInterval = setInterval(nextReview, 6000);
  }

  // --- 10. Masonry Gallery Lightbox ---
  const galleryItems = document.querySelectorAll('.masonry-item');
  const lightboxModal = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  let currentLightboxIdx = 0;

  const galleryList = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').src,
    title: item.getAttribute('data-title') || "Kli's Hotel Bali Artistic Detail",
    caption: item.getAttribute('data-caption') || 'Curated boutique collection'
  }));

  function openLightbox(index) {
    if (!lightboxModal) return;
    currentLightboxIdx = index;
    const item = galleryList[index];
    lightboxImg.src = item.src;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightboxModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => openLightbox(idx));
  });

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-backdrop')) {
        closeLightbox();
      }
    });

    // Arrow navigation inside lightbox
    const prevLightboxBtn = document.getElementById('prev-lightbox');
    const nextLightboxBtn = document.getElementById('next-lightbox');
    if (prevLightboxBtn && nextLightboxBtn) {
      prevLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentLightboxIdx = (currentLightboxIdx - 1 + galleryList.length) % galleryList.length;
        openLightbox(currentLightboxIdx);
      });
      nextLightboxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentLightboxIdx = (currentLightboxIdx + 1) % galleryList.length;
        openLightbox(currentLightboxIdx);
      });
    }
  }

  // --- 11. Toast Notifications & Newsletter ---
  const newsletterForm = document.getElementById('newsletter-form');
  const toastNotification = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  function showToast(msg) {
    if (!toastNotification) return;
    toastMessage.textContent = msg;
    toastNotification.classList.remove('translate-y-24', 'opacity-0');
    setTimeout(() => {
      toastNotification.classList.add('translate-y-24', 'opacity-0');
    }, 4500);
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      if (email) {
        showToast('Terima kasih! Kode voucher eksklusif 15% telah dikirimkan ke email Anda.');
        newsletterForm.reset();
      }
    });
  }

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeRoomModal();
      closeBookingModal();
      closeDiningModal();
      closeLightbox();
      closeMobileMenu();
    }
  });
});
