const APP_ROOT = window.location.pathname.includes("/pages/") ? "../" : "";

document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-scroll');
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

function getAmenities(inclusions = []) {
  const text = inclusions.join(" ").toLowerCase();

  const amenities = [];

  if (text.includes("flight")) {
    amenities.push({ icon: "✈", label: "Flights" });
  }
  if (text.includes("hotel") || text.includes("resort") || text.includes("villa")) {
    amenities.push({ icon: "🏨", label: "Hotel" });
  }
  if (
    text.includes("meal") ||
    text.includes("breakfast") ||
    text.includes("dinner") ||
    text.includes("lunch")
  ) {
    amenities.push({ icon: "🍽", label: "Meals" });
  }
  if (
    text.includes("transfer") ||
    text.includes("pickup") ||
    text.includes("drop")
  ) {
    amenities.push({ icon: "🚐", label: "Transfers" });
  }

  // Limit to 4 (matches UI)
  return amenities.slice(0, 4);
}
const user = JSON.parse(localStorage.getItem("user"));

const usernameField = document.getElementById("offcanvasUsername");
const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");

if (user && usernameField) {
  usernameField.textContent = user.name;
  loginLink.classList.add("d-none");
  logoutLink.classList.remove("d-none");
}

logoutLink?.addEventListener("click", () => {
  localStorage.removeItem("user");
  alert("Logged out successfully");
  location.reload();
});


// HERO LOAD ANIMATION (SAFE)
window.addEventListener("load", () => {
  const hero = document.querySelector(".animate-hero");
  if (hero) {
    hero.classList.add("show");
  }
});



// WORLD TRAVEL CARD ANIMATION ON SCROLL
const cards = document.querySelectorAll(".animate-world");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach(card => observer.observe(card));


/* ========================TRAVEL DATA (GLOBAL)============================ */

const travelData = {
  international: [
    {
      id: "singapore",
      name: "Singapore",
      type: "international",
      category: "destination",
      image: `${APP_ROOT}assets/images/singapore.png`,
      shortDesc: "A futuristic city with vibrant culture and skyline.",
      longDesc: "Singapore offers world-class attractions, luxury shopping, and diverse cultural experiences.",
      duration: "4-6 Days",
      price: "₹75,000",
      rating: 4.8,
      packageIncluded: true
    },
    {
      id: "thailand",
      name: "Thailand",
      type: "international",
      category: "destination",
      image: `${APP_ROOT}assets/images/thailand.png`,
      shortDesc: "Tropical beaches, nightlife, and rich traditions.",
      longDesc: "Thailand is famous for beaches, temples, street food, and vibrant nightlife.",
      duration: "5-7 Days",
      price: "₹65,000",
      rating: 4.7,
      packageIncluded: true
    },
    {
      id: "dubai",
      name: "Dubai",
      type: "international",
      category: "destination",
      image: `${APP_ROOT}assets/images/dubai.png`,
      shortDesc: "Luxury lifestyle and iconic skyscrapers.",
      longDesc: "Dubai is known for luxury shopping, desert safaris, and modern architecture.",
      duration: "4-5 Days",
      price: "₹85,000",
      rating: 4.9,
      packageIncluded: true
    },
    {
      id: "south-africa",
      name: "South Africa",
      type: "international",
      category: "destination",
      image: `${APP_ROOT}assets/images/south_africa.png`,
      shortDesc: "Wildlife safaris and scenic landscapes.",
      longDesc: "South Africa offers wildlife safaris, vineyards, and coastal beauty.",
      duration: "7-9 Days",
      price: "₹1,20,000",
      rating: 4.8,
      packageIncluded: true
    },
    {
      id: "bali",
      name: "Bali",
      type: "international",
      category: "destination",
      image: `${APP_ROOT}assets/images/bali.png`,
      shortDesc: "Island paradise with beaches and temples.",
      longDesc: "Bali is known for beaches, rice terraces, temples, and peaceful retreats.",
      duration: "5-7 Days",
      price: "₹70,000",
      rating: 4.8,
      packageIncluded: true
    },
    {
      id: "vietnam",
      name: "Vietnam",
      type: "international",
      category: "destination",
      image: `${APP_ROOT}assets/images/vietnam.png`,
      shortDesc: "Historic cities and breathtaking natural beauty.",
      longDesc: "Vietnam offers cultural heritage, landscapes, and delicious cuisine.",
      duration: "6-8 Days",
      price: "₹72,000",
      rating: 4.6,
      packageIncluded: true
    }
  ],

  domestic: [
    {
      id: "goa",
      name: "Goa",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/goa.png`,
      shortDesc: "Beaches, nightlife, and Portuguese charm.",
      longDesc: "Goa is India’s most popular beach destination with vibrant nightlife.",
      duration: "3-5 Days",
      price: "₹25,000",
      rating: 4.7,
      packageIncluded: true
    },
    {
      id: "rajasthan",
      name: "Rajasthan",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/rajasthan.png`,
      shortDesc: "Royal palaces and desert culture.",
      longDesc: "Rajasthan showcases royal heritage, forts, palaces, and desert landscapes.",
      duration: "6-8 Days",
      price: "₹45,000",
      rating: 4.6,
      packageIncluded: true
    },
    {
      id: "kerala",
      name: "Kerala",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/kerala.png`,
      shortDesc: "Backwaters, hill stations, and greenery.",
      longDesc: "Kerala offers serene backwaters, lush hills, and ayurvedic wellness.",
      duration: "5-7 Days",
      price: "₹35,000",
      rating: 4.8,
      packageIncluded: true
    },
    {
      id: "leh-ladakh",
      name: "Leh & Ladakh",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/leh_ladakh.png`,
      shortDesc: "Adventure in the Himalayas.",
      longDesc: "Leh-Ladakh is famous for high-altitude landscapes and adventure tourism.",
      duration: "6-8 Days",
      price: "₹50,000",
      rating: 4.9,
      packageIncluded: true
    },
    {
      id: "sikkim-darjeeling",
      name: "Sikkim & Darjeeling",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/sikkim_darjeeling.png`,
      shortDesc: "Tea gardens and mountain views.",
      longDesc: "Sikkim and Darjeeling offer peaceful hills, monasteries, and tea estates.",
      duration: "5-7 Days",
      price: "₹40,000",
      rating: 4.7,
      packageIncluded: true
    },
    {
      id: "spiti",
      name: "Spiti Valley",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/spiti.png`,
      shortDesc: "Cold desert and monasteries.",
      longDesc: "Spiti Valley is known for rugged terrain and Buddhist culture.",
      duration: "6-8 Days",
      price: "₹55,000",
      rating: 4.8,
      packageIncluded: true
    },
    {
      id: "uttarakhand",
      name: "Uttarakhand",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/uttarakhand.png`,
      shortDesc: "Spiritual and scenic hill destinations.",
      longDesc: "Uttarakhand offers spiritual sites, hill stations, and nature retreats.",
      duration: "4-6 Days",
      price: "₹30,000",
      rating: 4.6,
      packageIncluded: true
    },
    {
      id: "kashmir",
      name: "Kashmir",
      type: "domestic",
      category: "destination",
      image: `${APP_ROOT}assets/images/kashmir.png`,
      shortDesc: "Paradise on earth with valleys and lakes.",
      longDesc: "Kashmir is famous for scenic beauty, lakes, and snow-capped mountains.",
      duration: "5-7 Days",
      price: "₹42,000",
      rating: 4.9,
      packageIncluded: true
    }
  ]
};



/* ================= HOME DESTINATION RENDER ================= */
/* =========================================
   HOME PAGE DESTINATIONS (FROM destination-data.js)
   LOGIC:
   - Featured: highest startingPrice
   - Others: remaining destinations
========================================= */


/* ===============================
   WISHLIST UTILITIES
================================ */

function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function toggleWishlist(id) {
  let wishlist = getWishlist();

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  saveWishlist(wishlist);
}



/* ===============================
   WISHLIST UTILITIES
================================ */

function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function toggleWishlist(id) {
  let wishlist = getWishlist();

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  saveWishlist(wishlist);
}

/* =========================================
   HOME PAGE PACKAGES (FROM package-data.js)
   LOGIC:
   - Top 4 highest price → Most Popular
   - Remaining → Cheapest 6
========================================= */

const popularPackageGrid = document.getElementById("popularPackageGrid");
const homePackageGrid = document.getElementById("homePackageGrid");

if (typeof packages !== "undefined") {

  // 🔴 STEP 1: SORT ALL BY PRICE DESC
  const sortedByHighPrice = [...packages].sort((a, b) => b.price - a.price);

  // 🔴 STEP 2: TOP 4 → MOST POPULAR
  const mostPopular = sortedByHighPrice.slice(0, 4);

  // 🔵 STEP 3: REMAINING PACKAGES
  const remaining = sortedByHighPrice.slice(4);

  // 🔵 STEP 4: CHEAPEST 6 FROM REMAINING
  const cheapestSix = [...remaining]
    .sort((a, b) => a.price - b.price)
    .slice(0, 6);

  // =============================
  // RENDER MOST POPULAR (4)
  // =============================
  if (popularPackageGrid) {
    mostPopular.forEach(pkg => {
      popularPackageGrid.innerHTML += `
        <div class="package-card animate-card">
          <div class="package-duration">${pkg.duration}</div>
          <img src="${pkg.image}" alt="${pkg.name}">
          <div class="package-content">
            <h4>${pkg.name}</h4>
            <div class="package-location">${pkg.location}</div>
            <p class="package-rating">
  ⭐4.9 
  <span>(Top Rated)</span>
</p>

<p class="package-desc single-line">
  ${pkg.hotel.desc}
</p>

<div class="package-includes">
          <span>✈ Flights</span>
          <span>🏨 Hotel</span>
          <span>🍽 Meals</span>
          <span>🚌 Transfers</span>
        </div>

<div class="package-footer">
              <div class="package-price">₹${pkg.price.toLocaleString("en-IN")}</div>
              <button class="btn-package" data-id="${pkg.id}">View Details</button>
            </div>
          </div>
        </div>
      `;
    });
  }

  // =============================
  // RENDER CHEAPEST 6 (NO OVERLAP)
  // =============================
  if (homePackageGrid) {
    cheapestSix.forEach(pkg => {
      homePackageGrid.innerHTML += `
        <div class="package-card animate-card">
          <div class="package-duration">${pkg.duration}</div>
          <img src="${pkg.image}" alt="${pkg.name}">
          <div class="package-content">
            <h4>${pkg.name}</h4>
            <div class="package-location">${pkg.location}</div>
            <p class="package-rating">
  ⭐3.9 
  <span>(Top Rated)</span>
</p>

<p class="package-desc single-line">
  ${pkg.hotel.desc}
</p>

<div class="package-includes">
          <span>✈ Flights</span>
          <span>🏨 Hotel</span>
          <span>🍽 Meals</span>
          <span>🚌 Transfers</span>
        </div>
            <div class="package-footer">
              <div class="package-price">₹${pkg.price.toLocaleString("en-IN")}</div>
              <button class="btn-package" data-id="${pkg.id}">View Details</button>
            </div>
          </div>
        </div>
      `;
    });
  }
}

/* ===============================
   CARD SCROLL ANIMATION (SAFE)
================================ */

document.addEventListener("DOMContentLoaded", () => {
  const animatedCards = document.querySelectorAll(".animate-card");

  if (animatedCards.length > 0) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    animatedCards.forEach(card => observer.observe(card));
  }
});


/* =====================================================
   AUTO FESTIVE OFFER SYSTEM (ACTIVE + INFO MODE)
===================================================== */

const offerGrid = document.getElementById("offerGrid");
const offerStatusText = document.getElementById("offerStatusText");
const offerCountdown = document.getElementById("offerCountdown");

if (offerGrid && offerStatusText && offerCountdown) {

  const today = new Date();

  const offers = [
    {
      name: "Diwali",
      start: new Date(today.getFullYear(), 9, 25),
      end: new Date(today.getFullYear(), 10, 5),
      badge: "Diwali Season",
      badgeClass: "",
      title: "Diwali Travel Specials",
      description:
        "Celebrate Diwali with exclusive domestic and international travel packages designed for festive joy.",
      points: [
        "✨ Festival-exclusive discounts",
        "🏨 Premium stays",
        "✈ Seamless travel planning"
      ]
    },
    {
      name: "Christmas",
      start: new Date(today.getFullYear(), 11, 20),
      end: new Date(today.getFullYear(), 11, 31),
      badge: "Christmas & New Year",
      badgeClass: "red",
      title: "Christmas & New Year Escapes",
      description:
        "Celebrate Christmas and New Year at magical destinations with curated winter and international trips.",
      points: [
        "🎄 Festive destinations",
        "❄ Winter experiences",
        "🍽 Special dining & events"
      ]
    }
  ];

  const activeOffers = offers.filter(
    offer => today >= offer.start && today <= offer.end
  );

  /* ================= ACTIVE OFFER ================= */
  if (activeOffers.length > 0) {

    const active = activeOffers[0];

    offerStatusText.textContent =
      "🎉 Festive offer is live! Book now before it ends.";
    
    function updateCountdown() {
      const now = new Date();
      const diff = active.end - now;

      if (diff <= 0) {
        offerCountdown.textContent = "";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      offerCountdown.textContent =
        `⏳ Offer ends in ${days}d ${hours}h ${minutes}m`;
    }

    updateCountdown();
    setInterval(updateCountdown, 60000);

    const card = document.createElement("div");
    card.className = "offer-card animate-card";

    card.innerHTML = `
      <div class="offer-badge ${active.badgeClass}">
        ${active.badge}
      </div>
      <h3>${active.title}</h3>
      <p>${active.description}</p>
      <ul>
        ${active.points.map(p => `<li>${p}</li>`).join("")}
      </ul>
    `;

    offerGrid.appendChild(card);

  }
  /* ================= INFO MODE (NO ACTIVE OFFER) ================= */
  else {

    offerStatusText.textContent =
      "Currently, there are no active travel offers. Special festive deals are available during Diwali and Christmas.";

    offerCountdown.textContent = "";

    offers.forEach(offer => {
      const card = document.createElement("div");
      card.className = "offer-card animate-card";

      card.innerHTML = `
        <div class="offer-badge ${offer.badgeClass}">
          ${offer.badge}
        </div>
        <h3>${offer.title}</h3>
        <p>${offer.description}</p>
        <ul>
          ${offer.points.map(p => `<li>${p}</li>`).join("")}
        </ul>
      `;

      offerGrid.appendChild(card);
    });
  }
}


document.querySelector(".subscribe-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you for subscribing to WanderHub!");
});


document.addEventListener("click", e => {
  if (e.target.classList.contains("btn-package")) {
    const id = e.target.dataset.id;
    if (!id) return;
    window.location.href = `${APP_ROOT}pages/package.html?id=${id}`;
  }
});

document.addEventListener("click", function (e) {
  const card = e.target.closest(".destination-premium-card");
  if (!card) return;

  const place = card.dataset.place;
  if (!place) return;

  window.location.href = `${APP_ROOT}pages/destination-details.html?place=${place}`;
});

const homeDestinationGrid = document.getElementById("homeDestinationGrid");

if (homeDestinationGrid && typeof destinations === "object") {

  // Top 6 destinations by highest startingPrice
  const topDestinations = Object.entries(destinations)
    .sort((a, b) => {
      const priceA = parseInt(a[1].startingPrice.replace(/[^0-9]/g, ""));
      const priceB = parseInt(b[1].startingPrice.replace(/[^0-9]/g, ""));
      return priceB - priceA;
    })
    .slice(0, 6);

  homeDestinationGrid.innerHTML = "";

  topDestinations.forEach(([key, data]) => {

    const card = document.createElement("div");
    card.className = "destination-premium-card";

    // ✅ CLICK HANDLER DIRECTLY ON CARD
    card.onclick = () => {
      window.location.href = `${APP_ROOT}pages/destination-details.html?place=${key}`;
    };

    card.innerHTML = `
      <img src="${data.heroImage}" alt="${data.name}">
      <div class="destination-overlay"></div>

      <div class="destination-info">
        <h4>${data.name}</h4>
        <div class="destination-meta">${data.location}</div>
        <div class="destination-price">Starting from ${data.startingPrice}</div>
      </div>

      <div class="destination-badge">${data.bestTime}</div>
    `;

    homeDestinationGrid.appendChild(card);
  });
}

function buildAmenities(inclusions = []) {
  const text = inclusions.join(" ").toLowerCase();
  const result = [];

  if (text.includes("flight")) result.push({ icon: "✈", label: "Flights" });
  if (text.includes("meal") || text.includes("breakfast") || text.includes("dinner"))
    result.push({ icon: "🍽", label: "Meals" });
  if (text.includes("hotel") || text.includes("resort") || text.includes("villa"))
    result.push({ icon: "🏨", label: "Hotel" });
  if (text.includes("transfer") || text.includes("pickup"))
    result.push({ icon: "🚐", label: "Transfers" });

  return result.slice(0, 4);
}
