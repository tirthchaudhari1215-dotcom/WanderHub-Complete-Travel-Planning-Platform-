document.addEventListener("DOMContentLoaded", function () {

  const params = new URLSearchParams(window.location.search);
  const place = params.get("place");

  if (!place || !destinations[place]) {
    window.location.href = "destination.html";
    return;
  }

  const data = destinations[place];

  const wishlistBtn = document.getElementById("addToWishlistBtn");

wishlistBtn.addEventListener("click", function () {

  let wishlist = JSON.parse(sessionStorage.getItem("wishlist")) || [];

  const exists = wishlist.some(item => item.key === place);
  if (exists) {
    alert("Already in wishlist ❤️");
    return;
  }

  wishlist.push({
    key: place,
    name: data.name,
    title: data.title,
    image: data.packageImage,
    price: data.price,
    location: data.location
  });

  sessionStorage.setItem("wishlist", JSON.stringify(wishlist));

  wishlistBtn.innerText = "❤️ Added to Wishlist";
  wishlistBtn.disabled = true;
});


  // HERO IMAGE
  document.getElementById("heroSection").style.backgroundImage =
    `url(${data.heroImage})`;

  // HERO TEXT
  document.getElementById("heroLocation").innerText = `📍 ${data.location}`;
  document.getElementById("heroTitle").innerText = data.title;

  // ABOUT SECTION
  document.getElementById("aboutTitle").innerText = `About ${data.name}`;
  document.getElementById("aboutDesc").innerText = data.description;

  // PACKAGE IMAGE 
  document.getElementById("packageImage").src = data.packageImage;

  // PACKAGE TITLE AND LOCATION
  document.querySelector(".package-title").innerText = `Packages for ${data.name}`;
  document.querySelector(".package-location").innerText = data.name;
  document.querySelector(".package-content h3").innerText = data.title;

  // PACKAGE TEXT
  document.getElementById("packageDesc").innerText = data.description;
  document.getElementById("packagePrice").innerText = data.price;
  document.getElementById("packageOldPrice").innerText = data.oldPrice;

  
  // ✅ TAGS (Top Section + Package Card)

const tagBox = document.getElementById("packageTags");
const cardTagBox = document.getElementById("packageCardTags");

tagBox.innerHTML = "";
cardTagBox.innerHTML = "";

data.tags.forEach(tag => {

  const span1 = document.createElement("span");
  span1.className = "tag";
  span1.innerText = tag;
  tagBox.appendChild(span1);

  const span2 = document.createElement("span");
  span2.className = "tag";
  span2.innerText = tag;
  cardTagBox.appendChild(span2);

});



  // NEARBY PLACES
  const placesGrid = document.querySelector(".places-grid");
  placesGrid.innerHTML = "";
  data.nearbyPlaces.forEach(place => {
    const div = document.createElement("div");
    div.className = "place-item";
    div.innerText = `📍 ${place}`;
    placesGrid.appendChild(div);
  });

  // TRANSPORT
  const transportGrid = document.querySelector(".transport-grid");
  transportGrid.innerHTML = "";
  data.transport.forEach(transport => {
    const div = document.createElement("div");
    div.className = "transport-card";
    div.innerHTML = `
      <h4>${transport.type === "Bus Station" ? "🚌" : transport.type === "Rail Station" ? "🚆" : "✈"} ${transport.type}</h4>
      <p>${transport.name}</p>
      <span>${transport.distance}</span>
    `;
    transportGrid.appendChild(div);
  });

  // BEST TIME TO VISIT
  const bestTimeSection = document.querySelectorAll(".info-card")[4].querySelector("p");
  bestTimeSection.innerHTML = `
    The ideal time to visit ${data.name} is during
    <strong>${data.bestTime}</strong>
    . During this period, you'll experience
    the best weather conditions for sightseeing and outdoor activities.
  `;

  // PRICE CARD
  document.querySelector(".price-card h2").innerText = data.startingPrice;

  // QUICK FACTS
  const factsList = document.querySelector(".facts-list");
  factsList.innerHTML = `
    <li><span>Region</span><strong>${data.location}</strong></li>
    <li><span>Country</span><strong>${data.name}</strong></li>
    <li><span>Best Season</span><strong>${data.bestTime}</strong></li>
    <li><span>Price Range</span><strong>${data.priceRange}</strong></li>
  `;
// ✅ BOOK NOW BUTTON WORKING FIX
const bookBtn = document.getElementById("bookNowBtn");

bookBtn.addEventListener("click", function () {
  window.location.href = `book.html?place=${place}`;
});

});

function openPackageDetails() {
  const params = new URLSearchParams(window.location.search);
  const place = params.get("place");

  if (!place || !destinations[place]) {
    alert("Destination not found");
    return;
  }

  const destinationName = destinations[place].name.toLowerCase();

  // Find matching package
  const matchedPackage = packages.find(pkg =>
    pkg.location.toLowerCase().includes(destinationName)
  );

  if (!matchedPackage) {
    alert("Package not available for this destination");
    return;
  }

  // Redirect to package page with package ID
  window.location.href = `package.html?id=${matchedPackage.id}`;
}
