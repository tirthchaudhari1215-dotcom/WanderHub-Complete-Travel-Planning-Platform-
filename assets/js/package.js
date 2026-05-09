// --- 1. PACKAGE DATA WITH DETAILED ITINERARY & HOTELS ---
const packages = [
  {
    id: 1,
    name: "Switzerland Alpine Escape",
    location: "Switzerland",
    image: "../assets/images/switzerland.avif",
    price: 145999,
    duration: "7 Days / 6 Nights",
    hotel: {
        name: "Swiss Alps Grand Hotel",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/switzerland.avif",
        desc: "Luxury alpine resort with stunning mountain views, spa facilities, and gourmet Swiss cuisine."
    },
    pickup: "Zurich Airport",
    inclusions: ["Return Flight Tickets", "Swiss Travel Pass", "Breakfast & Dinner", "Jungfraujoch Excursion", "All Hotel Taxes & Transfers"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Zurich", desc: "Pickup from Zurich Airport. Transfer to hotel. Evening stroll at Lake Zurich and Bahnhofstrasse shopping street." },
      { day: "Day 2", title: "Zurich to Lucerne", desc: "Scenic train journey to Lucerne. Visit Chapel Bridge, Lion Monument, and Lake Lucerne boat cruise." },
      { day: "Day 3", title: "Mount Titlis Excursion", desc: "Cable car ride to Mount Titlis. Experience the Rotair revolving gondola and Ice Flyer chairlift. Visit Glacier Cave." },
      { day: "Day 4", title: "Interlaken Adventure", desc: "Transfer to Interlaken. Paragliding over Swiss Alps (optional). Visit Harder Kulm viewpoint." },
      { day: "Day 5", title: "Jungfraujoch - Top of Europe", desc: "Train journey to Jungfraujoch at 3,454m. Visit Ice Palace, Sphinx Observatory, and snow activities." },
      { day: "Day 6", title: "Rhine Falls & Zurich", desc: "Visit Europe's largest waterfall - Rhine Falls. Return to Zurich for shopping and farewell dinner." },
      { day: "Day 7", title: "Departure", desc: "Transfer to Zurich Airport for return flight with unforgettable Swiss memories." }
    ]
  },
  {
    id: 2,
    name: "Bali Tropical Paradise",
    location: "Bali, Indonesia",
    image: "../assets/images/bali.avif",
    price: 95999,
    duration: "6 Days / 5 Nights",
    hotel: {
        name: "Ubud Luxury Villa & Seminyak Beach Resort",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/bali.avif",
        desc: "Private pool villas in Ubud and beachfront resort in Seminyak with spa and infinity pool."
    },
    pickup: "Ngurah Rai International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast", "Ubud Rice Terrace Tour", "Tanah Lot Sunset Tour", "Balinese Spa Session"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Bali", desc: "Pickup from airport. Transfer to Ubud. Welcome drink and traditional Balinese massage. Evening at leisure." },
      { day: "Day 2", title: "Ubud Cultural Tour", desc: "Visit Tegalalang Rice Terraces, Sacred Monkey Forest, Ubud Palace, and traditional art market. Coffee plantation tour." },
      { day: "Day 3", title: "Mount Batur Sunrise Trek", desc: "Early morning trek to Mount Batur summit for sunrise. Breakfast at the crater. Visit Tirta Empul Temple." },
      { day: "Day 4", title: "Seminyak Beach Transfer", desc: "Transfer to Seminyak. Beach club relaxation. Visit Tanah Lot Temple for spectacular sunset views." },
      { day: "Day 5", title: "Water Sports & Beach Day", desc: "Water sports at Tanjung Benoa (parasailing, jet ski, banana boat). Evening at Seminyak Beach with beach clubs." },
      { day: "Day 6", title: "Departure", desc: "Last minute shopping at Seminyak boutiques. Transfer to airport for return flight." }
    ]
  },
  {
    id: 3,
    name: "Romantic Paris Getaway",
    location: "Paris, France",
    image: "../assets/images/paris.avif",
    price: 135999,
    duration: "5 Days / 4 Nights",
    hotel: {
        name: "Le Marais Boutique Hotel",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/paris.avif",
        desc: "Charming boutique hotel in the heart of Paris with Eiffel Tower views and French breakfast."
    },
    pickup: "Charles de Gaulle Airport",
    inclusions: ["Return Flight Tickets", "Paris Metro Pass", "Breakfast", "Eiffel Tower Skip-the-Line Tickets", "Seine River Cruise", "Louvre Museum Entry"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Paris", desc: "Pickup from airport. Check-in to hotel. Evening stroll at Champs-Élysées and Arc de Triomphe. Welcome dinner at French bistro." },
      { day: "Day 2", title: "Iconic Paris", desc: "Visit Eiffel Tower (2nd floor access). Lunch at Trocadéro. Explore Louvre Museum and Mona Lisa. Evening Seine River cruise." },
      { day: "Day 3", title: "Montmartre & Versailles", desc: "Morning at Sacré-Cœur and Montmartre artists' square. Afternoon trip to Palace of Versailles and gardens." },
      { day: "Day 4", title: "Notre-Dame & Latin Quarter", desc: "Visit Notre-Dame Cathedral exterior. Explore Latin Quarter, Panthéon, and Luxembourg Gardens. Shopping at Le Marais." },
      { day: "Day 5", title: "Departure", desc: "Last minute shopping at Galeries Lafayette. Transfer to airport with romantic Parisian memories." }
    ]
  },
  {
    id: 4,
    name: "Dubai Luxury Escape",
    location: "Dubai, UAE",
    image: "../assets/images/dubai.avif",
    price: 110999,
    duration: "5 Days / 4 Nights",
    hotel: {
        name: "Burj Al Arab & Atlantis The Palm",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/dubai.avif",
        desc: "World's most luxurious hotels with private beach access, underwater suites, and Michelin-star dining."
    },
    pickup: "Dubai International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast & Dinner", "Burj Khalifa At The Top", "Desert Safari with BBQ", "Dubai Mall Aquarium"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Dubai", desc: "Pickup from airport. Check-in to luxury hotel. Evening at Dubai Marina and JBR Beach Walk. Dinner cruise on traditional Dhow." },
      { day: "Day 2", title: "Modern Dubai", desc: "Visit Burj Khalifa 124th & 125th floor. Dubai Mall shopping and Aquarium. Evening Dubai Fountain show. Gold Souk visit." },
      { day: "Day 3", title: "Desert Safari Adventure", desc: "Morning at Palm Jumeirah and Atlantis. Afternoon desert safari with dune bashing, camel ride, and BBQ dinner with belly dance." },
      { day: "Day 4", title: "Abu Dhabi Day Trip", desc: "Visit Sheikh Zayed Grand Mosque, Emirates Palace, and Louvre Abu Dhabi. Ferrari World (optional). Return to Dubai." },
      { day: "Day 5", title: "Departure", desc: "Last minute shopping at Dubai Mall or Mall of Emirates. Transfer to airport for return flight." }
    ]
  },
  {
    id: 5,
    name: "Thailand Island Adventure",
    location: "Thailand",
    image: "../assets/images/thailand.avif",
    price: 85999,
    duration: "6 Days / 5 Nights",
    hotel: {
        name: "Bangkok Grand Palace Hotel & Phuket Beach Resort",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/thailand.avif",
        desc: "Luxury city hotel in Bangkok and beachfront resort in Phuket with infinity pool and spa."
    },
    pickup: "Suvarnabhumi International Airport",
    inclusions: ["Return Flight Tickets", "Domestic Flight Bangkok-Phuket", "Breakfast", "Phi Phi Island Tour", "Bangkok Temple Tour", "Thai Massage Session"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Bangkok", desc: "Pickup from airport. Check-in to hotel. Evening visit to Asiatique The Riverfront. Traditional Thai dinner." },
      { day: "Day 2", title: "Bangkok Temples & Culture", desc: "Visit Grand Palace, Wat Pho (Reclining Buddha), Wat Arun. Chao Phraya River boat ride. Evening at Khao San Road." },
      { day: "Day 3", title: "Bangkok to Phuket", desc: "Morning flight to Phuket. Transfer to beach resort. Relax at Patong Beach. Evening at Bangla Road nightlife." },
      { day: "Day 4", title: "Phi Phi Islands Tour", desc: "Full day speedboat tour to Phi Phi Islands. Maya Bay, snorkeling, Viking Cave, and Monkey Beach. Lunch included." },
      { day: "Day 5", title: "Phuket Exploration", desc: "Visit Big Buddha, Wat Chalong Temple. Phuket Old Town. Optional: James Bond Island tour. Sunset at Promthep Cape." },
      { day: "Day 6", title: "Departure", desc: "Morning at leisure. Shopping at Jungceylon Mall. Transfer to airport for return flight." }
    ]
  },
  {
    id: 6,
    name: "Singapore City Explorer",
    location: "Singapore",
    image: "../assets/images/singapore.png",
    price: 98999,
    duration: "5 Days / 4 Nights",
    hotel: {
        name: "Marina Bay Sands",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/singapore.png",
        desc: "Iconic hotel with rooftop infinity pool, casino, and stunning city skyline views."
    },
    pickup: "Changi International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast", "Universal Studios Entry", "Gardens by the Bay", "Night Safari Ticket"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Singapore", desc: "Pickup from Changi Airport. Check-in to Marina Bay Sands. Evening at Marina Bay waterfront and light show." },
      { day: "Day 2", title: "Universal Studios", desc: "Full day at Universal Studios Sentosa. Thrilling rides and shows. Evening at Sentosa Beach and cable car ride." },
      { day: "Day 3", title: "Gardens & Culture", desc: "Visit Gardens by the Bay, Cloud Forest, and Flower Dome. Chinatown and Little India exploration. Evening at Clarke Quay." },
      { day: "Day 4", title: "Night Safari & Shopping", desc: "Morning at Orchard Road shopping. Afternoon at Singapore Zoo. Evening Night Safari experience with tram ride." },
      { day: "Day 5", title: "Departure", desc: "Visit Merlion Park and Marina Bay. Last minute shopping at Jewel Changi. Transfer to airport for return flight." }
    ]
  },
  {
    id: 7,
    name: "Malaysia Twin Towers Experience",
    location: "Malaysia",
    image: "../assets/images/malaysia.png",
    price: 78999,
    duration: "5 Days / 4 Nights",
    hotel: {
        name: "Kuala Lumpur Grand Hotel",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/malaysia.png",
        desc: "Modern hotel in KLCC area with Petronas Towers view and rooftop pool."
    },
    pickup: "Kuala Lumpur International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast", "Petronas Towers Skybridge", "Batu Caves Tour", "Genting Highlands Trip"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Kuala Lumpur", desc: "Pickup from airport. Check-in to hotel. Evening at KLCC Park and Petronas Towers light show. Dinner at Jalan Alor food street." },
      { day: "Day 2", title: "KL City Tour", desc: "Visit Petronas Twin Towers Skybridge, KL Tower, Merdeka Square, and National Mosque. Shopping at Pavilion KL." },
      { day: "Day 3", title: "Batu Caves & Cultural Tour", desc: "Morning visit to Batu Caves Hindu temple. Explore Chinatown and Central Market. Evening at Bukit Bintang." },
      { day: "Day 4", title: "Genting Highlands", desc: "Day trip to Genting Highlands. Cable car ride, theme park, and casino. Cool mountain weather and strawberry farm." },
      { day: "Day 5", title: "Departure", desc: "Visit Putrajaya (Pink Mosque and government buildings). Shopping at Mid Valley Megamall. Transfer to airport." }
    ]
  },
  {
    id: 8,
    name: "Vietnam Heritage Trail",
    location: "Vietnam",
    image: "../assets/images/vietnam.png",
    price: 89999,
    duration: "6 Days / 5 Nights",
    hotel: {
        name: "Hanoi Old Quarter Hotel & Halong Bay Cruise",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/vietnam.png",
        desc: "Boutique hotel in Hanoi Old Quarter and luxury overnight cruise in Halong Bay."
    },
    pickup: "Noi Bai International Airport",
    inclusions: ["Return Flight Tickets", "Domestic Flight Hanoi-Ho Chi Minh", "Breakfast & Lunch", "Halong Bay Cruise", "Cu Chi Tunnels Tour", "Mekong Delta Trip"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Hanoi", desc: "Pickup from airport. Check-in to hotel. Evening at Hoan Kiem Lake and Old Quarter. Water puppet show." },
      { day: "Day 2", title: "Hanoi City Tour", desc: "Visit Ho Chi Minh Mausoleum, One Pillar Pagoda, Temple of Literature. Cyclo ride through Old Quarter. Egg coffee tasting." },
      { day: "Day 3", title: "Halong Bay Cruise", desc: "Transfer to Halong Bay. Overnight luxury cruise with kayaking, cave exploration, and fresh seafood dinner on deck." },
      { day: "Day 4", title: "Halong to Ho Chi Minh City", desc: "Morning Tai Chi on cruise deck. Return to Hanoi. Flight to Ho Chi Minh City. Evening at Ben Thanh Market." },
      { day: "Day 5", title: "Cu Chi Tunnels & Mekong", desc: "Morning visit to Cu Chi Tunnels. Afternoon Mekong Delta boat tour with coconut candy workshop and fruit gardens." },
      { day: "Day 6", title: "Departure", desc: "Visit War Remnants Museum and Notre-Dame Cathedral. Shopping at Dong Khoi Street. Transfer to airport." }
    ]
  },
  {
    id: 9,
    name: "South Africa Safari Adventure",
    location: "South Africa",
    image: "../assets/images/south_africa.png",
    price: 165999,
    duration: "7 Days / 6 Nights",
    hotel: {
        name: "Cape Town Waterfront Hotel & Kruger Safari Lodge",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/south_africa.png",
        desc: "Luxury waterfront hotel in Cape Town and exclusive safari lodge in Kruger National Park."
    },
    pickup: "Cape Town International Airport",
    inclusions: ["Return Flight Tickets", "Domestic Flight Cape Town-Kruger", "All Meals", "Big Five Safari Drives", "Table Mountain Cable Car", "Wine Tasting Tour"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Cape Town", desc: "Pickup from airport. Check-in to waterfront hotel. Evening at V&A Waterfront with harbor views and shopping." },
      { day: "Day 2", title: "Cape Peninsula Tour", desc: "Visit Table Mountain, Cape Point, Boulders Beach penguins, and Chapman's Peak Drive. Sunset at Camps Bay." },
      { day: "Day 3", title: "Winelands Experience", desc: "Full day tour of Stellenbosch and Franschhoek wine regions. Wine tasting at premium estates. Gourmet lunch." },
      { day: "Day 4", title: "Cape Town to Kruger", desc: "Morning flight to Kruger. Check-in to safari lodge. Afternoon game drive for Big Five spotting. Bush dinner." },
      { day: "Day 5", title: "Full Day Safari", desc: "Early morning and evening game drives. Spot lions, elephants, rhinos, leopards, and buffalos. Bush walk with ranger." },
      { day: "Day 6", title: "Kruger to Cape Town", desc: "Morning game drive. Flight back to Cape Town. Visit Robben Island (Nelson Mandela's prison). Farewell dinner." },
      { day: "Day 7", title: "Departure", desc: "Last minute shopping at Greenmarket Square. Transfer to airport with incredible African memories." }
    ]
  },
  {
    id: 10,
    name: "Kerala Backwaters Escape",
    location: "Kerala, India",
    image: "../assets/images/kerala.png",
    price: 45999,
    duration: "6 Days / 5 Nights",
    hotel: {
        name: "Alleppey Houseboat & Kochi Heritage Hotel",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/KHotel.jpg",
        desc: "Traditional houseboat on Vembanad Lake and heritage hotel in Fort Kochi with colonial architecture."
    },
    pickup: "Cochin International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast & Dinner", "Houseboat Stay", "Backwater Cruise", "Ayurvedic Spa"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Kochi", desc: "Pickup from airport. Transfer to hotel. Evening visit to Chinese Fishing Nets and Dutch Cemetery." },
      { day: "Day 2", title: "Kochi Cultural Tour", desc: "Visit Fort Kochi, St. Francis Church, Dutch Cemetery, and Jewish Synagogue. Evening Kathakali dance performance." },
      { day: "Day 3", title: "Munnar Hill Station", desc: "Drive to Munnar. Visit tea plantations, Eravikulam National Park, and Lockhart Gap viewpoint." },
      { day: "Day 4", title: "Munnar to Alleppey", desc: "Drive to Alleppey. Check-in to houseboat. Backwater cruise with traditional Kerala lunch." },
      { day: "Day 5", title: "Houseboat Experience", desc: "Full day on houseboat exploring Vembanad Lake, bird watching, and village visits. Ayurvedic massage." },
      { day: "Day 6", title: "Departure", desc: "Morning at leisure. Transfer to airport for return flight with serene Kerala memories." }
    ]
  },
  {
    id: 11,
    name: "Rajasthan Royal Heritage",
    location: "Rajasthan, India",
    image: "../assets/images/rajasthan.png",
    price: 52999,
    duration: "7 Days / 6 Nights",
    hotel: {
        name: "Jaipur Palace Hotel & Jodhpur Heritage Resort",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/r_hotel.jpg",
        desc: "Palace hotel in Jaipur with royal architecture and desert resort in Jodhpur with traditional Rajasthani decor."
    },
    pickup: "Jaipur International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast & Dinner", "Palace Tours", "Desert Safari", "Cultural Performances"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Jaipur", desc: "Pickup from airport. Check-in to palace hotel. Evening at Amber Fort light show." },
      { day: "Day 2", title: "Jaipur City Tour", desc: "Visit Amber Fort, City Palace, Jantar Mantar, and Hawa Mahal. Shopping at Johari Bazaar." },
      { day: "Day 3", title: "Jaipur to Jodhpur", desc: "Drive to Jodhpur. Visit Mehrangarh Fort and Jaswant Thada. Evening at Umaid Bhawan Palace." },
      { day: "Day 4", title: "Jodhpur Exploration", desc: "Visit Mandore Gardens, Bishnoi Village, and blue city streets. Traditional Rajasthani dinner." },
      { day: "Day 5", title: "Jaisalmer Desert Safari", desc: "Drive to Jaisalmer. Check-in to desert camp. Evening camel safari and folk dance." },
      { day: "Day 6", title: "Jaisalmer Fort & Villages", desc: "Visit Jaisalmer Fort, Patwon Ki Haveli, and desert villages. Sand dune photography." },
      { day: "Day 7", title: "Departure", desc: "Drive back to Jodhpur. Transfer to airport for return flight with royal Rajasthan experiences." }
    ]
  },
  {
    id: 12,
    name: "Goa Beach Paradise",
    location: "Goa, India",
    image: "../assets/images/goa.jpg",
    price: 39999,
    duration: "5 Days / 4 Nights",
    hotel: {
        name: "Calangute Beach Resort & Anjuna Boutique Hotel",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/goaHotel.jpg",
        desc: "Beachfront resort in North Goa with pool and water sports, and boutique hotel in South Goa with Portuguese architecture."
    },
    pickup: "Goa International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast", "Water Sports", "Dudhsagar Falls", "Goa Carnival Experience"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Goa", desc: "Pickup from airport. Transfer to Calangute resort. Evening beach walk and seafood dinner." },
      { day: "Day 2", title: "North Goa Beaches", desc: "Visit Calangute, Baga, and Anjuna beaches. Water sports like parasailing and jet skiing." },
      { day: "Day 3", title: "South Goa Exploration", desc: "Drive to South Goa. Visit Colva and Margao. Dudhsagar Falls trek and waterfall swim." },
      { day: "Day 4", title: "Goa Cultural Tour", desc: "Visit Old Goa churches, Basilica of Bom Jesus, and Portuguese architecture. Evening at Anjuna flea market." },
      { day: "Day 5", title: "Departure", desc: "Morning at leisure. Shopping at local markets. Transfer to airport for return flight." }
    ]
  },
  {
    id: 13,
    name: "Leh Ladakh Adventure",
    location: "Leh Ladakh, India",
    image: "../assets/images/leh_ladakh.png",
    price: 64999,
    duration: "7 Days / 6 Nights",
    hotel: {
        name: "Leh Palace Hotel & Nubra Valley Camp",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/lhotel.jpg",
        desc: "Heritage hotel in Leh with mountain views and luxury camp in Nubra Valley with traditional Ladakhi tents."
    },
    pickup: "Kushok Bakula Rimpochee Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast & Dinner", "Pangong Lake Visit", "Nubra Valley Tour", "Monastery Tours"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Leh", desc: "Pickup from airport. Acclimatization day. Visit Leh Palace and Shanti Stupa." },
      { day: "Day 2", title: "Leh Sightseeing", desc: "Visit Hemis Monastery, Thiksey Monastery, and Stok Palace. Evening at Leh Market." },
      { day: "Day 3", title: "Pangong Lake", desc: "Drive to Pangong Lake (3rd largest brackish lake). Camping by the lake with stunning views." },
      { day: "Day 4", title: "Pangong to Nubra", desc: "Drive over Khardung La Pass. Visit Nubra Valley, Hunder Sand Dunes, and Diskit Monastery." },
      { day: "Day 5", title: "Nubra Exploration", desc: "Camel safari in sand dunes, Turtuk village visit. Return to Leh via Wari La Pass." },
      { day: "Day 6", title: "Leh Free Day", desc: "Optional activities: Indus River rafting or paragliding. Evening farewell dinner." },
      { day: "Day 7", title: "Departure", desc: "Transfer to airport for return flight with breathtaking Ladakh memories." }
    ]
  },
  {
    id: 14,
    name: "Manali Valley Retreat",
    location: "Manali, India",
    image: "../assets/images/himachal.jpg",
    price: 35999,
    duration: "5 Days / 4 Nights",
    hotel: {
        name: "Manali Riverside Resort",
        rating: "⭐⭐⭐⭐",
        image: "../assets/images/hhotel.jpg",
        desc: "Riverside resort in Manali with valley views, bonfire area, and traditional Himachali architecture."
    },
    pickup: "Bhuntar Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast & Dinner", "Rohtang Pass", "Solang Valley", "Hadimba Temple"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Manali", desc: "Pickup from airport. Transfer to resort. Evening stroll at Mall Road and Vashisht hot springs." },
      { day: "Day 2", title: "Manali Sightseeing", desc: "Visit Hadimba Temple, Manu Temple, and Tibetan Monastery. Evening at leisure." },
      { day: "Day 3", title: "Rohtang Pass Excursion", desc: "Drive to Rohtang Pass (subject to permit). Snow activities and valley views." },
      { day: "Day 4", title: "Solang Valley Adventure", desc: "Visit Solang Valley for paragliding, zorbing, and horse riding. Evening bonfire." },
      { day: "Day 5", title: "Departure", desc: "Morning at leisure. Shopping at local markets. Transfer to airport for return flight." }
    ]
  },
  {
    id: 15,
    name: "Kashmir Valley Dream",
    location: "Kashmir, India",
    image: "../assets/images/kashmir.png",
    price: 49999,
    duration: "6 Days / 5 Nights",
    hotel: {
        name: "Srinagar Houseboat & Gulmarg Resort",
        rating: "⭐⭐⭐⭐⭐",
        image: "../assets/images/kasmirhotel.jpg",
        desc: "Luxury houseboat on Dal Lake and mountain resort in Gulmarg with golf course views."
    },
    pickup: "Srinagar International Airport",
    inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast & Dinner", "Dal Lake Shikara", "Gulmarg Gondola", "Mughal Gardens"],
    itinerary: [
      { day: "Day 1", title: "Arrival in Srinagar", desc: "Pickup from airport. Transfer to houseboat on Dal Lake. Evening shikara ride." },
      { day: "Day 2", title: "Srinagar City Tour", desc: "Visit Mughal Gardens: Nishat, Shalimar, and Chashme Shahi. Evening at houseboat." },
      { day: "Day 3", title: "Gulmarg Excursion", desc: "Drive to Gulmarg. Gondola ride to Apharwat Peak. Skiing or horse riding." },
      { day: "Day 4", title: "Pahalgam Valley", desc: "Drive to Pahalgam. Visit Betaab Valley, Chandanwari, and Lidder River. Trout fishing." },
      { day: "Day 5", title: "Sonamarg & Back", desc: "Drive to Sonamarg (Meadow of Gold). Glacier visit and Thajiwas Glacier trek. Return to Srinagar." },
      { day: "Day 6", title: "Departure", desc: "Morning shikara ride. Transfer to airport for return flight with Kashmir's beauty etched in memory." }
    ]
  },{
  id: 16,
  name: "Maldives Luxury Overwater Escape",
  location: "Maldives",
  image: "../assets/images/maldives.jpg",
  price: 150999,
  duration: "6 Days / 5 Nights",
  hotel: {
    name: "Overwater Villa Resort Maldives",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/maldives_2.jpg",
    desc: "Exclusive overwater villas with private infinity pools, crystal-clear lagoon views, and world-class spa experiences."
  },
  pickup: "Malé International Airport",
  inclusions: ["Return Flight Tickets", "Speedboat Transfers", "Breakfast & Dinner", "Overwater Villa Stay", "Snorkeling & Dolphin Cruise"],
  itinerary: [
    { day: "Day 1", title: "Arrival in Maldives", desc: "Arrival at Malé Airport. Speedboat transfer to luxury resort. Welcome drink and leisure time." },
    { day: "Day 2", title: "Island Leisure", desc: "Relax on white sand beaches. Enjoy spa therapy and sunset views." },
    { day: "Day 3", title: "Water Adventures", desc: "Snorkeling, kayaking, and coral reef exploration. Dolphin watching cruise." },
    { day: "Day 4", title: "Luxury Experience", desc: "Private candlelight dinner on the beach. Resort activities." },
    { day: "Day 5", title: "Free Day", desc: "Leisure day or optional scuba diving and jet ski activities." },
    { day: "Day 6", title: "Departure", desc: "Transfer to airport with unforgettable island memories." }
  ]
},

{
  id: 17,
  name: "Japan Cherry Blossom Experience",
  location: "Japan",
  image: "../assets/images/japan.jpg",
  price: 190999,
  duration: "7 Days / 6 Nights",
  hotel: {
    name: "Tokyo & Kyoto Premium Hotel",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/japan_2.jpg",
    desc: "Modern hotels in Tokyo and Kyoto offering city skyline views and traditional Japanese hospitality."
  },
  pickup: "Narita International Airport",
  inclusions: ["Return Flight Tickets", "Bullet Train Tickets", "Breakfast", "Mount Fuji Tour", "Kyoto Temple Tour", "Cherry Blossom Viewing"],
  itinerary: [
    { day: "Day 1", title: "Arrival in Tokyo", desc: "Pickup from airport. Evening city exploration and Shibuya Crossing." },
    { day: "Day 2", title: "Tokyo City Tour", desc: "Visit Asakusa Temple, Tokyo Tower, and Akihabara." },
    { day: "Day 3", title: "Mount Fuji Excursion", desc: "Day trip to Mount Fuji and Lake Ashi. Hakone Ropeway." },
    { day: "Day 4", title: "Tokyo to Kyoto", desc: "Bullet train to Kyoto. Evening at Gion district." },
    { day: "Day 5", title: "Kyoto Heritage Tour", desc: "Visit Kinkaku-ji, Fushimi Inari Shrine, and Arashiyama Bamboo Grove." },
    { day: "Day 6", title: "Osaka Day Trip", desc: "Explore Osaka Castle, Dotonbori street, and street food tour." },
    { day: "Day 7", title: "Departure", desc: "Transfer to airport with cultural memories of Japan." }
  ]
},

{
  id: 18,
  name: "Greece Island Romance",
  location: "Greece",
  image: "../assets/images/greece.jpg",
  price: 155999,
  duration: "6 Days / 5 Nights",
  hotel: {
    name: "Santorini Cliffside Resort",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/greece_2.jpg",
    desc: "Whitewashed luxury resort with caldera views, infinity pools, and romantic sunsets."
  },
  pickup: "Athens International Airport",
  inclusions: ["Return Flight Tickets", "Island Ferry Transfers", "Breakfast", "Santorini Island Tour", "Sunset Cruise", "Athens City Tour"],
  itinerary: [
    { day: "Day 1", title: "Arrival in Athens", desc: "Arrival and overnight stay in Athens." },
    { day: "Day 2", title: "Athens to Santorini", desc: "Ferry to Santorini. Evening sunset at Oia village." },
    { day: "Day 3", title: "Santorini Exploration", desc: "Visit Red Beach, Perissa Beach, and local wineries." },
    { day: "Day 4", title: "Island Cruise", desc: "Volcanic island cruise and hot springs swim." },
    { day: "Day 5", title: "Athens City Tour", desc: "Return to Athens. Visit Acropolis and Plaka district." },
    { day: "Day 6", title: "Departure", desc: "Transfer to airport with romantic island memories." }
  ]
},

{
  id: 19,
  name: "Turkey Cappadocia & Istanbul Wonders",
  location: "Turkey",
  image: "../assets/images/turkey.jpg",
  price: 125999,
  duration: "7 Days / 6 Nights",
  hotel: {
    name: "Cappadocia Cave Hotel & Istanbul Luxury Stay",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/turkey_2.jpg",
    desc: "Unique cave hotels in Cappadocia and premium city hotels in Istanbul."
  },
  pickup: "Istanbul Airport",
  inclusions: ["Return Flight Tickets", "Domestic Flights", "Breakfast", "Hot Air Balloon Ride", "Bosporus Cruise", "Historic City Tours"],
  itinerary: [
    { day: "Day 1", title: "Arrival in Istanbul", desc: "City orientation and Bosporus evening cruise." },
    { day: "Day 2", title: "Historic Istanbul", desc: "Visit Blue Mosque, Hagia Sophia, and Grand Bazaar." },
    { day: "Day 3", title: "Fly to Cappadocia", desc: "Explore fairy chimneys and underground cities." },
    { day: "Day 4", title: "Hot Air Balloon Ride", desc: "Sunrise balloon ride over Cappadocia valleys." },
    { day: "Day 5", title: "Cultural Exploration", desc: "Pottery workshops and local village tour." },
    { day: "Day 6", title: "Return to Istanbul", desc: "Shopping and leisure time." },
    { day: "Day 7", title: "Departure", desc: "Transfer to airport with Turkish delights memories." }
  ]
},

{
  id: 20,
  name: "Egypt Ancient Civilization Tour",
  location: "Egypt",
  image: "../assets/images/egypt.jpg",
  price: 145999,
  duration: "7 Days / 6 Nights",
  hotel: {
    name: "Cairo Pyramid View Hotel & Nile Cruise",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/egypt_2.jpg",
    desc: "Luxury hotel overlooking pyramids and premium Nile river cruise experience."
  },
  pickup: "Cairo International Airport",
  inclusions: ["Return Flight Tickets", "Nile Cruise", "Breakfast & Dinner", "Pyramids Tour", "Luxor & Aswan", "Egyptian Guide"],
  itinerary: [
    { day: "Day 1", title: "Arrival in Cairo", desc: "Evening Nile dinner cruise." },
    { day: "Day 2", title: "Pyramids of Giza", desc: "Visit Pyramids, Sphinx, and Egyptian Museum." },
    { day: "Day 3", title: "Fly to Luxor", desc: "Temple of Karnak and Luxor Temple visit." },
    { day: "Day 4", title: "Valley of the Kings", desc: "Explore ancient tombs and royal burial sites." },
    { day: "Day 5", title: "Nile Cruise", desc: "Sail towards Aswan with onboard entertainment." },
    { day: "Day 6", title: "Aswan Exploration", desc: "Visit Abu Simbel temples." },
    { day: "Day 7", title: "Departure", desc: "Return to Cairo and departure." }
  ]
},

{
  id: 21,
  name: "Australia City & Reef Adventure",
  location: "Australia",
  image: "../assets/images/australia.jpg",
  price: 210999,
  duration: "8 Days / 7 Nights",
  hotel: {
    name: "Sydney Harbour Hotel & Gold Coast Resort",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/australia_2.jpg",
    desc: "Premium hotels in Sydney and beachfront resort in Gold Coast."
  },
  pickup: "Sydney International Airport",
  inclusions: ["Return Flight Tickets", "Domestic Flights", "Breakfast", "Great Barrier Reef Tour", "Sydney Opera House", "Theme Park Passes"],
  itinerary: [
    { day: "Day 1", title: "Arrival in Sydney", desc: "Harbour cruise and city orientation." },
    { day: "Day 2", title: "Sydney City Tour", desc: "Opera House, Bondi Beach, and Harbour Bridge." },
    { day: "Day 3", title: "Blue Mountains", desc: "Scenic mountains and wildlife parks." },
    { day: "Day 4", title: "Fly to Cairns", desc: "Leisure evening near reef coast." },
    { day: "Day 5", title: "Great Barrier Reef", desc: "Snorkeling and reef cruise." },
    { day: "Day 6", title: "Gold Coast Transfer", desc: "Beach leisure and nightlife." },
    { day: "Day 7", title: "Theme Parks", desc: "Movie World or Sea World adventure." },
    { day: "Day 8", title: "Departure", desc: "Return flight with Australian highlights." }
  ]
},

{
  id: 22,
  name: "New York City Ultimate Experience",
  location: "New York, USA",
  image: "../assets/images/new_york.jpg",
  price: 200999,
  duration: "6 Days / 5 Nights",
  hotel: {
    name: "Times Square Luxury Hotel",
    rating: "⭐⭐⭐⭐⭐",
    image: "../assets/images/newyork_2.jpg",
    desc: "Luxury hotel in Times Square with skyline views and premium amenities."
  },
  pickup: "John F. Kennedy International Airport",
  inclusions: ["Return Flight Tickets", "Airport Transfers", "Breakfast", "Statue of Liberty Tour", "Broadway Show", "City Sightseeing Pass"],
  itinerary: [
    { day: "Day 1", title: "Arrival in NYC", desc: "Times Square night tour and city lights." },
    { day: "Day 2", title: "Iconic NYC", desc: "Statue of Liberty, Ellis Island, and Wall Street." },
    { day: "Day 3", title: "City Highlights", desc: "Central Park, Empire State Building, and Fifth Avenue." },
    { day: "Day 4", title: "Brooklyn & Culture", desc: "Brooklyn Bridge walk and museums." },
    { day: "Day 5", title: "Shopping & Broadway", desc: "Outlet shopping and Broadway musical show." },
    { day: "Day 6", title: "Departure", desc: "Transfer to airport with NYC memories." }
  ]
}

];

// --- GLOBAL VARIABLES ---
let currentPackage = null;
let currentPrice = 0;
let personCount = 1;

// --- 2. RENDER PACKAGES ---
const container = document.getElementById("packages-container");

packages.forEach(pkg => {
  const cardHTML = `
    <div class="col-md-6 col-lg-4 col-xl-3">
      <div class="package-card h-100 d-flex flex-column">
        <img src="${pkg.image}" class="card-img-top" alt="${pkg.name}">
        <div class="card-body d-flex flex-column flex-grow-1">
          <h5 class="package-title">${pkg.name}</h5>
          <p class="text-muted small mb-2"><i class="bi bi-geo-alt-fill"></i> ${pkg.location}</p>
          <div class="mt-auto">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="badge bg-light text-dark border">${pkg.duration}</span>
              <span class="package-price-tag">₹${pkg.price.toLocaleString("en-IN")}</span>
            </div>
            <button class="btn-view-details" onclick="openModal(${pkg.id})">View Details</button>
          </div>
        </div>
      </div>
    </div>
  `;
  container.innerHTML += cardHTML;
});

// --- 3. MODAL LOGIC ---

function openModal(id) {
  const pkg = packages.find(p => p.id === id);
  if (!pkg) return;

  // Set current package for booking
  currentPackage = pkg;

  // Basic Info
  document.getElementById("modalTitle").innerText = pkg.name;
  document.getElementById("modalDuration").innerText = pkg.duration;
  document.getElementById("modalPickup").innerText = pkg.pickup;

  // Hotel Info
  document.getElementById("modalHotelName").innerText = pkg.hotel.name;
  document.getElementById("modalHotelRating").innerText = pkg.hotel.rating;
  document.getElementById("modalHotelDesc").innerText = pkg.hotel.desc;
  document.getElementById("modalHotelImg").src = pkg.hotel.image;

  // Inclusions
  const incList = document.getElementById("modalInclusions");
  incList.innerHTML = "";
  pkg.inclusions.forEach(item => {
    incList.innerHTML += `<li class="mb-1"><i class="bi bi-check-circle-fill text-success me-2"></i>${item}</li>`;
  });

  // Detailed Itinerary
  const itinBox = document.getElementById("modalItinerary");
  itinBox.innerHTML = "";
  pkg.itinerary.forEach(step => {
    itinBox.innerHTML += `
      <div class="timeline-item">
        <div class="timeline-day">${step.day}</div>
        <div class="timeline-title">${step.title}</div>
        <div class="timeline-desc">${step.desc}</div>
      </div>`;
  });

  // Pricing Reset
  currentPrice = pkg.price;
  personCount = 1;
  updatePriceDisplay();
  
  // Show Modal
  const modal = new bootstrap.Modal(document.getElementById('packageModal'));
  modal.show();
}

// --- 5. PRICE CALCULATOR ---
function changeCount(change) {
  if (personCount + change >= 1) {
    personCount += change;
    updatePriceDisplay();
  }
}

function updatePriceDisplay() {
  document.getElementById("personCount").value = personCount;
  const total = currentPrice * personCount;
  document.getElementById("totalPrice").innerText = total.toLocaleString("en-IN");
}

// --- 6. REDIRECT TO BOOKING PAGE ---
function goToBooking() {
  if (!currentPackage || !currentPackage.id) {
    alert("Please select a package first.");
    return;
  }

  // Redirect with package ID
  window.location.href = `BookPackage.html?id=${currentPackage.id}`;
}

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (id) {
  openModal(Number(id));
}
