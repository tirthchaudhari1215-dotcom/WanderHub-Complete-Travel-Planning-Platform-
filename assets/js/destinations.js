const grid = document.getElementById("destinationsGrid");

Object.entries(destinations).forEach(([key, data]) => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="image-container">
      <img src="${data.heroImage}" alt="${data.name}">
      
      ${data.bestTime ? `<span class="date-badge">${data.bestTime}</span>` : ""}

      <div class="country-overlay">
        <h3>${data.name}</h3>
      </div>

      <button class="explore-btn" onclick="openDestination('${key}')">
        Explore
      </button>
    </div>

    <div class="card-details">
      <div class="rating">
        <i class="fas fa-star"></i>
        4.8 <span>(Popular)</span>
      </div>

      <div class="price-info">
        <span class="start-from">Starting from</span>
        <span class="price">${data.startingPrice}</span>
      </div>
    </div>
  `;

  grid.appendChild(card);
});
