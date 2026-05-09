if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
  sessionStorage.removeItem("wishlist");
}

document.addEventListener("DOMContentLoaded", () => {

  const grid = document.getElementById("wishlistGrid");
  const empty = document.getElementById("wishlistEmpty");

  if (!grid || !empty) {
    console.error("Wishlist DOM not found");
    return;
  }

  const wishlist = JSON.parse(sessionStorage.getItem("wishlist")) || [];

  console.log("Wishlist data:", wishlist);

  if (wishlist.length === 0) {
    empty.style.display = "block";
    grid.innerHTML = "";
    return;
  }

  empty.style.display = "none";
  grid.innerHTML = "";

  wishlist.forEach(item => {
    const card = document.createElement("div");
    card.className = "wishlist-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="wishlist-content d-flex justify-content-between align-items-center">
  <div class="wishlist-text">
    <h4>${item.title}</h4>
    <p>📍 ${item.name}</p>
    <strong class="wishlist-price">${item.price}</strong>
  </div>

  <a href="destination-details.html?place=${item.key}"
     class="wishlist-btn">
     View Details
  </a>
</div>
    `;

    grid.appendChild(card);
  });

});
