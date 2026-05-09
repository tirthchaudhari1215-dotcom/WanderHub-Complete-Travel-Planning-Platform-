let discount = 0;
let basePrice = 0;

document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);
  const placeKey = params.get("place");

  if (!placeKey || !destinations[placeKey]) {
    alert("❌ Destination data not found");
    return;
  }

  const data = destinations[placeKey];

  // ✅ Load Package Summary (RIGHT SIDE)
  document.getElementById("pkgImage").src = data.heroImage;
  document.getElementById("pkgName").innerText = data.name;
  document.getElementById("pkgLocation").innerText = data.location;
  document.getElementById("pkgDuration").innerText = data.duration;
  document.getElementById("pkgHotel").innerText = data.hotel;
  document.getElementById("pkgRating").innerText = data.rating;

  // Inclusions
  const inc = document.getElementById("pkgInclusions");
  inc.innerHTML = "";
  if (Array.isArray(data.inclusions)) {
  data.inclusions.forEach(i => {
    inc.innerHTML += `<span class="info-pill">${i}</span>`;
  });
}

  basePrice = data.startingPrice
  ? parseInt(String(data.startingPrice).replace(/\D/g, ""))
  : 0;


  updatePrice();

  document.getElementById("travelers")
    .addEventListener("input", updatePrice);

  document.getElementById("roomType")
    .addEventListener("change", updatePrice);

  document.getElementById("bookingForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      if (!e.target.checkValidity()) {
        e.target.reportValidity();
        return;
      }

      const email = document.getElementById("email").value;
      const name = document.getElementById("fullName").value;
      const orderId = Math.floor(100000 + Math.random() * 900000);

      localStorage.setItem("wh_booking", JSON.stringify({
        name,
        email,
        orderId
      }));

      window.location.href = `Booked.html?order=${orderId}&email=${encodeURIComponent(email)}`;
    });
});

// ✅ Promo Code
function applyPromo() {
  const code = document.getElementById("promoCode").value.trim();

  if (code === "WANDER10") {
    discount = 0.10;
    document.getElementById("discountRow").style.display = "flex";
  } else if (code === "FIRST2000") {
    discount = 2000;
    document.getElementById("discountRow").style.display = "flex";
  } else {
    discount = 0;
    document.getElementById("discountRow").style.display = "none";
    alert("❌ Invalid Promo Code");
  }

  updatePrice();
}

// ✅ Price Calculator
function updatePrice() {
  const travelers = Number(document.getElementById("travelers").value);
  const roomType = document.getElementById("roomType").value;

  let roomCharge = 0;
  if (roomType === "luxury") roomCharge = 10000;
  if (roomType === "family") roomCharge = 500 * travelers;

  let subtotal = basePrice * travelers + roomCharge;
  let tax = subtotal * 0.05;

  let discountValue =
    discount < 1 ? subtotal * discount : discount;

  let total = subtotal + tax - discountValue;

  // UI Update
  document.getElementById("summaryTravelers").innerText = travelers;
  document.getElementById("summaryBasePrice").innerText = "₹" + (basePrice * travelers);
  document.getElementById("summaryRoomPrice").innerText = "₹" + roomCharge;
  document.getElementById("summaryTax").innerText = "₹" + tax.toFixed(0);
  document.getElementById("summaryDiscount").innerText = "-₹" + discountValue.toFixed(0);
  document.getElementById("summaryTotal").innerText = "₹" + total.toFixed(0);
  document.getElementById("btnAmount").innerText = "₹" + total.toFixed(0);
}

