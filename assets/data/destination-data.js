var WH_ASSET_ROOT = window.location.pathname.includes("/pages/") ? "../assets/images/" : "assets/images/";
const destinations = {
  switzerland: {
    name: "Switzerland",
    location: "Europe",
    heroImage: WH_ASSET_ROOT + "switzerland.avif",
    packageImage: WH_ASSET_ROOT + "switzerland.avif",
    title: "Swiss Alpine Escape",
    description:
      "Experience breathtaking alpine landscapes, scenic train journeys, and world-class mountain resorts in Switzerland.",
    price: "₹1,45,999",
    oldPrice: "₹2,25,999",
    tags: ["#Mountains", "#Adventure", "#Luxury"],
    nearbyPlaces: ["Jungfrau", "Lake Geneva", "Matterhorn", "Interlaken", "Lucerne", "Rhine Falls"],
    transport: [
      { type: "Bus Station", name: "Zurich Bus Station", distance: "2 km" },
      { type: "Rail Station", name: "Zurich Hauptbahnhof", distance: "1 km" },
      { type: "Airport", name: "Zurich Airport", distance: "10 km" }
    ],
    bestTime: "Jun - Sep",
    priceRange: "₹1,20,000 - ₹3,50,000",
    startingPrice: "₹1,20,000"
  },

  bali: {
    name: "Bali",
    location: "Indonesia",
    heroImage: WH_ASSET_ROOT + "bali.avif",
    packageImage: WH_ASSET_ROOT + "bali.png",
    title: "Bali Tropical Paradise",
    description:
      "Relax on pristine beaches, explore lush rice terraces, and enjoy luxurious island living in Bali.",
    price: "₹95,999",
    oldPrice: "₹1,55,999",
    tags: ["#Beach", "#Honeymoon", "#Luxury"],
    nearbyPlaces: ["Ubud Rice Terraces", "Mount Batur", "Tanah Lot Temple", "Seminyak Beach", "Kuta Beach", "Sacred Monkey Forest"],
    transport: [
      { type: "Bus Station", name: "Bali Bus Terminal", distance: "5 km" },
      { type: "Rail Station", name: "Not available", distance: "N/A" },
      { type: "Airport", name: "Ngurah Rai Airport", distance: "15 km" }
    ],
    bestTime: "Apr - Oct",
    priceRange: "₹80,000 - ₹2,00,000",
    startingPrice: "₹80,000"
  },

  paris: {
    name: "Paris",
    location: "France",
    heroImage: WH_ASSET_ROOT + "paris.avif",
    packageImage: WH_ASSET_ROOT + "paris.avif",
    title: "Romantic Paris Getaway",
    description:
      "Discover iconic landmarks, charming cafés, and romantic streets in the city of love.",
    price: "₹1,35,999",
    oldPrice: "₹1,95,999",
    tags: ["#Romance", "#City", "#Luxury"],
    nearbyPlaces: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Champs-Élysées", "Seine River", "Montmartre"],
    transport: [
      { type: "Bus Station", name: "Paris Bus Station", distance: "3 km" },
      { type: "Rail Station", name: "Gare du Nord", distance: "2 km" },
      { type: "Airport", name: "Charles de Gaulle Airport", distance: "25 km" }
    ],
    bestTime: "Nov - Feb",
    priceRange: "₹1,00,000 - ₹2,50,000",
    startingPrice: "₹1,00,000"
  },

  dubai: {
    name: "Dubai",
    location: "UAE",
    heroImage: WH_ASSET_ROOT + "dubai.avif",
    packageImage: WH_ASSET_ROOT + "dubai.png",
    title: "Dubai Luxury Escape",
    description:
      "Enjoy world-class shopping, desert safaris, and ultra-luxury experiences in Dubai.",
    price: "₹1,10,999",
    oldPrice: "₹1,65,999",
    tags: ["#Luxury", "#City", "#Adventure"],
    nearbyPlaces: ["Burj Khalifa", "Palm Jumeirah", "Dubai Mall", "Desert Safari", "Dubai Marina", "Jumeirah Beach"],
    transport: [
      { type: "Bus Station", name: "Dubai Central Bus Station", distance: "4 km" },
      { type: "Rail Station", name: "Dubai Metro", distance: "1 km" },
      { type: "Airport", name: "Dubai International Airport", distance: "5 km" }
    ],
    bestTime: "Nov - Feb",
    priceRange: "₹90,000 - ₹2,50,000",
    startingPrice: "₹90,000"
  },

  thailand: {
    name: "Thailand",
    location: "Asia",
    heroImage: WH_ASSET_ROOT + "thailand.avif",
    packageImage: WH_ASSET_ROOT + "thailand.png",
    title: "Thailand Island Adventure",
    description:
      "Explore vibrant cities, tropical islands, and rich culture in Thailand.",
    price: "₹85,999",
    oldPrice: "₹1,25,999",
    tags: ["#Beach", "#Adventure", "#Budget"],
    nearbyPlaces: ["Phi Phi Islands", "Bangkok Temples", "Chiang Mai", "Ayutthaya", "Krabi", "Pattaya"],
    transport: [
      { type: "Bus Station", name: "Bangkok Bus Terminal", distance: "6 km" },
      { type: "Rail Station", name: "Hua Lamphong Station", distance: "4 km" },
      { type: "Airport", name: "Suvarnabhumi Airport", distance: "30 km" }
    ],
    bestTime: "Nov - Feb",
    priceRange: "₹70,000 - ₹1,80,000",
    startingPrice: "₹70,000"
  },

  maldives: {
    name: "Maldives",
    location: "Indian Ocean",
    heroImage: WH_ASSET_ROOT + "maldives.jpg",
    packageImage: WH_ASSET_ROOT + "maldives_2.jpg",
    title: "Maldives Paradise Escape",
    description:
      "Luxurious overwater bungalows, crystal clear waters, and romantic getaways in the Maldives.",
    price: "₹1,50,999",
    oldPrice: "₹2,00,999",
    tags: ["#Beach", "#Luxury", "#Romance"],
    nearbyPlaces: ["Maafushi Island", "Male City", "Banana Reef", "Hulhumale", "Addu Atoll", "Ari Atoll"],
    transport: [
      { type: "Airport", name: "Malé International Airport", distance: "5 km" },
      { type: "Bus Station", name: "Not available", distance: "N/A" },
      { type: "Rail Station", name: "Not available", distance: "N/A" }
    ],
    bestTime: "Nov - Apr",
    priceRange: "₹1,00,000 - ₹3,00,000",
    startingPrice: "₹1,00,000"
  },


 vietnam : {
  name: "Vietnam",
  location: "Southeast Asia",
  heroImage: WH_ASSET_ROOT + "vietnam.png",
  packageImage: WH_ASSET_ROOT + "vietnam_2.jpg",
  title: "Vietnam Cultural Discovery",
  description:
    "Explore vibrant cities, ancient temples, and stunning landscapes like Ha Long Bay in Vietnam.",
  price: "₹88,999",
  oldPrice: "₹1,30,999",
  tags: ["#Culture", "#Nature", "#Adventure"],
  nearbyPlaces: ["Ha Long Bay", "Hanoi Old Quarter", "Hoi An", "Da Nang", "Ho Chi Minh City", "Mekong Delta"],
  transport: [
    { type: "Bus Station", name: "Hanoi Bus Station", distance: "5 km" },
    { type: "Rail Station", name: "Hanoi Railway Station", distance: "3 km" },
    { type: "Airport", name: "Noi Bai International Airport", distance: "25 km" }
  ],
  bestTime: "Mar - May & Sep - Nov",
  priceRange: "₹75,000 - ₹2,00,000",
  startingPrice: "₹75,000"
},

rajasthan : {
  name: "Rajasthan",
  location: "India",
  heroImage: WH_ASSET_ROOT + "rajasthan.png",
  packageImage: WH_ASSET_ROOT + "rajasthan_2.jpg",
  title: "Royal Rajasthan Heritage Tour",
  description:
    "Experience majestic forts, royal palaces, desert safaris, and rich heritage in Rajasthan.",
  price: "₹45,999",
  oldPrice: "₹75,999",
  tags: ["#Heritage", "#Royal", "#Desert"],
  nearbyPlaces: ["Jaipur", "Udaipur", "Jaisalmer", "Mehrangarh Fort", "Pushkar", "Ranthambore"],
  transport: [
    { type: "Bus Station", name: "Jaipur Bus Stand", distance: "4 km" },
    { type: "Rail Station", name: "Jaipur Junction", distance: "3 km" },
    { type: "Airport", name: "Jaipur International Airport", distance: "12 km" }
  ],
  bestTime: "Oct - Mar",
  priceRange: "₹35,000 - ₹1,20,000",
  startingPrice: "₹35,000"
},

kashmir : {
  name: "Kashmir",
  location: "India",
  heroImage: WH_ASSET_ROOT + "kashmir.png",
  packageImage: WH_ASSET_ROOT + "kashmir_2.jpg",
  title: "Heaven on Earth Kashmir",
  description:
    "Enjoy snow-capped mountains, Dal Lake houseboats, and breathtaking valleys in Kashmir.",
  price: "₹55,999",
  oldPrice: "₹95,999",
  tags: ["#Mountains", "#Snow", "#Romantic"],
  nearbyPlaces: ["Srinagar", "Gulmarg", "Pahalgam", "Sonmarg", "Dal Lake", "Betaab Valley"],
  transport: [
    { type: "Bus Station", name: "Srinagar Bus Stand", distance: "3 km" },
    { type: "Rail Station", name: "Jammu Tawi रेलवे स्टेशन", distance: "270 km" },
    { type: "Airport", name: "Srinagar International Airport", distance: "15 km" }
  ],
  bestTime: "Mar - Oct & Dec - Feb (Snow)",
  priceRange: "₹45,000 - ₹1,50,000",
  startingPrice: "₹45,000"
},

lehLadakh : {
  name: "Leh Ladakh",
  location: "India",
  heroImage: WH_ASSET_ROOT + "leh_ladakh.png",
  packageImage: WH_ASSET_ROOT + "leh_2.jpg",
  title: "Leh Ladakh Adventure Expedition",
  description:
    "Explore high mountain passes, monasteries, Pangong Lake, and thrilling road trips in Ladakh.",
  price: "₹65,999",
  oldPrice: "₹1,05,999",
  tags: ["#Adventure", "#Mountains", "#RoadTrip"],
  nearbyPlaces: ["Pangong Lake", "Nubra Valley", "Khardung La Pass", "Leh Palace", "Magnetic Hill", "Hemis Monastery"],
  transport: [
    { type: "Bus Station", name: "Leh Bus Stand", distance: "2 km" },
    { type: "Rail Station", name: "Jammu Tawi Station", distance: "700 km" },
    { type: "Airport", name: "Kushok Bakula Rimpochee Airport", distance: "5 km" }
  ],
  bestTime: "May - Sep",
  priceRange: "₹55,000 - ₹1,80,000",
  startingPrice: "₹55,000"
},

 malaysia : {
  name: "Malaysia",
  location: "Southeast Asia",
  heroImage: WH_ASSET_ROOT + "malaysia.png",
  packageImage: WH_ASSET_ROOT + "malaysia_2.jpg",
  title: "Malaysia City & Nature Escape",
  description:
    "Discover Kuala Lumpur’s skyline, tropical islands, rainforests, and vibrant culture in Malaysia.",
  price: "₹92,999",
  oldPrice: "₹1,40,999",
  tags: ["#City", "#Nature", "#Luxury"],
  nearbyPlaces: ["Petronas Towers", "Langkawi", "Genting Highlands", "Penang", "Batu Caves", "KL Tower"],
  transport: [
    { type: "Bus Station", name: "TBS Kuala Lumpur Terminal", distance: "6 km" },
    { type: "Rail Station", name: "KL Sentral Station", distance: "4 km" },
    { type: "Airport", name: "Kuala Lumpur International Airport", distance: "55 km" }
  ],
  bestTime: "Mar - Oct",
  priceRange: "₹80,000 - ₹2,20,000",
  startingPrice: "₹80,000"
},

singapore : {
  name: "Singapore",
  location: "Asia",
  heroImage: WH_ASSET_ROOT + "singapore.png",
  packageImage: WH_ASSET_ROOT + "singapore_2.jpg",
  title: "Singapore Modern City Tour",
  description:
    "Visit Marina Bay Sands, Sentosa Island, Gardens by the Bay, and enjoy world-class attractions.",
  price: "₹1,15,999",
  oldPrice: "₹1,70,999",
  tags: ["#City", "#Luxury", "#FamilyTrip"],
  nearbyPlaces: ["Marina Bay Sands", "Sentosa Island", "Universal Studios", "Merlion Park", "Orchard Road", "Gardens by the Bay"],
  transport: [
    { type: "Bus Station", name: "Golden Mile Complex Bus Terminal", distance: "3 km" },
    { type: "Rail Station", name: "MRT City Hall Station", distance: "2 km" },
    { type: "Airport", name: "Changi International Airport", distance: "20 km" }
  ],
  bestTime: "Feb - Apr",
  priceRange: "₹1,00,000 - ₹2,80,000",
  startingPrice: "₹1,00,000"
},

southAfrica : {
  name: "South Africa",
  location: "Africa",
  heroImage: WH_ASSET_ROOT + "south_africa.png",
  packageImage: WH_ASSET_ROOT + "south_africa_2.jpg",
  title: "South Africa Safari Adventure",
  description:
    "Experience thrilling safaris, Cape Town landscapes, wildlife reserves, and cultural diversity.",
  price: "₹1,85,999",
  oldPrice: "₹2,50,999",
  tags: ["#Safari", "#Adventure", "#Wildlife"],
  nearbyPlaces: ["Cape Town", "Kruger National Park", "Table Mountain", "Johannesburg", "Garden Route", "Robben Island"],
  transport: [
    { type: "Bus Station", name: "Cape Town Bus Station", distance: "4 km" },
    { type: "Rail Station", name: "Cape Town Railway Station", distance: "3 km" },
    { type: "Airport", name: "Cape Town International Airport", distance: "20 km" }
  ],
  bestTime: "May - Sep (Safari Season)",
  priceRange: "₹1,60,000 - ₹4,00,000",
  startingPrice: "₹1,60,000"
},

kerala : {
  name: "Kerala",
  location: "India",
  heroImage: WH_ASSET_ROOT + "kerala.png",
  packageImage: WH_ASSET_ROOT + "kerala_2.jpg",
  title: "Kerala Backwaters & Nature Retreat",
  description:
    "Relax in serene backwaters, tea plantations, beaches, and rich culture in God’s Own Country Kerala.",
  price: "₹42,999",
  oldPrice: "₹70,999",
  tags: ["#Backwaters", "#Nature", "#Relax"],
  nearbyPlaces: ["Alleppey", "Munnar", "Kochi", "Wayanad", "Varkala Beach", "Thekkady"],
  transport: [
    { type: "Bus Station", name: "Kochi Bus Terminal", distance: "5 km" },
    { type: "Rail Station", name: "Ernakulam Junction", distance: "3 km" },
    { type: "Airport", name: "Cochin International Airport", distance: "30 km" }
  ],
  bestTime: "Sep - Mar",
  priceRange: "₹35,000 - ₹1,20,000",
  startingPrice: "₹35,000"
},

goa : {
  name: "Goa",
  location: "India",
  heroImage: WH_ASSET_ROOT + "goa.jpg",
  packageImage: WH_ASSET_ROOT + "goa_2.jpg",
  title: "Goa Beach Party Escape",
  description:
    "Enjoy sunny beaches, vibrant nightlife, water sports, and Portuguese heritage in Goa.",
  price: "₹35,999",
  oldPrice: "₹60,999",
  tags: ["#Beach", "#Party", "#Relax"],
  nearbyPlaces: ["Baga Beach", "Calangute Beach", "Fort Aguada", "Anjuna Beach", "Dudhsagar Falls", "Panaji City"],
  transport: [
    { type: "Bus Station", name: "Panaji Bus Stand", distance: "4 km" },
    { type: "Rail Station", name: "Madgaon Railway Station", distance: "35 km" },
    { type: "Airport", name: "Manohar International Airport", distance: "30 km" }
  ],
  bestTime: "Nov - Feb",
  priceRange: "₹25,000 - ₹1,00,000",
  startingPrice: "₹25,000"
},

manali : {
  name: "Manali",
  location: "India",
  heroImage: WH_ASSET_ROOT + "manali.jpg",
  packageImage: WH_ASSET_ROOT + "manali_2.jpg",
  title: "Manali Himalayan Adventure",
  description:
    "A beautiful hill station perfect for snow adventures, scenic valleys, and peaceful retreats.",
  price: "₹40,999",
  oldPrice: "₹70,999",
  tags: ["#Mountains", "#Snow", "#Adventure"],
  nearbyPlaces: ["Solang Valley", "Rohtang Pass", "Hadimba Temple", "Old Manali", "Manikaran", "Beas River"],
  transport: [
    { type: "Bus Station", name: "Manali Bus Depot", distance: "2 km" },
    { type: "Rail Station", name: "Chandigarh Railway Station", distance: "300 km" },
    { type: "Airport", name: "Bhuntar Airport", distance: "50 km" }
  ],
  bestTime: "Oct - Feb (Snow) & Mar - Jun",
  priceRange: "₹35,000 - ₹1,20,000",
  startingPrice: "₹35,000"
},

japan : {
  name: "Japan",
  location: "East Asia",
  heroImage: WH_ASSET_ROOT + "japan.jpg",
  packageImage: WH_ASSET_ROOT + "japan_2.jpg",
  title: "Japan Cherry Blossom Tour",
  description:
    "Explore Tokyo, Kyoto temples, Mount Fuji, and world-famous cherry blossom season in Japan.",
  price: "₹1,90,999",
  oldPrice: "₹2,70,999",
  tags: ["#Culture", "#Luxury", "#City"],
  nearbyPlaces: ["Tokyo", "Kyoto", "Osaka", "Mount Fuji", "Hiroshima", "Nara"],
  transport: [
    { type: "Bus Station", name: "Tokyo Bus Terminal", distance: "5 km" },
    { type: "Rail Station", name: "Tokyo Station", distance: "2 km" },
    { type: "Airport", name: "Narita International Airport", distance: "60 km" }
  ],
  bestTime: "Mar - May & Oct - Nov",
  priceRange: "₹1,70,000 - ₹4,50,000",
  startingPrice: "₹1,70,000"
},

greece : {
  name: "Greece",
  location: "Europe",
  heroImage: WH_ASSET_ROOT + "greece.jpg",
  packageImage: WH_ASSET_ROOT + "greece_2.jpg",
  title: "Greek Islands Getaway",
  description:
    "Enjoy stunning beaches, whitewashed villages, and historic ruins in Greece.",
  price: "₹1,55,999",
  oldPrice: "₹2,10,999",
  tags: ["#Islands", "#Romance", "#Luxury"],
  nearbyPlaces: ["Santorini", "Mykonos", "Athens", "Acropolis", "Delphi", "Crete"],
  transport: [
    { type: "Bus Station", name: "Athens Bus Terminal", distance: "6 km" },
    { type: "Rail Station", name: "Athens Railway Station", distance: "4 km" },
    { type: "Airport", name: "Athens International Airport", distance: "35 km" }
  ],
  bestTime: "Apr - Oct",
  priceRange: "₹1,40,000 - ₹3,80,000",
  startingPrice: "₹1,40,000"
},

turkey : {
  name: "Turkey",
  location: "Europe/Asia",
  heroImage: WH_ASSET_ROOT + "turkey.jpg",
  packageImage: WH_ASSET_ROOT + "turkey_2.jpg",
  title: "Turkey Historical Wonders",
  description:
    "Discover Istanbul, Cappadocia hot air balloons, and ancient Ottoman culture.",
  price: "₹1,25,999",
  oldPrice: "₹1,80,999",
  tags: ["#History", "#Culture", "#Adventure"],
  nearbyPlaces: ["Istanbul", "Cappadocia", "Pamukkale", "Antalya", "Grand Bazaar", "Blue Mosque"],
  transport: [
    { type: "Bus Station", name: "Istanbul Bus Terminal", distance: "5 km" },
    { type: "Rail Station", name: "Sirkeci Station", distance: "3 km" },
    { type: "Airport", name: "Istanbul Airport", distance: "40 km" }
  ],
  bestTime: "Apr - Jun & Sep - Nov",
  priceRange: "₹1,10,000 - ₹3,00,000",
  startingPrice: "₹1,10,000"
},

egypt : {
  name: "Egypt",
  location: "Africa",
  heroImage: WH_ASSET_ROOT + "egypt.jpg",
  packageImage: WH_ASSET_ROOT + "egypt_2.jpg",
  title: "Egypt Pyramid Adventure",
  description:
    "Explore the ancient pyramids, Nile cruises, and rich history of Egypt.",
  price: "₹1,45,999",
  oldPrice: "₹2,05,999",
  tags: ["#History", "#Adventure", "#Culture"],
  nearbyPlaces: ["Pyramids of Giza", "Cairo Museum", "Luxor", "Nile River", "Aswan", "Valley of the Kings"],
  transport: [
    { type: "Bus Station", name: "Cairo Bus Terminal", distance: "6 km" },
    { type: "Rail Station", name: "Ramses Railway Station", distance: "3 km" },
    { type: "Airport", name: "Cairo International Airport", distance: "22 km" }
  ],
  bestTime: "Oct - Apr",
  priceRange: "₹1,20,000 - ₹3,50,000",
  startingPrice: "₹1,20,000"
},

australia : {
  name: "Australia",
  location: "Oceania",
  heroImage: WH_ASSET_ROOT + "australia.jpg",
  packageImage: WH_ASSET_ROOT + "australia_2.jpg",
  title: "Australia Wildlife & City Tour",
  description:
    "Discover Sydney Opera House, Great Barrier Reef, and unique wildlife adventures.",
  price: "₹2,10,999",
  oldPrice: "₹2,90,999",
  tags: ["#Wildlife", "#Luxury", "#Adventure"],
  nearbyPlaces: ["Sydney", "Melbourne", "Great Barrier Reef", "Gold Coast", "Perth", "Blue Mountains"],
  transport: [
    { type: "Bus Station", name: "Sydney Bus Terminal", distance: "5 km" },
    { type: "Rail Station", name: "Central Station Sydney", distance: "2 km" },
    { type: "Airport", name: "Sydney Kingsford Smith Airport", distance: "8 km" }
  ],
  bestTime: "Sep - Nov & Mar - May",
  priceRange: "₹1,90,000 - ₹5,50,000",
  startingPrice: "₹1,90,000"
},

newyork : {
  name: "New York",
  location: "USA",
  heroImage: WH_ASSET_ROOT + "new_york.jpg",
  packageImage: WH_ASSET_ROOT + "newyork_2.jpg",
  title: "New York City Lights Tour",
  description:
    "Explore Times Square, Central Park, iconic skyscrapers, and vibrant city life in NYC.",
  price: "₹2,00,999",
  oldPrice: "₹2,80,999",
  tags: ["#City", "#Luxury", "#Adventure"],
  nearbyPlaces: ["Times Square", "Central Park", "Statue of Liberty", "Brooklyn Bridge", "Empire State Building", "Broadway"],
  transport: [
    { type: "Bus Station", name: "Port Authority Bus Terminal", distance: "3 km" },
    { type: "Rail Station", name: "Grand Central Terminal", distance: "2 km" },
    { type: "Airport", name: "John F. Kennedy International Airport", distance: "25 km" }
  ],
  bestTime: "Apr - Jun & Sep - Dec",
  priceRange: "₹1,80,000 - ₹6,00,000",
  startingPrice: "₹1,80,000"
}

};