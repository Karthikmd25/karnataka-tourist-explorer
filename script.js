const content = document.getElementById("content");
let currentDistrict = "";

// District Details Object with region, climate, and famousFor information
const districtDetails = {
  // North Karnataka
  "Ballari": {
    region: "North",
    climate: "hot",
    famousFor: "Hampi ruins, historical monuments, mining"
  },
  "Bidar": {
    region: "North",
    climate: "moderate",
    famousFor: "Medieval fort, Bahmani Tombs, heritage structures"
  },
  "Kalaburagi": {
    region: "North",
    climate: "hot",
    famousFor: "Ancient fort, spiritual destinations, Dargah"
  },
  "Koppal": {
    region: "North",
    climate: "hot",
    famousFor: "Hampi, Tungabhadra River, archaeological sites"
  },
  "Raichur": {
    region: "North",
    climate: "hot",
    famousFor: "Fort, temples, historical significance"
  },
  "Vijayanagara": {
    region: "North",
    climate: "hot",
    famousFor: "Hampi World Heritage Site, historical ruins"
  },
  "Yadgir": {
    region: "North",
    climate: "hot",
    famousFor: "Forts, temples, medieval architecture"
  },

  // South Karnataka
  "Chamarajanagar": {
    region: "South",
    climate: "moderate",
    famousFor: "Bandipur National Park, wildlife, hill temples"
  },
  "Chikkamagaluru": {
    region: "South",
    climate: "cool",
    famousFor: "Coffee plantations, hill stations, trekking"
  },
  "Dakshina Kannada": {
    region: "South",
    climate: "coastal",
    famousFor: "Beaches, coconut farms, coastal beauty"
  },
  "Hassan": {
    region: "South",
    climate: "moderate",
    famousFor: "Belur and Halebidu temples, religious tourism"
  },
  "Kodagu": {
    region: "South",
    climate: "cool",
    famousFor: "Coorg coffee, misty hills, adventure tourism"
  },
  "Mandya": {
    region: "South",
    climate: "moderate",
    famousFor: "Srirangapatna Fort, historical sites"
  },
  "Mysuru": {
    region: "South",
    climate: "moderate",
    famousFor: "Mysore Palace, royal heritage, cultural hub"
  },
  "Shivamogga": {
    region: "South",
    climate: "moderate",
    famousFor: "Jog Falls, waterfalls, wildlife"
  },
  "Udupi": {
    region: "South",
    climate: "coastal",
    famousFor: "Beaches, temples, coastal cuisine"
  },

  // East Karnataka
  "Bengaluru Rural": {
    region: "East",
    climate: "moderate",
    famousFor: "Hill stations, agriculture, weekend getaways"
  },
  "Bengaluru Urban": {
    region: "East",
    climate: "moderate",
    famousFor: "IT hub, palaces, parks, urban tourism"
  },
  "Chikkaballapur": {
    region: "East",
    climate: "moderate",
    famousFor: "Stone quarries, temples, adventure sports"
  },
  "Chitradurga": {
    region: "East",
    climate: "hot",
    famousFor: "Chitradurga Fort, historical monuments"
  },
  "Davangere": {
    region: "East",
    climate: "hot",
    famousFor: "Silk, agriculture, industrial city"
  },
  "Kolar": {
    region: "East",
    climate: "moderate",
    famousFor: "Gold mines, temples, historical significance"
  },
  "Ramanagara": {
    region: "East",
    climate: "moderate",
    famousFor: "Rock formations, silk industry, film location"
  },
  "Tumakuru": {
    region: "East",
    climate: "hot",
    famousFor: "Fort, temples, agricultural region"
  },

  // West Karnataka
  "Bagalkot": {
    region: "West",
    climate: "hot",
    famousFor: "Badami Caves, Aihole, Pattadakal temples"
  },
  "Belagavi": {
    region: "West",
    climate: "moderate",
    famousFor: "Fort, historical city, border region"
  },
  "Dharwad": {
    region: "West",
    climate: "moderate",
    famousFor: "Cultural city, industrial hub, education center"
  },
  "Gadag": {
    region: "West",
    climate: "hot",
    famousFor: "Ancient temples, historical monuments"
  },
  "Haveri": {
    region: "West",
    climate: "hot",
    famousFor: "Bird sanctuary, temples, agricultural region"
  },
  "Uttara Kannada": {
    region: "West",
    climate: "coastal",
    famousFor: "Jog Falls, Gokarna, coastal tourism"
  },
  "Vijayapura": {
    region: "West",
    climate: "hot",
    famousFor: "Gol Gumbaz, Ibrahim Rauza, Mughal architecture"
  }
};

// Scroll to top function
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show Home Page
function showHome() {
  content.innerHTML = `
    <div class="home-page">
      <!-- Introduction Section -->
      <div class="intro-section">
        <h1>Welcome to Karnataka Tourism Explorer</h1>
        <div class="intro-content">
          <h2>Discover Karnataka: One State, Many Worlds</h2>
          <p><strong>Karnataka</strong> is a vibrant southwestern Indian state, formerly known as Mysore. The state's tourism motto perfectly captures its essence: <strong>"One State, Many Worlds."</strong> As India's sixth-largest state, Karnataka boasts incredible geographic and cultural diversity.</p>
          
          <div class="geography-grid">
            <div class="geography-card">
              <span class="geo-icon">🏖️</span>
              <h3>Karavali (Coastal) </h3>
              <p>Beautiful coastline with pristine beaches and spiritual destinations</p>
            </div>
            <div class="geography-card">
              <span class="geo-icon">⛰️</span>
              <h3>Malenadu (Western Ghats)</h3>
              <p>Lush hill stations and misty mountains with rich biodiversity</p>
            </div>
            <div class="geography-card">
              <span class="geo-icon">🌾</span>
              <h3>Bayaluseeme (Plateau)</h3>
              <p>Vast plains of the Deccan Plateau with historical monuments</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Features Grid -->
      <div class="features-section">
        <h2>Explore Karnataka's Treasures</h2>
        <div class="features-grid">
          <!-- Heritage & History -->
          <div class="feature-card">
            <span class="card-icon">🏛️</span>
            <h3>Heritage & History</h3>
            <p>Karnataka is home to magnificent palaces, ancient temples, and historical sites. From the iconic Vidhana Soudha in Bengaluru to the temples of Hampi, explore centuries of rich heritage and architectural marvels that tell stories of dynasties and civilizations.</p>
          </div>

          <!-- Hill Stations & Nature -->
          <div class="feature-card">
            <span class="card-icon">🏔️</span>
            <h3>Hill Stations & Nature</h3>
            <p>Escape to serene hill stations like Coorg and Chikmagalur nestled in the Western Ghats. Experience misty mornings, lush coffee plantations, and pristine natural beauty. Perfect for trekking, camping, and reconnecting with nature.</p>
          </div>

          <!-- Wildlife Sanctuaries -->
          <div class="feature-card">
            <span class="card-icon">🐯</span>
            <h3>Wildlife Sanctuaries</h3>
            <p>Karnataka's wildlife sanctuaries are home to tigers, elephants, leopards, and diverse bird species. Bannerghatta National Park and Nagarhole offer thrilling safari experiences and opportunities to witness India's magnificent fauna in their natural habitat.</p>
          </div>

          <!-- Coastal & Spiritual -->
          <div class="feature-card">
            <span class="card-icon">🙏</span>
            <h3>Coastal & Spiritual Destinations</h3>
            <p>Visit sacred temples and serene beaches along the Karavali coast. From the spiritual island of St. Mary's Island to the pilgrimage sites of Udupi and Gokarna, experience the perfect blend of devotion and natural beauty.</p>
          </div>

          <!-- Travel Information -->
          <div class="feature-card">
            <span class="card-icon">✈️</span>
            <h3>Travel Information</h3>
            <p>Karnataka is well-connected by air, rail, and road. Best time to visit is October to February. The state offers diverse accommodations from luxury hotels to heritage stays. Local cuisines feature aromatic rice, coconut gravies, and authentic South Indian flavors.</p>
          </div>

          <!-- Explore More -->
          <div class="feature-card action-card">
            <span class="card-icon">🗺️</span>
            <h3>Start Exploring</h3>
            <p>Use the "Directions" tab to explore all regions, districts, and tourist places across Karnataka. Discover hidden gems, plan your itinerary, and create unforgettable memories in this incredible state.</p>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="cta-section">
        <h2>Ready to Explore?</h2>
        <button onclick="showDirections()" class="cta-btn">Browse by Region</button>
      </div>
    </div>
  `;
  scrollToTop();
}

// Step 1: Show Directions (Regions)
function showDirections() {
  content.innerHTML = `
    <div class="direction-page">
      <h2>Select Region</h2>

      <div class="search-section">
        <div class="search-container">
          <input type="text" id="direction-search" placeholder="Search districts, regions, climate, or attractions..." class="search-input">
          <button onclick="searchDirections()" class="search-btn">🔍 Search</button>
          <button onclick="clearDirectionSearch()" class="clear-btn">Clear</button>
        </div>
        <p class="search-hint">Type a district name, region, climate, or famous attraction to find places quickly.</p>
      </div>

      <div id="directions-grid" class="direction-grid">
        <button onclick="showDistricts('north')">North Karnataka</button>
        <button onclick="showDistricts('south')">South Karnataka</button>
        <button onclick="showDistricts('east')">East Karnataka</button>
        <button onclick="showDistricts('west')">West Karnataka</button>
      </div>

      <div id="direction-search-results" class="districts-grid"></div>
    </div>
  `;

  scrollToTop();
  addDirectionSearchListeners();
}

/**
 * Search the directions page for districts and show matching cards
 */
function searchDirections() {
  const searchTerm = document.getElementById('direction-search').value.toLowerCase().trim();
  const resultsContainer = document.getElementById('direction-search-results');
  const directionsGrid = document.getElementById('directions-grid');

  if (!resultsContainer || !directionsGrid) return;

  if (!searchTerm) {
    resultsContainer.innerHTML = '';
    return;
  }

  const filteredDistricts = Object.keys(districtDetails).filter(district => {
    const details = districtDetails[district];
    return (
      district.toLowerCase().includes(searchTerm) ||
      details.region.toLowerCase().includes(searchTerm) ||
      details.climate.toLowerCase().includes(searchTerm) ||
      details.famousFor.toLowerCase().includes(searchTerm)
    );
  });

  if (filteredDistricts.length === 0) {
    resultsContainer.innerHTML = `
      <div class="no-results">
        <h3>No districts found</h3>
        <p>Try using keywords like North, South, East, West, coastal, temples, beaches, forts, or famous district names.</p>
      </div>
    `;
  } else {
    resultsContainer.innerHTML = renderDistrictCards(filteredDistricts);
  }
}

/**
 * Clear the search bar and results on the directions page
 */
function clearDirectionSearch() {
  const searchInput = document.getElementById('direction-search');
  const resultsContainer = document.getElementById('direction-search-results');

  if (searchInput) {
    searchInput.value = '';
  }

  if (resultsContainer) {
    resultsContainer.innerHTML = '';
  }
}

/**
 * Add enter-key listener for the search input on directions page
 */
function addDirectionSearchListeners() {
  const searchInput = document.getElementById('direction-search');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(event) {
      if (event.key === 'Enter') {
        searchDirections();
      }
    });
  }
}


function showAllDistricts() {
  const allDistricts = Object.keys(districtDetails);
  
  let html = `
    <div class="districts-detailed-page">
      <h2>All Karnataka Districts</h2>
      <p class="page-description">Explore all 31 districts of Karnataka with their climate, region, and famous attractions</p>
      
      <!-- Search Section -->
      <div class="search-section">
        <div class="search-container">
          <input type="text" id="district-search" placeholder="Search districts by name, region, climate, or attractions..." class="search-input">
          <button onclick="searchDistricts()" class="search-btn">🔍 Search</button>
          <button onclick="clearSearch()" class="clear-btn">Clear</button>
        </div>
       
      </div>
      
      <button class="back-btn" onclick="showHome()">Back to Home</button>
      <div id="districts-container" class="districts-grid">
  `;

  // Render all districts initially
  html += renderDistrictCards(allDistricts);

  html += `
      </div>
    </div>
  `;

  content.innerHTML = html;
  scrollToTop();
  
  // Add search event listeners after DOM update
  setTimeout(addSearchListeners, 100);
}

// Function to render district cards
function renderDistrictCards(districts) {
  let html = '';
  
  districts.forEach(district => {
    const details = districtDetails[district];
    const climateIcon = details.climate === 'hot' ? '🌡️' : 
                       details.climate === 'cool' ? '❄️' : 
                       details.climate === 'coastal' ? '🌊' : '🌤️';
    
    html += `
      <div class="district-detail-card">
        <div class="district-header">
          <h3>${district}</h3>
          <span class="region-badge">${details.region} Karnataka</span>
        </div>
        <div class="district-info">
          <div class="climate-info">
            <span class="climate-icon">${climateIcon}</span>
            <span class="climate-text">${details.climate.charAt(0).toUpperCase() + details.climate.slice(1)} Climate</span>
          </div>
          <div class="famous-info">
            <h4>🏛️ Famous For:</h4>
            <p>${details.famousFor}</p>
          </div>
        </div>
        <button class="explore-btn" onclick="showPlaces('${district}')">Explore Places</button>
      </div>
    `;
  });
  
  return html;
}

// Function to search districts
function searchDistricts() {
  const searchTerm = document.getElementById('district-search').value.toLowerCase().trim();
  const container = document.getElementById('districts-container');
  
  if (!searchTerm) {
    // If no search term, show all districts
    container.innerHTML = renderDistrictCards(Object.keys(districtDetails));
    return;
  }
  
  // Filter districts based on search term
  const filteredDistricts = Object.keys(districtDetails).filter(district => {
    const details = districtDetails[district];
    return (
      district.toLowerCase().includes(searchTerm) ||
      details.region.toLowerCase().includes(searchTerm) ||
      details.climate.toLowerCase().includes(searchTerm) ||
      details.famousFor.toLowerCase().includes(searchTerm)
    );
  });
  
  if (filteredDistricts.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <h3>No districts found</h3>
        <p>Try searching for different keywords like district names, regions (North, South, East, West), climate types (hot, cool, coastal, moderate), or attractions (temples, beaches, forts, etc.)</p>
        <button onclick="clearSearch()" class="retry-btn">Show All Districts</button>
      </div>
    `;
  } else {
    container.innerHTML = renderDistrictCards(filteredDistricts);
  }
}

// Function to clear search
function clearSearch() {
  document.getElementById('district-search').value = '';
  const container = document.getElementById('districts-container');
  container.innerHTML = renderDistrictCards(Object.keys(districtDetails));
}

// Render the homepage as soon as the page loads — without this, #content
// stays empty until the user manually clicks a nav link.
document.addEventListener('DOMContentLoaded', function() {
  showHome();
});

// Function to add search event listeners (called after DOM update)
function addSearchListeners() {
  const searchInput = document.getElementById('district-search');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchDistricts();
      }
    });
  }
}

// Step 2: Show Districts for selected region
function showDistricts(region) {
  let districts = {
    north: ["Ballari", "Bidar", "Kalaburagi", "Koppal", "Raichur", "Vijayanagara", "Yadgir"],
    south: ["Chamarajanagar", "Chikkamagaluru", "Dakshina Kannada", "Hassan", "Kodagu", "Mandya", "Mysuru", "Shivamogga", "Udupi"],
    east: ["Bengaluru Rural", "Bengaluru Urban", "Chikkaballapur", "Chitradurga", "Davangere", "Kolar", "Ramanagara", "Tumakuru"],
    west: ["Bagalkot", "Belagavi", "Gadag", "Haveri", "Dharwad", "Uttara Kannada", "Vijayapura"]
  };

  let regionNames = {
    north: "North Karnataka",
    south: "South Karnataka",
    east: "East Karnataka",
    west: "West Karnataka"
  };

  let html = `
    <div class="districts-page">
      <h2>${regionNames[region]}</h2>
      <button class="back-btn" onclick="showDirections()">Back to Regions</button>
      <div class="district-list">
  `;

  districts[region].forEach(d => {
    html += `<button class="district-btn" onclick="showPlaces('${d}')">${d}</button>`;
  });

  html += `
      </div>
    </div>
  `;

  content.innerHTML = html;
}

// Step 3: Show Tourist Places for selected district
function showPlaces(district) {
  currentDistrict = district;
  let places = {
    "Bengaluru Urban": [
      "Lalbagh Botanical Garden",
      "Cubbon Park",
      "Bangalore Palace",
      "Vidhana Soudha",
      "UB City"
    ],
    "Bengaluru Rural": [
      "Nandi Hills",
      "Savandurga",
      "Mekedatu",
      "Channarayapatna",
      "Ramanagara"
    ],
    "Mysuru": [
      "Mysore Palace",
      "Chamundi Hills",
      "Brindavan Gardens",
      "Somnathpur Temple",
      "Ranganathittu Bird Sanctuary"
    ],
    "Mandya": [
      "Srirangapatna Fort",
      "Ranganathittu Bird Sanctuary",
      "Melukote",
      "Pandavapura",
      "Maddur"
    ],
    "Hassan": [
      "Shravanabelagola",
      "Belur",
      "Halebidu",
      "Bisle Ghat",
      "Sakleshpur"
    ],
    "Chamarajanagar": [
      "Bandipur National Park",
      "Biligiriranga Hills",
      "Male Mahadeshwara Hills",
      "Gopalaswamy Hills",
      "Himavad Gopalaswamy Temple"
    ],
    "Ramanagara": [
      "Ramanagara Fort",
      "Channapatna",
      "Kanakapura",
      "Ramanagara Wildlife Sanctuary",
      "Tavarekere"
    ],
    "Tumakuru": [
      "Tumakuru Fort",
      "Pavagada Fort",
      "Devarayanadurga",
      "Siddaganga Mutt",
      "Madhugiri"
    ],
    "Kolar": [
      "Kolar Gold Fields",
      "Someshwara Temple",
      "Anthargange",
      "Avani",
      "Bangarpet"
    ],
    "Belagavi": [
      "Gokak Falls",
      "Kittur Fort",
      "Belgaum Fort",
      "Jamboti",
      "Godachinamalaki Falls"
    ],
    "Bagalkot": [
      "Badami Caves",
      "Aihole",
      "Pattadakal",
      "Mahakuta Temple",
      "Kudalasangama"
    ],
    "Vijayapura": [
      "Gol Gumbaz",
      "Ibrahim Rauza",
      "Vijayapura Fort",
      "Almatti Dam",
      "Jaladurga Fort"
    ],
    "Dharwad": [
      "Anjaneya Temple",
      "Someshwara Temple",
      "Unkal Lake",
      "Siddharoodha Math",
      "Dharwad Fort"
    ],
    "Gadag": [
      "Trikuteshwara Temple",
      "Gadag Fort",
      "Veerabhadra Temple",
      "Lakkundi",
      "Dambal"
    ],
    "Haveri": [
      "Bankapura Peacock Sanctuary",
      "Haveri Fort",
      "Hangal Fort",
      "Ranebennur Blackbuck Sanctuary",
      "Galaganath"
    ],
    "Uttara Kannada": [
      "Gokarna",
  "Murudeshwar",
  "Karwar Beach",
  "Apsarakonda Beach & Falls",
  "Basavaraj Durga",
  "Satoddi Falls",
  "Magod Falls",
  "Benne Hole Falls",
  "Jenu Kallu Gudda",
  "Dandeli Wildlife Sanctuary",
    ],
    "Bidar": [
      "Bidar Fort",
      "Bahmani Tombs",
      "Guru Nanak Jhira",
      "Narasimha Jhira",
      "Chandpur Fort"
    ],
    "Kalaburagi": [
      "Gulbarga Fort",
      "Sharana Basaveshwara Temple",
      "Jama Masjid",
      "Dargah Hazrat Khwaja Bande Nawaz",
      "Sannati"
    ],
    "Yadgir": [
      "Yadgir Fort",
      "Shorapur Fort",
      "Maski",
      "Kanaganahalli",
    ],
    "Koppal": [
  "Pampa Sarovar",
  "Koppal Fort",
  "Anegundi Village",
  "Tungabhadra Dam",
  "Mahadeva Temple (Itagi)",
  "Anjanadri Hill",
  "Palkigundu",
  "Gavimatha",
  "Navabrindavana",
  "Sanapur Lake",
  "Hulikere Lake",
  "Naradagadde Bird Sanctuary"
],
    "Raichur": [
      "Raichur Fort",
      "Amaravati Temple",
      "Maski",
      "Gadwal Fort",
      "Manvi"
    ],
    "Ballari": [
      "Ballari Fort",
      "Daroji Sloth Bear Sanctuary",
      "Kudatini"
    ],
    "Vijayanagara": [
      "Hampi",
      "Tungabhadra Dam",
      "Pampa Sarovar",
      "Vijayanagara Fort"
    ],
    "Dakshina Kannada": [
      "Panambur Beach",
      "St. Aloysius Chapel",
      "Kudroli Temple",
      "Sultan Battery",
      "Mangalore Port"
    ],
    "Udupi": [
      "Krishna Temple",
      "Malpe Beach",
      "Kapu",
      "Maravanthe Beach"
    ],
    "Shivamogga": [
      "Jog Falls",
      "Shivamogga Fort",
      "Agumbe",
      "Tyavarekoppa Lion Safari",
      "Sakrebyle Elephant Camp"
    ],
    "Chikkamagaluru": [
      "Mullayanagiri",
      "Baba Budan Giri",
      "Kemmannugundi",
      "Horanadu",
      "Kalhatti Falls"
    ],
    "Chikkaballapur": [
  "Nandi Hills",
  "Adiyogi Shiva Statue (Chikkaballapur)",
  "Skandagiri (Kalavara Durga)",
  "Bhoga Nandishwara Temple",
  "Avalabetta Top View",
  ],
    "Chitradurga": [
      "Chitradurga Fort",
      "Chandravalli Caves",
      "Ekanatheshwari Temple",
      "Vani Vilas Sagara",
      "Jogi Mutt"
    ],
    "Davangere": [
      "Davangere Fort",
      "Kunduvada Lake",
      "Siri Fort",
      "Harihareshwara Temple",
      "Shanti Sagara",
      "Kunduvada Lake",
      "Bathi Gudda",
      "Glass House Garden",
      "Uchangidurga Fort"
    ],
    "Kodagu": [
      "Abbey Falls",
      "Raja's Seat",
      "Nisargadhama",
      "Talakaveri",
      "Dubare Elephant Camp"

    ],
     "Koppal": [
    "Pampa Sarovar",
    "Koppal Fort",
    "Anegundi Village",
    "Tungabhadra Dam",
    "Mahadeva Temple (Itagi)",
    "Anjanadri Hill",
    "Palkigundu",
    "Gavimatha",
    "Navabrindavana",
    "Sanapur Lake",
    "Hulikere Lake",
    "Naradagadde Bird Sanctuary"
  ],
  "Mysuru": [
  "Mysore Palace (Amba Vilas)",
  "Chamundi Hills & Temple",
  "Mysore Zoo (Sri Chamarajendra Zoological Gardens)",
  "Jaganmohan Palace Art Gallery",
  "Brindavan Gardens",
  "St. Philomena’s Church",
  "Karanji Lake & Nature Park",
  "Lalitha Mahal Palace",
  "Railway Museum Mysore",
  "Payana Car Museum"
],
"Chikkaballapur": [
  "Nandi Hills",
  "Adiyogi Shiva Statue (Chikkaballapur)",
  "Skandagiri (Kalavara Durga)",
  "Bhoga Nandishwara Temple",
  "Avalabetta Top View",
  "Muddenahalli",
  "Makalidurga",
  "Kaivara",
  "Rangasthala",
  "Gudibande Fort"
], 
"Ballari": [
  "Bellary Fort (Ballari Gudda)",
  "Daroji Sloth Bear Sanctuary",
  "Sandur Hills & Temple",
  "Kuntegadda Park",
  "Gudekote Sloth Bear Sanctuary",
  "Kaladham (Vidyanagar)",
  "Ankasamudra Bird Sanctuary"
],
"Yadgir": [
  "Bonal Bird Sanctuary",
  "Sleeping Buddha Hill",
  "Yadgir Fort",
  "Shorapur Fort",
  "Dhaba Dhabi Waterfalls",
  "Narayanpur Dam",
  "Malikarjun Temple",
  "Vibuthihalli Megalithic Site"
],
"Raichur": [
  "Raichur Fort",
  "Ek Minar ki Masjid",
  "Maski",
  "Maliyabad Stone Elephant",
  "Mudagal Fort",
  "Shri Kshetra Kuruvapur",
  "Naradagadde Temple",
  "Markandeshwara Temple",
  "Tungabhadra Riverfront",
  "Gundlabanda Waterfalls"
],
"Kalaburagi": [
  "Gulbarga Fort",
  "Khwaja Bande Nawaz Dargah",
  "Haft Gumbaz",
  "Buddha Vihar",
  "Sharana Basaveshwara Temple",
  "Chandrampalli Dam",
  "Jama Masjid Gulbarga"
],
"Bidar": [
  "Bidar Fort",
  "Gurudwara Nanak Jhira Sahib",
  "Narasimha Jharna Cave Temple",
  "Bahmani Tombs",
  "Mahmud Gawan Madarsa",
  "Papnash Shiva Temple",
  "Chaubara"
],
"Vijayanagara": [
  "Virupaksha Temple (Hampi)",
  "Vijaya Vittala Temple (Hampi)",
  "Lotus Mahal & Elephant Stable (Hampi)",
  "Mahanavami Dibba (Hampi)",
  "Matanga Parvata (Hampi)",
  "Ugra Narasimha Temple (Hampi)",
  "Tungabhadra Dam (Hosapete)",
  "Ankasamudra Bird Sanctuary",
  "Mylaralingeshwara Temple (Mylara)",
  "Mallikarjuna Temple (Kuruvatti)",
  "Kotturu Basaveshwara Temple"
],
"Vijayapura": [
  "Gol Gumbaz",
  "Ibrahim Roza",
  "Bara Kaman",
  "Gagan Mahal",
  "Jami Masjid",
  "Upli Buruz",
  "Asar Mahal",
  "Shivagiri Shiva Statue",
  "Archaeological Museum Vijayapura",
  "Almatti Dam",
  "Sangeet Mahal"
],
"Bagalkot": [
  "Badami Cave Temples",
  "Pattadakal",
  "Aihole",
  "Kudalasangama",
  "Revalphadi Cave",
  "Almatti Dam & Reservoir",
  "Guledagudda"
],
"Belagavi": [
  "Belagavi Fort",
  "Yellur Fort",
  "Kamal Basti",
  "Military Mahadev Temple",
  "Kapileshwar Temple",
  "Ramakrishna Mission Ashram",
  "Sogal",
  "Gokak Falls",
  "Jamboti Hills",
  "Hidkal Dam",
  "Sada Falls & Hills",
  "Fort Lake (Kote Kere)"
],
"Haveri": [
  "Utsav Rock Garden (Gotagodi)",
  "Bankapura Peacock Sanctuary",
  "Galaganath Temple",
  "Siddhesvara Temple (Haveri)",
  "Ranebennur Blackbuck Sanctuary",
  "Kanakadasa Palace (Bada)",
  "Agadi Thota",
  "Savanur Fort & Nawab Bungalow",
  "Airani Fort",
  "Kaginele"
],
"Dharwad": [
  "Unakal Lake",
  "Chandramouleshwara Temple",
  "Sadhankeri Park",
  "Nrupatunga Betta",
  "Agadi Thota (Dharwad)",
  "Shri Siddharoodha Swamy Math",
  "Amruteshwara Temple (Annigeri)",
  "Tamboor Basavanna Temple"
],
"Gadag": [
  "Trikuteshwara Temple",
  "Lakkundi",
  "Veeranarayana Temple",
  "Dambal",
  "Kappatagudda Hill",
  "Magadi Lake Bird Sanctuary",
  "Gadag Zoo",
  "Tontadarya Matha",
  "Mundargi Fort & Temple",
  "Kaginahal"
],
"Uttara Kannada": [
  "Gokarna",
  "Murudeshwar",
  "Karwar Beach",
  "Apsarakonda Beach & Falls",
  "Basavaraj Durga",
  "Satoddi Falls",
  "Magod Falls",
  "Benne Hole Falls",
  "Jenu Kallu Gudda",
  "Dandeli Wildlife Sanctuary",
  "Anshi National Park",
  "Kavala Caves",
  "Yana Caves",
  "Mirjan Fort",
  "Sadashivgad Hill Fort"
],
"Dakshina Kannada": [
  "Kukke Subramanya Temple",
  "Dharmasthala Temple",
  "Kudroli Gokarnath Temple",
  "Kateel Durgaparameshwari Temple",
  "Mangaladevi Temple",
  "St. Aloysius Chapel",
  "Panambur Beach",
  "Tannirbhavi Beach",
  "Surathkal Beach",
  "Someshwara Beach",
  "Pilikula Nisargadhama",
  "Kadri Manjunatha Temple & Caves",
  "Moodabidri",
  "Water Sports",
  "Western Ghats Trekking (Subramanya)"
],
"Udupi": [
  "Udupi Sri Krishna Matha",
  "Mookambika Temple (Kollur)",
  "Anantheshwara Temple",
  "Varanga Jain Basadi",
  "Malpe Beach",
  "St Mary's Island",
  "Kapu Beach",
  "Mattu Beach",
  "Bengre Delta Point",
  "Hasta Shilpa Heritage Village",
  "St Lawrence Church Attur",
  "Gommateshwara Statue Karkala",
  "Scuba Diving & Surfing",
  "Houseboat Cruises"
],
"Shivamogga": [
  "Jog Falls",
  "Barkana Falls",
  "Kunchikal Falls",
  "Hidlumane Falls",
  "Onake Abbi Falls",
  "Agumbe",
  "Kodachadri",
  "Kundadri",
  "Sakrebailu Elephant Camp",
  "Tyavarekoppa Safari",
  "Mandagadde Bird Sanctuary",
  "Bhadra Wildlife Sanctuary",
  "Keladi",
  "Kavaledurga Fort",
  "Nagara Fort",
  "Shivappa Nayaka Palace",
  "Gajanur Dam",
  "Linganamakki Dam",
  "Honnemaradu"
],
"Chikkamagaluru": [
  "Mullayanagiri",
  "Baba Budangiri",
  "Kudremukh National Park",
  "Z Point",
  "Ballalarayana Durga Fort",
  "Hebbe Falls",
  "Jhari Waterfalls",
  "Kalhatti Falls",
  "Kadambi Falls",
  "Bhadra Wildlife Sanctuary (Muthodi)",
  "Coffee Museum",
  "Hirekolale Lake",
  "Sringeri Sharada Peetha",
  "Horanadu Annapoorneshwari Temple",
  "Belavadi",
  "Kyathanamakki",
  "Devaramane Viewpoint"
],
"Kodagu": [
  "Madikeri",
  "Raja's Seat",
  "Abbey Falls",
  "Madikeri Fort",
  "Omkareshwara Temple",
  "Mandalpatti Peak",
  "Dubare Elephant Camp",
  "Nagarahole National Park",
  "Kaveri Nisargadhama",
  "Talacauvery",
  "Bhagamandala",
  "Golden Temple Bylakuppe",
  "Iguthappa Temple",
  "Tadiandamol Peak",
  "Iruppu Falls",
  "Barapole River"
],
"Hassan": [
  "Belur",
  "Halebidu",
  "Shravanabelagola",
  "Shettihalli Rosary Church",
  "Manjarabad Fort",
  "Gorur Dam",
  "Lakshmi Devi Temple",
  "Mosale Temples",
  "Bisle Ghat",
  "Seege Gudda"
],
"Mysuru": [
  "Mysuru Palace",
  "Jaganmohan Palace",
  "St Philomena Cathedral",
  "Somanathapura Temple",
  "Tipu Sultan Gumbaz",
  "Mysore Zoo",
  "Karanji Lake",
  "Ranganathittu Bird Sanctuary",
  "Nagarahole National Park",
  "Chamundi Hill",
  "Brindavan Gardens",
  "Talakadu",
  "Nanjangud Temple"
],
"Mandya": [
  "Srirangapatna",
  "Melukote",
  "Shivapura Satyagraha Soudha",
  "Basaralu",
  "Ranganathittu Bird Sanctuary",
  "Shivanasamudra Falls",
  "Brindavan Gardens",
  "Kokkare Bellur Bird Sanctuary",
  "Kunti Betta"
],
"Chamarajanagar": [
  "Bandipur National Park",
  "BRT Wildlife Sanctuary",
  "K Gudi Wilderness Camp",
  "Male Mahadeshwara Hills",
  "Himavad Gopalaswamy Temple",
  "Chamarajeshwara Temple",
  "Kanakagiri",
  "Bharachukki Waterfalls",
  "Suvarnavathi Dam"
],
"Davangere": [
  "Harihareshwara Temple",
  "Shanti Sagara",
  "Kunduvada Lake",
  "Bathi Gudda",
  "Glass House Garden",
  "Uchangidurga Fort"
],
"Chitradurga": [
  "Chitradurga Fort",
  "Chandravalli",
  "Vani Vilas Sagar Dam",
  "Jogimatti",
  "Nayakanahatti Temple",
  "Hidimbeshwara Temple",
  "Molakalmuru",
  "Brahmagiri"
],
"Tumakuru": [
  "Madhugiri Fort",
  "Devarayanadurga",
  "Mandaragiri Hill",
  "Siddaganga Math",
  "Namada Chilume",
  "Goravanahalli Temple",
  "Jayamangali Blackbuck Reserve",
  "Siddara Betta",
  "Markonahalli Dam",
  "Chennakeshava Temple Turuvekere"
],
"Ramanagara": [
  "Ramadevara Betta",
  "Mekedatu",
  "Savandurga Hills",
  "Janapada Loka",
  "Kanva Reservoir",
  "SRS Hills"
],
"Kolar": [
  "Kotilingeshwara Temple",
  "Antharagange",
  "Kurudumale Ganesha Temple",
  "Avani Betta",
  "Kolaramma Temple",
  "Someshwara Temple",
  "Bangaru Tirupati",
  "Kolar Gold Fields",
  "Bethamangala Lake",
  "Markandeya Hills"
],
"Chikkaballapur": [
  "Nandi Hills",
  "Adiyogi Shiva Statue",
  "Skandagiri",
  "Bhoga Nandeeshwara Temple",
  "Avalabetta",
  "Gudibande Fort",
  "Muddenahalli",
  "Kaivara",
  "Makalidurga",
  "Rangasthala"
],
"Bengaluru Urban": [
  "Lalbagh Botanical Garden",
  "Bannerghatta National Park",
  "Bangalore Palace",
  "Tipu Sultan Palace",
  "Vidhana Soudha",
  "Attara Kacheri",
  "ISKCON Temple Rajajinagar",
  "Bull Temple",
  "Halasuru Someshwara Temple",
  "Dodda Alada Mara",
  "Bugle Rock Park",
  "Visvesvaraya Museum",
  "Chitrakala Parishath",
  "MG Road",
  "Commercial Street",
  "VV Puram Food Street",
  "Wonderla Park"
],
"Bengaluru Rural": [
  "Devanahalli Fort",
  "Avati Betta",
  "Vrukshodyana Tree Park",
  "Venugopalaswamy Temple",
  "Makalidurga",
  "Ghati Subramanya Temple",
  "Kundana Betta",
  "Shivagange",
  "Chikka Madhure Shani Temple",
  "Hoskote Lake"
]

  };

  let html = `<h2>Tourist Places in ${district}</h2><button class="back-btn" onclick="showDistricts('${getRegionForDistrict(district)}')">Back to Districts</button><div class="places-list">`;

  if (places[district]) {
    places[district].forEach(p => {
      html += `<button class="place-btn" onclick='showPlaceDetails(${JSON.stringify(p)}, ${JSON.stringify(district)})'>${p}</button>`;
    });
  } else {
    html += `<p>No data available</p>`;
  }

  html += `</div><div id="map-container"></div>`;
  content.innerHTML = html;
}

// Helper function to get region for district
function getRegionForDistrict(district) {
  let districts = {
     north: ["Ballari", "Bidar", "Kalaburagi", "Koppal", "Raichur", "Vijayanagara", "Yadgir"],
    south: ["Chamarajanagar", "Chikkamagaluru", "Dakshina Kannada", "Hassan", "Kodagu", "Mandya", "Mysuru", "Shivamogga", "Udupi"],
    east: ["Bengaluru Rural", "Bengaluru Urban", "Chikkaballapur", "Chitradurga", "Davangere", "Kolar", "Ramanagara", "Tumakuru"],
    west: ["Bagalkot", "Belagavi", "Gadag", "Haveri", "Dharwad", "Uttara Kannada", "Vijayapura"]
  };

  for (let region in districts) {
    if (districts[region].includes(district)) {
      return region;
    }
  }
  return 'north'; // default
}

// Step 4: Show Google map for selected place
function showPlaceDetails(place, district) {
  let placesMap = {
    "Lalbagh Botanical Garden": "Lalbagh Botanical Garden, Bengaluru",
    "Cubbon Park": "Cubbon Park, Bengaluru",
    "Bangalore Palace": "Bangalore Palace, Bengaluru",
    "Vidhana Soudha": "Vidhana Soudha, Bengaluru",
    "UB City": "UB City, Bengaluru",
    "Nandi Hills": "Nandi Hills, Bengaluru Rural",
    "Savandurga": "Savandurga, Bengaluru Rural",
    "Mekedatu": "Mekedatu, Bengaluru Rural",
    "Channarayapatna": "Channarayapatna, Bengaluru Rural",
    "Ramanagara": "Ramanagara, Bengaluru Rural",
    "Mysore Palace": "Mysore Palace, Mysuru",
    "Chamundi Hills": "Chamundi Hills, Mysuru",
    "Brindavan Gardens": "Brindavan Gardens, Mysuru",
    "Somnathpur Temple": "Somnathpur Temple, Mysuru",
    "Ranganathittu Bird Sanctuary": "Ranganathittu Bird Sanctuary, Mysuru",
    "Srirangapatna Fort": "Srirangapatna Fort, Mandya",
    "Ranganathittu Bird Sanctuary": "Ranganathittu Bird Sanctuary, Mandya",
    "Melukote": "Melukote, Mandya",
    "Pandavapura": "Pandavapura, Mandya",
    "Maddur": "Maddur, Mandya",
    "Shravanabelagola": "Shravanabelagola, Hassan",
    "Belur": "Belur, Hassan",
    "Halebidu": "Halebidu, Hassan",
    "Bisle Ghat": "Bisle Ghat, Hassan",
    "Sakleshpur": "Sakleshpur, Hassan",
    "Bandipur National Park": "Bandipur National Park, Chamarajanagar",
    "Biligiriranga Hills": "Biligiriranga Hills, Chamarajanagar",
    "Male Mahadeshwara Hills": "Male Mahadeshwara Hills, Chamarajanagar",
    "Gopalaswamy Hills": "Gopalaswamy Hills, Chamarajanagar",
    "Himavad Gopalaswamy Temple": "Himavad Gopalaswamy Temple, Chamarajanagar",
    "Ramanagara Fort": "Ramanagara Fort, Ramanagara",
    "Channapatna": "Channapatna, Ramanagara",
    "Kanakapura": "Kanakapura, Ramanagara",
    "Ramanagara Wildlife Sanctuary": "Ramanagara Wildlife Sanctuary, Ramanagara",
    "Tavarekere": "Tavarekere, Ramanagara",
    "Tumakuru Fort": "Tumakuru Fort, Tumakuru",
    "Pavagada Fort": "Pavagada Fort, Tumakuru",
    "Devarayanadurga": "Devarayanadurga, Tumakuru",
    "Siddaganga Mutt": "Siddaganga Mutt, Tumakuru",
    "Madhugiri": "Madhugiri, Tumakuru",
    "Kolar Gold Fields": "Kolar Gold Fields, Kolar",
    "Someshwara Temple": "Someshwara Temple, Kolar",
    "Anthargange": "Anthargange, Kolar",
    "Avani": "Avani, Kolar",
    "Bangarpet": "Bangarpet, Kolar",
    "Gokak Falls": "Gokak Falls, Belagavi",
    "Kittur Fort": "Kittur Fort, Belagavi",
    "Belgaum Fort": "Belgaum Fort, Belagavi",
    "Jamboti": "Jamboti, Belagavi",
    "Godachinamalaki Falls": "Godachinamalaki Falls, Belagavi",
    "Badami Caves": "Badami Caves, Bagalkot",
    "Aihole": "Aihole, Bagalkot",
    "Pattadakal": "Pattadakal, Bagalkot",
    "Mahakuta Temple": "Mahakuta Temple, Bagalkot",
    "Kudalasangama": "Kudalasangama, Bagalkot",
    "Gol Gumbaz": "Gol Gumbaz, Vijayapura",
    "Ibrahim Rauza": "Ibrahim Rauza, Vijayapura",
    "Vijayapura Fort": "Vijayapura Fort, Vijayapura",
    "Almatti Dam": "Almatti Dam, Vijayapura",
    "Jaladurga Fort": "Jaladurga Fort, Vijayapura",
    "Anjaneya Temple": "Anjaneya Temple, Dharwad",
    "Someshwara Temple": "Someshwara Temple, Dharwad",
    "Unkal Lake": "Unkal Lake, Dharwad",
    "Siddharoodha Math": "Siddharoodha Math, Dharwad",
    "Dharwad Fort": "Dharwad Fort, Dharwad",
    "Trikuteshwara Temple": "Trikuteshwara Temple, Gadag",
    "Gadag Fort": "Gadag Fort, Gadag",
    "Veerabhadra Temple": "Veerabhadra Temple, Gadag",
    "Lakkundi": "Lakkundi, Gadag",
    "Dambal": "Dambal, Gadag",
    "Bankapura Peacock Sanctuary": "Bankapura Peacock Sanctuary, Haveri",
    "Haveri Fort": "Haveri Fort, Haveri",
    "Hangal Fort": "Hangal Fort, Haveri",
    "Ranebennur Blackbuck Sanctuary": "Ranebennur Blackbuck Sanctuary, Haveri",
    "Galaganath": "Galaganath, Haveri",
    "Jog Falls": "Jog Falls, Uttara Kannada",
    "Murudeshwar Temple": "Murudeshwar Temple, Uttara Kannada",
    "Gokarna": "Gokarna, Uttara Kannada",
    "Yana": "Yana, Uttara Kannada",
    "Netrani Island": "Netrani Island, Uttara Kannada",
    "Bidar Fort": "Bidar Fort, Bidar",
    "Bahmani Tombs": "Bahmani Tombs, Bidar",
    "Guru Nanak Jhira": "Guru Nanak Jhira, Bidar",
    "Narasimha Jhira": "Narasimha Jhira, Bidar",
    "Chandpur Fort": "Chandpur Fort, Bidar",
    "Gulbarga Fort": "Gulbarga Fort, Kalaburagi",
    "Sharana Basaveshwara Temple": "Sharana Basaveshwara Temple, Kalaburagi",
    "Jama Masjid": "Jama Masjid, Kalaburagi",
    "Dargah Hazrat Khwaja Bande Nawaz": "Dargah Hazrat Khwaja Bande Nawaz, Kalaburagi",
    "Sannati": "Sannati, Kalaburagi",
    "Yadgir Fort": "Yadgir Fort, Yadgir",
    "Shorapur Fort": "Shorapur Fort, Yadgir",
    "Maski": "Maski, Yadgir",
    "Kanaganahalli": "Kanaganahalli, Yadgir",
    "Gajendragad": "Gajendragad, Yadgir",
    "Pampa Sarovar": "Pampa Sarovar, Koppal",
    "Koppal Fort": "Koppal Fort, Koppal",
    "Anegundi": "Anegundi, Koppal",
    "Tungabhadra Dam": "Tungabhadra Dam, Koppal",
    "Pampa Sarovar": "Pampa Sarovar, Anegundi, Koppal",
  "Koppal Fort": "Koppal Fort, Koppal",
  "Anegundi Village": "Anegundi, Koppal",
  "Tungabhadra Dam": "Tungabhadra Dam, Hosapete",
  "Mahadeva Temple (Itagi)": "Mahadeva Temple, Itagi, Koppal",
  "Anjanadri Hill": "Anjanadri Hill, Anegundi, Koppal",
  "Palkigundu": "Palkigundu, Koppal",
  "Gavimatha": "Gavimath Temple, Koppal",
  "Navabrindavana": "Navabrindavana, Anegundi, Koppal",
  "Sanapur Lake": "Sanapur Lake, Gangavathi, Koppal",
  "Hulikere Lake": "Hulikere Lake, Koppal",
  "Naradagadde Bird Sanctuary": "Naradagadde, Koppal",
    "Raichur Fort": "Raichur Fort, Raichur",
    "Amaravati Temple": "Amaravati Temple, Raichur",
    "Maski": "Maski, Raichur",
    "Gadwal Fort": "Gadwal Fort, Raichur",
    "Manvi": "Manvi, Raichur",
    "Ballari Fort": "Ballari Fort, Ballari",
    "Hampi": "Hampi, Ballari",
    "Daroji Sloth Bear Sanctuary": "Daroji Sloth Bear Sanctuary, Ballari",
    "Tungabhadra Dam": "Tungabhadra Dam, Ballari",
    "Kudatini": "Kudatini, Ballari",
    "Hampi": "Hampi, Vijayanagara",
    "Tungabhadra Dam": "Tungabhadra Dam, Vijayanagara",
    "Anegundi": "Anegundi, Vijayanagara",
    "Pampa Sarovar": "Pampa Sarovar, Vijayanagara",
    "Vijayanagara Fort": "Vijayanagara Fort, Vijayanagara",
    "Panambur Beach": "Panambur Beach, Mangalore",
    "St. Aloysius Chapel": "St. Aloysius Chapel, Mangalore",
    "Kudroli Temple": "Kudroli Temple, Mangalore",
    "Sultan Battery": "Sultan Battery, Mangalore",
    "Mangalore Port": "Mangalore Port, Mangalore",
    "Krishna Temple": "Krishna Temple, Udupi",
    "Malpe Beach": "Malpe Beach, Udupi",
    "Kapu": "Kapu, Udupi",
    "Maravanthe Beach": "Maravanthe Beach, Udupi",
    "Jog Falls": "Jog Falls, Shivamogga",
    "Shivamogga Fort": "Shivamogga Fort, Shivamogga",
    "Agumbe": "Agumbe, Shivamogga",
    "Tyavarekoppa Lion Safari": "Tyavarekoppa Lion Safari, Shivamogga",
    "Sakrebyle Elephant Camp": "Sakrebyle Elephant Camp, Shivamogga",
    "Mullayanagiri": "Mullayanagiri, Chikkamagaluru",
    "Baba Budan Giri": "Baba Budan Giri, Chikkamagaluru",
    "Kemmannugundi": "Kemmannugundi, Chikkamagaluru",
    "Horanadu": "Horanadu, Chikkamagaluru",
    "Kalhatti Falls": "Kalhatti Falls, Chikkamagaluru",
    // Chikkaballapur
"Nandi Hills": "Nandi Hills, Chikkaballapur, Karnataka",
"Adiyogi Shiva Statue (Chikkaballapur)": "Adiyogi Shiva Statue, Chikkaballapur, Karnataka",
"Skandagiri (Kalavara Durga)": "Skandagiri Hills, Chikkaballapur, Karnataka",
"Bhoga Nandishwara Temple": "Bhoga Nandishwara Temple, Nandi, Karnataka",
"Avalabetta Top View": "Avalabetta, Chikkaballapur, Karnataka",

// Chitradurga
"Chitradurga Fort": "Chitradurga Fort, Chitradurga, Karnataka",
"Chandravalli Caves": "Chandravalli Caves, Chitradurga, Karnataka",
"Ekanatheshwari Temple": "Ekanatheshwari Temple, Chitradurga, Karnataka",
"Vani Vilas Sagara": "Vani Vilas Sagara Dam, Hiriyur, Karnataka",
"Jogi Mutt": "Jogi Mutt, Chitradurga, Karnataka",

// Davangere
"Davangere Fort": "Davangere Fort, Davangere, Karnataka",
"Kunduvada Lake": "Kunduvada Lake, Davangere, Karnataka",
"Sri Anjaneya Swamy Temple": "Anjaneya Swamy Temple, Davangere, Karnataka",
"Siri Fort": "Siri Fort, Davangere, Karnataka",
"Harihareshwara Temple": "Harihareshwara Temple, Harihar, Karnataka",
"Shanti Sagara": "Shanti Sagara (Sulekere), Davangere, Karnataka",
"Kunduvada Lake": "Kunduvada Kere, Davangere, Karnataka",
"Bathi Gudda": "Bathi Gudda Hill, Davangere, Karnataka",
"Glass House Garden": "Glass House Garden, Davangere, Karnataka",
"Uchangidurga Fort": "Uchangidurga Fort, Davangere, Karnataka",

// Kodagu
"Abbey Falls": "Abbey Falls, Madikeri, Kodagu, Karnataka",
"Raja's Seat": "Raja's Seat, Madikeri, Karnataka",
"Nisargadhama": "Kaveri Nisargadhama, Kushalnagar, Karnataka",
"Talakaveri": "Talakaveri, Kodagu, Karnataka",
"Dubare Elephant Camp": "Dubare Elephant Camp, Kodagu, Karnataka",
//  Uttara Kannada
"Gokarna": "Gokarna, Uttara Kannada, Karnataka",
"Murudeshwar": "Murudeshwar, Uttara Kannada, Karnataka",
"Karwar Beach": "Rabindranath Tagore Beach, Karwar, Karnataka",
"Apsarakonda Beach & Falls": "Apsarakonda Falls, Honnavar, Karnataka",
"Basavaraj Durga": "Basavaraj Durga Island Fort, Honnavar, Karnataka",
"Satoddi Falls": "Satoddi Falls, Yellapur, Karnataka",
"Magod Falls": "Magod Falls, Yellapur, Karnataka",
"Benne Hole Falls": "Bennehole Falls, Sirsi, Karnataka",
"Jenu Kallu Gudda": "Jenukallu Gudda, Yellapur, Karnataka",
"Dandeli Wildlife Sanctuary": "Dandeli Wildlife Sanctuary, Karnataka",
"Pampa Sarovar": "Pampa Sarovar, Koppal, Karnataka",
  "Koppal Fort": "Koppal Fort, Koppal, Karnataka",
  "Anegundi Village": "Anegundi, Koppal, Karnataka",
  "Tungabhadra Dam": "Tungabhadra Dam, Hosapete, Karnataka",
  "Mahadeva Temple (Itagi)": "Itagi Mahadeva Temple, Koppal, Karnataka",
  "Anjanadri Hill": "Anjanadri Hill, Anegundi, Karnataka",
  "Palkigundu": "Palkigundu, Koppal",
  "Gavimatha": "Gavimath Temple, Koppal",
  "Navabrindavana": "Navabrindavana, Anegundi, Karnataka",
  "Sanapur Lake": "Sanapur Lake, Gangavathi, Karnataka",
  "Hulikere Lake": "Hulikere Lake, Koppal",
  "Naradagadde Bird Sanctuary": "Naradagadde, Koppal",
//   Mysuru
 "Mysore Palace (Amba Vilas)": "Mysore Palace, Mysuru, Karnataka",
"Chamundi Hills & Temple": "Chamundi Hills, Mysuru, Karnataka",
"Mysore Zoo (Sri Chamarajendra Zoological Gardens)": "Mysore Zoo, Mysuru",
"Jaganmohan Palace Art Gallery": "Jaganmohan Palace, Mysuru",
"Brindavan Gardens": "Brindavan Gardens, KRS Dam, Mandya",
"St. Philomena’s Church": "St Philomena's Church, Mysuru",
"Karanji Lake & Nature Park": "Karanji Lake, Mysuru",
"Lalitha Mahal Palace": "Lalitha Mahal Palace, Mysuru",
"Railway Museum Mysore": "Railway Museum, Mysuru",
"Payana Car Museum": "Payana Car Museum, Mysuru",
"Nandi Hills": "Nandi Hills, Chikkaballapur, Karnataka",
"Adiyogi Shiva Statue (Chikkaballapur)": "Adiyogi Shiva Statue, Chikkaballapur, Karnataka",
"Skandagiri (Kalavara Durga)": "Skandagiri Hills, Chikkaballapur, Karnataka",
"Bhoga Nandishwara Temple": "Bhoga Nandishwara Temple, Nandi, Karnataka",
"Avalabetta Top View": "Avalabetta, Chikkaballapur, Karnataka",
"Muddenahalli": "Muddenahalli, Chikkaballapur, Karnataka",
"Makalidurga": "Makalidurga Hill, Karnataka",
"Kaivara": "Kaivara, Chikkaballapur, Karnataka",
"Rangasthala": "Sri Ranganatha Swamy Temple, Rangasthala, Karnataka",
"Gudibande Fort": "Gudibande Fort, Chikkaballapur, Karnataka",
// Ballari
"Bellary Fort (Ballari Gudda)": "Bellary Fort, Ballari, Karnataka",
"Daroji Sloth Bear Sanctuary": "Daroji Sloth Bear Sanctuary, Ballari, Karnataka",
"Sandur Hills & Temple": "Sandur, Ballari, Karnataka",
"Kuntegadda Park": "Kuntegadda Park, Ballari, Karnataka",
"Gudekote Sloth Bear Sanctuary": "Gudekote Sloth Bear Sanctuary, Karnataka",
"Kaladham (Vidyanagar)": "Kaladham Museum, Vidyanagar, Karnataka",
"Ankasamudra Bird Sanctuary": "Ankasamudra Lake, Ballari, Karnataka",
// Yadgir
"Yadgir Fort": "Yadgir Fort, Karnataka", 
"Sleeping Buddha Hill": "Sleeping Buddha Hill, Shahpur, Yadgir, Karnataka",
"Yadgir Fort": "Yadgir Fort, Yadgir, Karnataka",
"Shorapur Fort": "Shorapur Fort, Yadgir, Karnataka",
"Dhaba Dhabi Waterfalls": "Dhaba Dhabi Falls, Gurmitkal, Karnataka",
"Narayanpur Dam": "Narayanpur Dam, Krishna River, Karnataka",
"Malikarjun Temple": "Mallikarjuna Temple, Yadgir, Karnataka",
"Vibuthihalli Megalithic Site": "Vibuthihalli Megalithic Site, Yadgir, Karnataka",
// Raichur
"Raichur Fort": "Raichur Fort, Raichur, Karnataka",
"Ek Minar ki Masjid": "Ek Minar Ki Masjid, Raichur, Karnataka",
"Maski": "Maski, Raichur, Karnataka",
"Maliyabad Stone Elephant": "Maliyabad Stone Elephant, Raichur, Karnataka",
"Mudagal Fort": "Mudgal Fort, Raichur, Karnataka",
"Shri Kshetra Kuruvapur": "Kuruvapur Island, Krishna River, Karnataka",
"Naradagadde Temple": "Naradagadde, Raichur, Karnataka",
"Markandeshwara Temple": "Markandeshwara Temple, Raichur, Karnataka",
"Tungabhadra Riverfront": "Tungabhadra River, Raichur, Karnataka",
"Gundlabanda Waterfalls": "Gundlabanda Falls, Karnataka",
// Kalaburagi
"Gulbarga Fort": "Gulbarga Fort, Kalaburagi, Karnataka",
  "Khwaja Bande Nawaz Dargah": "Khwaja Bande Nawaz Dargah, Kalaburagi, Karnataka",
  "Haft Gumbaz": "Haft Gumbaz, Kalaburagi, Karnataka",
  "Buddha Vihar": "Buddha Vihar, Kalaburagi, Karnataka",
  "Sharana Basaveshwara Temple": "Sharana Basaveshwara Temple, Kalaburagi, Karnataka",
  "Chandrampalli Dam": "Chandrampalli Dam, Kalaburagi, Karnataka",
  "Jama Masjid Gulbarga": "Jama Masjid, Gulbarga Fort, Kalaburagi, Karnataka",
// Bidar
"Bidar Fort": "Bidar Fort, Bidar, Karnataka",
"Gurudwara Nanak Jhira Sahib": "Gurudwara Nanak Jhira Sahib, Bidar, Karnataka",
"Narasimha Jharna Cave Temple": "Narasimha Jharna, Bidar, Karnataka",
"Bahmani Tombs": "Bahmani Tombs, Bidar, Karnataka",
"Mahmud Gawan Madarsa": "Mahmud Gawan Madrasa, Bidar, Karnataka",
"Papnash Shiva Temple": "Papnash Shiva Temple, Bidar, Karnataka",
"Chaubara": "Chaubara Tower, Bidar, Karnataka",
// Vijayanagara
"Virupaksha Temple (Hampi)": "Virupaksha Temple, Hampi, Karnataka",
"Vijaya Vittala Temple (Hampi)": "Vittala Temple, Hampi, Karnataka",
"Lotus Mahal & Elephant Stable (Hampi)": "Lotus Mahal, Hampi, Karnataka",
"Mahanavami Dibba (Hampi)": "Mahanavami Dibba, Hampi, Karnataka",
"Matanga Parvata (Hampi)": "Matanga Hill, Hampi, Karnataka",
"Ugra Narasimha Temple (Hampi)": "Lakshmi Narasimha Statue, Hampi, Karnataka",
"Tungabhadra Dam (Hosapete)": "Tungabhadra Dam, Hosapete, Karnataka",
"Ankasamudra Bird Sanctuary": "Ankasamudra Lake, Vijayanagara, Karnataka",
"Mylaralingeshwara Temple (Mylara)": "Mylara Temple, Hoovina Hadagali, Karnataka",
"Mallikarjuna Temple (Kuruvatti)": "Mallikarjuna Temple, Kuruvatti, Karnataka",
"Kotturu Basaveshwara Temple": "Basaveshwara Temple, Kotturu, Karnataka",
// Vijayapura
"Gol Gumbaz": "Gol Gumbaz, Vijayapura, Karnataka",
"Ibrahim Roza": "Ibrahim Roza, Vijayapura, Karnataka",
"Bara Kaman": "Bara Kaman, Vijayapura, Karnataka",
"Gagan Mahal": "Gagan Mahal, Vijayapura, Karnataka",
"Jami Masjid": "Jama Masjid, Vijayapura, Karnataka",
"Upli Buruz": "Upli Buruj, Vijayapura, Karnataka",
"Asar Mahal": "Asar Mahal, Vijayapura, Karnataka",
"Shivagiri Shiva Statue": "Shivagiri Shiva Statue, Vijayapura, Karnataka",
"Archaeological Museum Vijayapura": "Archaeological Museum, Vijayapura, Karnataka",
"Almatti Dam": "Almatti Dam, Krishna River, Karnataka",
"Sangeet Mahal": "Sangeet Mahal, Nauraspur, Karnataka",
// Bagalkot
"Badami Cave Temples": "Badami Cave Temples, Badami, Karnataka",
"Pattadakal": "Pattadakal UNESCO Site, Karnataka",
"Aihole": "Aihole Temples, Bagalkot, Karnataka",
"Kudalasangama": "Kudalasangama, Bagalkot, Karnataka",
"Revalphadi Cave": "Ravvalphadi Cave Temple, Aihole, Karnataka",
"Almatti Dam & Reservoir": "Almatti Dam, Bagalkot, Karnataka",
"Guledagudda": "Guledagudda, Bagalkot, Karnataka",
// Belagavi
"Belagavi Fort": "Belagavi Fort, Belagavi, Karnataka",
"Yellur Fort": "Yellur Fort, Belagavi, Karnataka",
"Kamal Basti": "Kamal Basadi, Belagavi Fort, Karnataka",
"Military Mahadev Temple": "Military Mahadev Temple, Belagavi, Karnataka",
"Kapileshwar Temple": "Kapileshwar Temple, Belagavi, Karnataka",
"Ramakrishna Mission Ashram": "Ramakrishna Mission Ashram, Belagavi, Karnataka",
"Sogal": "Sogal, Belagavi, Karnataka",
"Gokak Falls": "Gokak Falls, Belagavi, Karnataka",
"Jamboti Hills": "Jamboti Hills, Belagavi, Karnataka",
"Hidkal Dam": "Hidkal Dam, Belagavi, Karnataka",
"Sada Falls & Hills": "Sada Falls, Belagavi, Karnataka",
"Fort Lake (Kote Kere)": "Fort Lake, Belagavi, Karnataka",
// Haveri
"Utsav Rock Garden (Gotagodi)": "Utsav Rock Garden, Gotagodi, Haveri, Karnataka",
"Bankapura Peacock Sanctuary": "Bankapura Peacock Sanctuary, Haveri, Karnataka",
"Galaganath Temple": "Galaganath Temple, Haveri, Karnataka",
"Siddhesvara Temple (Haveri)": "Siddheshwara Temple, Haveri, Karnataka",
"Ranebennur Blackbuck Sanctuary": "Ranebennur Blackbuck Sanctuary, Haveri, Karnataka",
"Kanakadasa Palace (Bada)": "Kanakadasa Samadhi, Kaginele, Karnataka",
"Agadi Thota": "Agadi Thota, Haveri, Karnataka",
"Savanur Fort & Nawab Bungalow": "Savanur Fort, Haveri, Karnataka",
"Airani Fort": "Airani Fort, Haveri, Karnataka",
"Kaginele": "Kaginele, Haveri, Karnataka",
// Dharwad
"Unakal Lake": "Unkal Lake, Hubli, Karnataka",
"Chandramouleshwara Temple": "Chandramouleshwara Temple, Unkal, Hubli, Karnataka",
"Sadhankeri Park": "Sadhankeri Park, Dharwad, Karnataka",
"Nrupatunga Betta": "Nrupatunga Hill, Hubli, Karnataka",
"Agadi Thota (Dharwad)": "Agadi Thota, Dharwad, Karnataka",
"Shri Siddharoodha Swamy Math": "Siddharoodha Swamy Math, Hubli, Karnataka",
"Amruteshwara Temple (Annigeri)": "Amruteshwara Temple, Annigeri, Karnataka",
"Tamboor Basavanna Temple": "Tamboor Basavanna Temple, Dharwad, Karnataka",
// Gadag
"Trikuteshwara Temple": "Trikuteshwara Temple, Gadag, Karnataka",
"Lakkundi": "Lakkundi Temples, Gadag, Karnataka",
"Veeranarayana Temple": "Veeranarayana Temple, Gadag, Karnataka",
"Dambal": "Dambal, Gadag, Karnataka",
"Kappatagudda Hill": "Kappatagudda Hills, Gadag, Karnataka",
"Magadi Lake Bird Sanctuary": "Magadi Bird Sanctuary, Gadag, Karnataka",
"Gadag Zoo": "Binkadakatti Zoo, Gadag, Karnataka",
"Tontadarya Matha": "Tontadarya Matha, Gadag, Karnataka",
"Mundargi Fort & Temple": "Mundargi Fort, Gadag, Karnataka",
"Kaginahal": "Kaginahal, Gadag, Karnataka",
// Uttara Kannada
"Gokarna": "Gokarna, Uttara Kannada, Karnataka",
"Murudeshwar": "Murudeshwar, Uttara Kannada, Karnataka",
"Karwar Beach": "Rabindranath Tagore Beach, Karwar, Karnataka",
"Apsarakonda Beach & Falls": "Apsarakonda Falls, Honnavar, Karnataka",
"Basavaraj Durga": "Basavaraj Durga Island Fort, Honnavar, Karnataka",
"Satoddi Falls": "Satoddi Falls, Yellapur, Karnataka",
"Magod Falls": "Magod Falls, Yellapur, Karnataka",
"Benne Hole Falls": "Bennehole Falls, Sirsi, Karnataka",
"Jenu Kallu Gudda": "Jenukallu Gudda, Yellapur, Karnataka",
"Dandeli Wildlife Sanctuary": "Dandeli Wildlife Sanctuary, Karnataka",
"Anshi National Park": "Kali Tiger Reserve (Anshi), Karnataka",
"Kavala Caves": "Kavala Caves, Dandeli, Karnataka",
"Yana Caves": "Yana Rocks, Uttara Kannada, Karnataka",
"Mirjan Fort": "Mirjan Fort, Kumta, Karnataka",
"Sadashivgad Hill Fort": "Sadashivgad Fort, Karwar, Karnataka",
// Dakshina Kannada
"Kukke Subramanya Temple": "Kukke Subramanya Temple, Subramanya, Karnataka",
"Dharmasthala Temple": "Dharmasthala, Dakshina Kannada, Karnataka",
"Kudroli Gokarnath Temple": "Kudroli Gokarnath Temple, Mangaluru, Karnataka",
"Kateel Durgaparameshwari Temple": "Kateel Temple, Dakshina Kannada, Karnataka",
"Mangaladevi Temple": "Mangaladevi Temple, Mangaluru, Karnataka",
"St. Aloysius Chapel": "St Aloysius Chapel, Mangaluru, Karnataka",
"Panambur Beach": "Panambur Beach, Mangaluru, Karnataka",
"Tannirbhavi Beach": "Tannirbhavi Beach, Mangaluru, Karnataka",
"Surathkal Beach": "Surathkal Beach, Mangaluru, Karnataka",
"Someshwara Beach": "Someshwara Beach, Ullal, Karnataka",
"Pilikula Nisargadhama": "Pilikula Nisargadhama, Mangaluru, Karnataka",
"Kadri Manjunatha Temple & Caves": "Kadri Manjunath Temple, Mangaluru, Karnataka",
"Moodabidri": "Moodabidri, Dakshina Kannada, Karnataka",
"Water Sports": "Panambur Beach Water Sports, Mangaluru, Karnataka",
"Western Ghats Trekking (Subramanya)": "Subramanya Trekking Trails, Western Ghats, Karnataka",
// Udupi
"Udupi Sri Krishna Matha": "Udupi Sri Krishna Temple, Udupi, Karnataka",
"Mookambika Temple (Kollur)": "Kollur Mookambika Temple, Udupi, Karnataka",
"Anantheshwara Temple": "Anantheshwara Temple, Udupi, Karnataka",
"Varanga Jain Basadi": "Varanga Jain Temple, Udupi, Karnataka",
"Malpe Beach": "Malpe Beach, Udupi, Karnataka",
"St Mary's Island": "St Mary's Island, Udupi, Karnataka",
"Kapu Beach": "Kapu Beach, Udupi, Karnataka",
"Mattu Beach": "Mattu Beach, Udupi, Karnataka",
"Bengre Delta Point": "Bengre Delta, Udupi, Karnataka",
"Hasta Shilpa Heritage Village": "Hasta Shilpa Heritage Village, Udupi, Karnataka",
"St Lawrence Church Attur": "St Lawrence Church, Karkala, Karnataka",
"Gommateshwara Statue Karkala": "Gommateshwara Statue, Karkala, Karnataka",
"Scuba Diving & Surfing": "Mulki Surf Club, Udupi, Karnataka",
"Houseboat Cruises": "Backwaters Udupi Houseboats, Karnataka",
// Shivamogga
"Jog Falls": "Jog Falls, Shivamogga, Karnataka",
"Barkana Falls": "Barkana Falls, Agumbe, Karnataka",
"Kunchikal Falls": "Kunchikal Falls, Shimoga, Karnataka",
"Hidlumane Falls": "Hidlumane Falls, Kodachadri, Karnataka",
"Onake Abbi Falls": "Onake Abbi Falls, Agumbe, Karnataka",
"Agumbe": "Agumbe, Shivamogga, Karnataka",
"Kodachadri": "Kodachadri Hills, Karnataka",
"Kundadri": "Kundadri Hill, Karnataka",
"Sakrebailu Elephant Camp": "Sakrebailu Elephant Camp, Shivamogga, Karnataka",
"Tyavarekoppa Safari": "Tyavarekoppa Tiger and Lion Safari, Shivamogga, Karnataka",
"Mandagadde Bird Sanctuary": "Mandagadde Bird Sanctuary, Shivamogga, Karnataka",
"Bhadra Wildlife Sanctuary": "Bhadra Wildlife Sanctuary, Karnataka",
"Keladi": "Keladi, Shivamogga, Karnataka",
"Kavaledurga Fort": "Kavaledurga Fort, Shivamogga, Karnataka",
"Nagara Fort": "Nagara Fort, Shivamogga, Karnataka",
"Shivappa Nayaka Palace": "Shivappa Nayaka Palace, Shivamogga, Karnataka",
"Gajanur Dam": "Gajanur Dam, Shivamogga, Karnataka",
"Linganamakki Dam": "Linganamakki Dam, Karnataka",
"Honnemaradu": "Honnemaradu, Sharavathi Backwaters, Karnataka",
// Chikkamagaluru
"Mullayanagiri": "Mullayanagiri Peak, Chikkamagaluru, Karnataka",
"Baba Budangiri": "Baba Budangiri Hills, Karnataka",
"Kudremukh National Park": "Kudremukh National Park, Karnataka",
"Z Point": "Z Point, Kemmangundi, Karnataka",
"Ballalarayana Durga Fort": "Ballalarayana Durga Fort, Karnataka",
"Hebbe Falls": "Hebbe Falls, Chikkamagaluru, Karnataka",
"Jhari Waterfalls": "Jhari Falls, Chikkamagaluru, Karnataka",
"Kalhatti Falls": "Kalhatti Falls, Kemmangundi, Karnataka",
"Kadambi Falls": "Kadambi Falls, Kudremukh, Karnataka",
"Bhadra Wildlife Sanctuary (Muthodi)": "Muthodi Forest, Bhadra Wildlife Sanctuary, Karnataka",
"Coffee Museum": "Coffee Museum, Chikkamagaluru, Karnataka",
"Hirekolale Lake": "Hirekolale Lake, Chikkamagaluru, Karnataka",
"Sringeri Sharada Peetha": "Sringeri Sharada Peetham, Karnataka",
"Horanadu Annapoorneshwari Temple": "Horanadu Temple, Karnataka",
"Belavadi": "Belavadi Veeranarayana Temple, Karnataka",
"Kyathanamakki": "Kyatanamakki Hill, Karnataka",
"Devaramane Viewpoint": "Devaramane Hill, Karnataka",
// Kodagu
"Madikeri": "Madikeri, Kodagu, Karnataka",
"Raja's Seat": "Raja's Seat, Madikeri, Karnataka",
"Abbey Falls": "Abbey Falls, Madikeri, Karnataka",
"Madikeri Fort": "Madikeri Fort, Karnataka",
"Omkareshwara Temple": "Omkareshwara Temple, Madikeri, Karnataka",
"Mandalpatti Peak": "Mandalpatti View Point, Karnataka",
"Dubare Elephant Camp": "Dubare Elephant Camp, Kodagu, Karnataka",
"Nagarahole National Park": "Nagarahole National Park, Karnataka",
"Kaveri Nisargadhama": "Kaveri Nisargadhama, Kushalnagar, Karnataka",
"Talacauvery": "Talacauvery, Kodagu, Karnataka",
"Bhagamandala": "Bhagamandala, Kodagu, Karnataka",
"Golden Temple Bylakuppe": "Namdroling Monastery, Bylakuppe, Karnataka",
"Iguthappa Temple": "Igguthappa Temple, Kodagu, Karnataka",
"Tadiandamol Peak": "Tadiandamol Peak, Kodagu, Karnataka",
"Iruppu Falls": "Iruppu Falls, Kodagu, Karnataka",
"Barapole River": "Barapole River Rafting, Kodagu, Karnataka",
// Hassan
"Belur": "Chennakeshava Temple, Belur, Karnataka",
"Halebidu": "Hoysaleswara Temple, Halebidu, Karnataka",
"Shravanabelagola": "Shravanabelagola, Hassan, Karnataka",
"Shettihalli Rosary Church": "Shettihalli Rosary Church, Hassan, Karnataka",
"Manjarabad Fort": "Manjarabad Fort, Sakleshpur, Karnataka",
"Gorur Dam": "Hemavati Dam, Gorur, Karnataka",
"Lakshmi Devi Temple": "Lakshmi Devi Temple, Doddagaddavalli, Karnataka",
"Mosale Temples": "Mosale Hoysala Temples, Hassan, Karnataka",
"Bisle Ghat": "Bisle View Point, Hassan, Karnataka",
"Seege Gudda": "Seege Gudda Hill, Hassan, Karnataka",
// Mysuru
"Mysuru Palace": "Mysore Palace, Mysuru, Karnataka",
"Jaganmohan Palace": "Jaganmohan Palace, Mysuru, Karnataka",
"St Philomena Cathedral": "St Philomena's Church, Mysuru, Karnataka",
"Somanathapura Temple": "Keshava Temple, Somanathapura, Karnataka",
"Tipu Sultan Gumbaz": "Gumbaz Mausoleum, Srirangapatna, Karnataka",
"Mysore Zoo": "Sri Chamarajendra Zoological Gardens, Mysuru, Karnataka",
"Karanji Lake": "Karanji Lake, Mysuru, Karnataka",
"Ranganathittu Bird Sanctuary": "Ranganathittu Bird Sanctuary, Karnataka",
"Nagarahole National Park": "Nagarahole National Park, Karnataka",
"Chamundi Hill": "Chamundi Hills, Mysuru, Karnataka",
"Brindavan Gardens": "Brindavan Gardens, KRS, Karnataka",
"Talakadu": "Talakadu, Karnataka",
"Nanjangud Temple": "Srikanteshwara Temple, Nanjangud, Karnataka",
// Mandya
"Srirangapatna": "Srirangapatna, Mandya, Karnataka",
"Melukote": "Melukote, Mandya, Karnataka",
"Shivapura Satyagraha Soudha": "Shivapura Satyagraha Soudha, Mandya, Karnataka",
"Basaralu": "Mallikarjuna Temple, Basaralu, Karnataka",
"Ranganathittu Bird Sanctuary": "Ranganathittu Bird Sanctuary, Mandya, Karnataka",
"Shivanasamudra Falls": "Shivanasamudra Falls, Mandya, Karnataka",
"Brindavan Gardens": "Brindavan Gardens, KRS, Mandya, Karnataka",
"Kokkare Bellur Bird Sanctuary": "Kokkare Bellur Bird Sanctuary, Mandya, Karnataka",
"Kunti Betta": "Kunti Betta, Pandavapura, Karnataka",
// Chamarajanagar
"Bandipur National Park": "Bandipur National Park, Chamarajanagar, Karnataka",
"BRT Wildlife Sanctuary": "Biligiri Ranganathaswamy Hills, Karnataka",
"K Gudi Wilderness Camp": "K Gudi Camp, BRT Hills, Karnataka",
"Male Mahadeshwara Hills": "MM Hills, Chamarajanagar, Karnataka",
"Himavad Gopalaswamy Temple": "Himavad Gopalaswamy Betta, Bandipur, Karnataka",
"Chamarajeshwara Temple": "Chamarajeshwara Temple, Chamarajanagar, Karnataka",
"Kanakagiri": "Kanakagiri Jain Site, Chamarajanagar, Karnataka",
"Bharachukki Waterfalls": "Bharachukki Falls, Kollegal, Karnataka",
"Suvarnavathi Dam": "Suvarnavathi Reservoir, Chamarajanagar, Karnataka",
// Davangere
"Harihareshwara Temple": "Harihareshwara Temple, Harihar, Karnataka",
"Shanti Sagara": "Shanti Sagara (Sulekere), Davangere, Karnataka",
"Kunduvada Lake": "Kunduvada Kere, Davangere, Karnataka",
"Bathi Gudda": "Bathi Gudda Hill, Davangere, Karnataka",
"Glass House Garden": "Glass House Garden, Davangere, Karnataka",
"Uchangidurga Fort": "Uchangidurga Fort, Davangere, Karnataka",
// Chitradurga
"Chitradurga Fort": "Chitradurga Fort, Karnataka",
"Chandravalli": "Chandravalli Archaeological Site, Chitradurga, Karnataka",
"Vani Vilas Sagar Dam": "Vani Vilas Sagar Dam, Hiriyur, Karnataka",
"Jogimatti": "Jogimatti Wildlife Sanctuary, Chitradurga, Karnataka",
"Nayakanahatti Temple": "Nayakanahatti Temple, Chitradurga, Karnataka",
"Hidimbeshwara Temple": "Hidimbeshwara Temple, Chitradurga Fort, Karnataka",
"Molakalmuru": "Molakalmuru, Chitradurga, Karnataka",
"Brahmagiri": "Brahmagiri Archaeological Site, Karnataka",
// Tumakuru
"Madhugiri Fort": "Madhugiri Fort, Tumakuru, Karnataka",
"Devarayanadurga": "Devarayanadurga Hills, Tumakuru, Karnataka",
"Mandaragiri Hill": "Mandaragiri Hill (Basadi Betta), Karnataka",
"Siddaganga Math": "Siddaganga Math, Tumakuru, Karnataka",
"Namada Chilume": "Namada Chilume, Devarayanadurga, Karnataka",
"Goravanahalli Temple": "Goravanahalli Mahalakshmi Temple, Tumakuru, Karnataka",
"Jayamangali Blackbuck Reserve": "Jayamangali Blackbuck Reserve, Tumakuru, Karnataka",
"Siddara Betta": "Siddara Betta, Tumakuru, Karnataka",
"Markonahalli Dam": "Markonahalli Dam, Tumakuru, Karnataka",
"Chennakeshava Temple Turuvekere": "Chennakeshava Temple, Turuvekere, Karnataka",
// Ramanagara
"Ramadevara Betta": "Ramadevara Betta Vulture Sanctuary, Ramanagara, Karnataka",
"Mekedatu": "Mekedatu, Ramanagara, Karnataka",
"Savandurga Hills": "Savandurga Hills, Karnataka",
"Janapada Loka": "Janapada Loka, Ramanagara, Karnataka",
"Kanva Reservoir": "Kanva Reservoir, Ramanagara, Karnataka",
"SRS Hills": "Sri Revana Siddeshwara Betta, Ramanagara, Karnataka",
// Kolar
"Kotilingeshwara Temple": "Kotilingeshwara Temple, Kammasandra, Karnataka",
"Antharagange": "Antharagange Hills, Kolar, Karnataka",
"Kurudumale Ganesha Temple": "Kurudumale Ganesha Temple, Karnataka",
"Avani Betta": "Avani Hills, Kolar, Karnataka",
"Kolaramma Temple": "Kolaramma Temple, Kolar, Karnataka",
"Someshwara Temple": "Someshwara Temple, Kolar, Karnataka",
"Bangaru Tirupati": "Bangaru Tirupati Temple, Guttahalli, Karnataka",
"Kolar Gold Fields": "Kolar Gold Fields, Karnataka",
"Bethamangala Lake": "Bethamangala Lake, Karnataka",
"Markandeya Hills": "Markandeya Hills, Kolar, Karnataka",
// Chikkaballapur
"Nandi Hills": "Nandi Hills, Karnataka",
"Adiyogi Shiva Statue": "Adiyogi Isha Foundation, Chikkaballapur, Karnataka",
"Skandagiri": "Skandagiri Hills, Karnataka",
"Bhoga Nandeeshwara Temple": "Bhoga Nandeeshwara Temple, Nandi, Karnataka",
"Avalabetta": "Avalabetta Hilltop, Chikkaballapur, Karnataka",
"Gudibande Fort": "Gudibande Fort, Karnataka",
"Muddenahalli": "Muddenahalli, Chikkaballapur, Karnataka",
"Kaivara": "Kaivara, Chikkaballapur, Karnataka",
"Makalidurga": "Makalidurga Hill Fort, Karnataka",
"Rangasthala": "Rangasthala Temple, Karnataka",
// Bengaluru Urban
"Lalbagh Botanical Garden": "Lalbagh Botanical Garden, Bengaluru, Karnataka",
"Bannerghatta National Park": "Bannerghatta National Park, Bengaluru, Karnataka",
"Bangalore Palace": "Bangalore Palace, Bengaluru, Karnataka",
"Tipu Sultan Palace": "Tipu Sultan's Summer Palace, Bengaluru, Karnataka",
"Vidhana Soudha": "Vidhana Soudha, Bengaluru, Karnataka",
"Attara Kacheri": "Attara Kacheri, Bengaluru, Karnataka",
"ISKCON Temple Rajajinagar": "ISKCON Temple, Rajajinagar, Bengaluru, Karnataka",
"Bull Temple": "Dodda Basavana Gudi (Bull Temple), Bengaluru, Karnataka",
"Halasuru Someshwara Temple": "Halasuru Someshwara Temple, Bengaluru, Karnataka",
"Dodda Alada Mara": "Dodda Alada Mara, Bengaluru, Karnataka",
"Bugle Rock Park": "Bugle Rock Park, Bengaluru, Karnataka",
"Visvesvaraya Museum": "Visvesvaraya Industrial & Technological Museum, Bengaluru",
"Chitrakala Parishath": "Karnataka Chitrakala Parishath, Bengaluru",
"MG Road": "MG Road, Bengaluru, Karnataka",
"Commercial Street": "Commercial Street, Bengaluru, Karnataka",
"VV Puram Food Street": "VV Puram Food Street, Bengaluru, Karnataka",
"Wonderla Park": "Wonderla Amusement Park, Bengaluru, Karnataka",
// Bengaluru Rural
"Devanahalli Fort": "Devanahalli Fort, Karnataka",
"Avati Betta": "Avati Betta, Bengaluru Rural, Karnataka",
"Vrukshodyana Tree Park": "Vrukshodyana Tree Park, Bengaluru Rural, Karnataka",
"Venugopalaswamy Temple": "Venugopalaswamy Temple, Devanahalli, Karnataka",
"Makalidurga": "Makalidurga Hill Fort, Karnataka",
"Ghati Subramanya Temple": "Ghati Subramanya Temple, Doddaballapur, Karnataka",
"Kundana Betta": "Kundana Betta, Bengaluru Rural, Karnataka",
"Shivagange": "Shivagange Betta, Karnataka",
"Chikka Madhure Shani Temple": "Chikka Madhure Shani Mahatma Temple, Karnataka",
"Hoskote Lake": "Hoskote Lake, Karnataka"
};

  let mapContainer = document.getElementById('map-container');
  if (!mapContainer) return;

  if (placesMap[place]) {
    mapContainer.innerHTML = `
      <div class="map-header">
        <p class="map-instruction">Explore the map below. Click the "Close Map" Hide the map.</p>
       
        <button class="close-map-btn" onclick="closeMap()">Close Map</button>
      </div>
      <h3>Map for ${place}</h3>
      <iframe
        src="https://www.google.com/maps?q=${encodeURIComponent(placesMap[place])}&output=embed"
        loading="lazy"
        allowfullscreen
      ></iframe>
    `;
  } else {
    mapContainer.innerHTML = `<p>Map not available for ${place}.</p>`;
  }
}

// Function to close the map
function closeMap() {
  let mapContainer = document.getElementById('map-container');
  if (mapContainer) {
    mapContainer.innerHTML = '';
  }
}

// Tourist Places Database with Categories
const allTouristPlaces = {
  "Hampi": { category: "Historical", district: "Ballari", description: "UNESCO World Heritage Site with ancient temples, ruins, and monuments from the Vijayanagara Empire" },
  "Mysore Palace": { category: "Historical", district: "Mysuru", description: "Majestic royal palace showcasing Indo-Saracenic architecture, home to the royal family of Mysore" },
  "Belur Temple": { category: "Historical", district: "Hassan", description: "Beautifully carved Hoysala architecture temple with intricate sculptures and religious significance" },
  "Halebidu": { category: "Historical", district: "Hassan", description: "Ancient Hoysala temple complex featuring detailed stone carvings and historical monuments" },
  "Badami Caves": { category: "Historical", district: "Bagalkot", description: "Rock-cut caves from 6th century with magnificent carvings and intricate sculptures" },
  "Bidar Fort": { category: "Historical", district: "Bidar", description: "Historic fort with ancient architecture and beautiful courtyards showcasing Mughal influence" },
  "Gol Gumbaz": { category: "Historical", district: "Vijayapura", description: "Iconic mausoleum with the second largest dome in the world, architectural marvel" },
  
  "Jog Falls": { category: "Nature", district: "Uttara Kannada", description: "Spectacular waterfall cascading from Western Ghats, one of India's highest waterfalls" },
  "Coorg": { category: "Nature", district: "Kodagu", description: "Misty hill station surrounded by coffee plantations and dense forests, perfect for trekking" },
  "Mullayanagiri": { category: "Nature", district: "Chikkamagaluru", description: "Highest peak in Karnataka with panoramic views, ideal for hiking and adventure" },
  "Bandipur National Park": { category: "Wildlife", district: "Chamarajanagar", description: "Pristine national park known for tiger reserves, elephants, and diverse wildlife" },
  "Daroji Sloth Bear Sanctuary": { category: "Wildlife", district: "Ballari", description: "Unique sanctuary dedicated to sloth bear conservation with guided safari experiences" },
  "Ranganathittu Bird Sanctuary": { category: "Wildlife", district: "Mysuru", description: "Island sanctuary home to migratory birds, perfect for bird watching enthusiasts" },
  
  "Gokarna": { category: "Beaches", district: "Uttara Kannada", description: "Serene beach town with golden shores, temple, and peaceful atmosphere ideal for relaxation" },
  "Panambur Beach": { category: "Beaches", district: "Dakshina Kannada", description: "Popular beach near Mangalore perfect for swimming, water sports, and sunset views" },
  "Malpe Beach": { category: "Beaches", district: "Udupi", description: "Beautiful beach with nearby islands, temples, and opportunities for water activities" },
  "Maravanthe Beach": { category: "Beaches", district: "Udupi", description: "Secluded beach surrounded by backwaters, temples, and lush green landscapes" },
  
  "Udupi Krishna Temple": { category: "Pilgrimage", district: "Udupi", description: "Ancient temple dedicated to Lord Krishna, important pilgrimage site with intricate architecture" },
  "Shravanabelagola": { category: "Pilgrimage", district: "Hassan", description: "Jain pilgrimage center with 57-foot tall Bahubali statue and ancient monuments" },
  "Dargah of Khwaja Bande Nawaz": { category: "Pilgrimage", district: "Kalaburagi", description: "Important Sufi pilgrimage site attracting devotees from around the world" },
  "Murudeshwar Temple": { category: "Pilgrimage", district: "Uttara Kannada", description: "Clifftop temple with stunning sea views and 249-foot tall statue of Lord Shiva" }
};

// Real, freely-licensed photos (Wikimedia Commons) — 4 per place.
// Built from Special:FilePath, which redirects straight to the original image file.
function wikiImg(filename) {
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(filename);
}

const placeImages = {
  "Hampi": ["Virupaksha_Temple,Hampi.JPG", "1_Virupaksha_temple_Gopuram_Hampi_Vijayanagar_India.jpg", "Colors_Virupaksha_Temple,_Hampi.JPG", "Virupaksha_temple_main_Rajagopuram,_Hampi.JPG"],
  "Mysore Palace": ["Mysore_Palace_Mysore.jpg", "Magnificient_Majestic_Mysore_Palace.JPG", "Mysore_palace_inside_picture.jpg", "Mysore_Palace_-_Night_View.JPG"],
  "Belur Temple": ["ChennaKeshava_Temple,_Belur.JPG", "Chennakeshava_temple_Belur_60.jpg", "Chennakeshava_Temple_at_Belur.jpg", "Belur_Chennakesava_Temple.JPG"],
  "Halebidu": ["Hoysaleswara_temple,_helebid,_karnataka.JPG", "Halebidu_Temple_Inscriptions-1.jpg", "1150_CE_Hoysaleswara_temple_Halebidu_Karnataka,_Dancing_Saraswati.jpg", "Varaha_avatar_at_the_Hoysaleswara_Temple_at_Halebidu.png"],
  "Badami Caves": ["The_Badami_cave_temples_in_Karnataka_(3).jpg", "The_Badami_Caves.jpg", "Cave_Temple_3,_Badami.JPG", "BadamiCaves87.JPG"],
  "Bidar Fort": ["Bidar_Fort_(outside_view).jpg", "Entrance_to_the_Bidar_Fort.JPG", "Interior_of_Bidar_fort.jpg", "Bidar_Fort_Garden.JPG"],
  "Gol Gumbaz": ["Gol_Gumbaz_-6,_Bijapur,_Karnataka.jpg", "Gol_Gumbaz,_Bijapur,_Karnataka,_India.JPG", "Minar,_Gol_Gumbaz,_Bijapur,_Karnataka_-_2.jpg", "Bijapur_gol_ghumat.jpg"],
  "Jog Falls": ["Jog_Falls,_Karnataka,_India.jpg", "Jog_Falls,_Shimoga_District,_Karnataka.jpg", "View_of_Jog_falls.JPG", "Jog_Falls_2.JPG"],
  "Coorg": ["India-karnataka-coorg-kodagu1.JPG", "Western_Ghats_Coorg.jpg", "View_from_Raja_seat_coorg.jpg", "A_scene_see_from_Irupu_Falls,_Kodagu,_Karnataka,_India.jpg"],
  "Mullayanagiri": ["The_otherside_of_the_peak.jpg", "View_From_Mullayanagiri.JPG", "Mulianagiri.JPG", "Way_to_Mullayyanagiri.jpg"],
  "Bandipur National Park": ["Bandipur_Tiger_Reserve,_Karnataka_DSC00733.JPG", "Bandipur_Tiger_Reserve_-_panoramio_(2).jpg", "Bandipur_National_Park,_Karnataka,_Bison.jpg", "Bandipur_National_Forest.jpg"],
  "Daroji Sloth Bear Sanctuary": ["Sanctuary_gate_(1).jpg", "Indian_Sloth_Bear.jpg", "MelursusUrsinusFemaleCub.jpg", "Gudekote_sloth_bear_sanctuary_01.jpg"],
  "Ranganathittu Bird Sanctuary": ["A_view_of_Ranganthittu_bird_sanctuary.jpg", "Black-Headed_Ibis_Ranganathittu.jpg", "Entrance_to_Ranganathittu_Bird_Sanctuary_(13451265464).jpg", "Boats_Pelicans_Islands_Kaveri_Ranganathittu_Jan24_A7C_09122.jpg"],
  "Gokarna": ["Om_beach_Gokarna.JPG", "Kudle_beach_gokarna.jpg", "Gokarna_Beach.jpg", "Gokarna_main_beach,_February,_2018.jpg"],
  "Panambur Beach": ["Panambur_Beach.jpg", "Wind_controlled_Toy_From_Panambur_Beach.jpg", "Panambur_Beach_Mangalore.jpg", "Beach_near_Mangalore.jpg"],
  "Malpe Beach": ["St._Mary's_Islands,_Malpe_beach,_Karnataka_04.jpg", "St._Mary's_island_10.jpg", "Beautiful_Sunset_St._Mary's_Island_Udupi.jpg", "Beautiful_view_at_St_Mary's_island.jpg"],
  "Maravanthe Beach": ["Maravanthe_Beach.jpg", "Maravanthe_beach_road.jpg", "Saurpanika_river_Arabian_Sea_Kundapur.jpg", "Murdeswara_Beach.JPG"],
  "Udupi Krishna Temple": ["Shree_Krishna_Temple_Udipi_view_1.JPG", "Shri_krishna_matha_udupi.jpg", "Udipi_Shrikrishna_Temple.jpg", "Krishna_Math_Gopura_Udupi.JPG"],
  "Shravanabelagola": ["Gomateshwara_Shravanabelagola.JPG", "Shravanabelagola_Bahubali_wideframe.jpg", "The_Gommateshwara_Statue,_Shravanabelagola_01.jpg", "Gommateshwara_statue_at_Shravanbelagola.JPG"],
  "Dargah of Khwaja Bande Nawaz": ["Main_Shrine,_Hazrath_Khwaja_Bande_Nawaz,_Gulbarga.jpg", "Dargah_of_Banda_Nawaz,_Gulbarga..jpg", "Dargah_of_Hazrat_Khwaja_Band_Nawaz_Syed_Mohammed_Gesu_Darz_2012-09-14_10-40-53.jpg", "Gulbarga-Dargah-entrance.JPG"],
  "Murudeshwar Temple": ["Giant_Shiva_Statue,_Murudeshwar.jpg", "Lord_Shiva_statue_at_Murudeshwara.jpg", "Murudeswaram.JPG", "Sree_Murudeswara_Temple_05.JPG"]
};

// Favorites storage
let favorites = JSON.parse(localStorage.getItem('karnatakaFavorites')) || [];

// Show Tourist Places Page
function showTouristPlacesPage() {
  const categories = ["All", "Historical", "Nature", "Beaches", "Wildlife", "Pilgrimage"];
  
  let html = `
    <div class="tourist-places-page">
      <!-- Heading Section -->
      <div class="places-heading">
        <h1>🌍 Explore Tourist Places in Karnataka</h1>
        <p class="places-intro">Karnataka offers a perfect blend of heritage, nature, beaches, wildlife, and spiritual destinations. Discover magnificent temples, scenic waterfalls, pristine beaches, and thrilling wildlife experiences across four distinct regions.</p>
      </div>

      <!-- Category Filter Section -->
      <div class="category-section">
        <h2>Explore by Category</h2>
        <div class="category-filters">
  `;

  categories.forEach(cat => {
    html += `<button class="category-btn" onclick="filterTouristPlaces('${cat}')">${getCategoryEmoji(cat)} ${cat}</button>`;
  });

  html += `
        </div>
      </div>

      <!-- Featured Places Section -->
      <div class="featured-section">
        <h2>✨ Featured Attractions</h2>
        <p class="featured-intro">Don't miss these iconic destinations that define Karnataka's tourism experience:</p>
        <ul class="featured-list">
          <li><strong>Hampi</strong> - UNESCO World Heritage Site with ancient temples and ruins</li>
          <li><strong>Mysore Palace</strong> - Royal heritage and spectacular Indo-Saracenic architecture</li>
          <li><strong>Coorg</strong> - Misty hill station with coffee plantations and adventure activities</li>
          <li><strong>Gokarna</strong> - Serene beach destination with spiritual ambiance</li>
          <li><strong>Bandipur National Park</strong> - Wildlife sanctuary with tiger reserves</li>
        </ul>
      </div>

      <!-- Instructions Section -->
      <div class="instructions-section">
        <h2>📖 How to Use This Page</h2>
        <div class="instructions-grid">
          <div class="instruction-card">
            <span class="instruction-icon">1️⃣</span>
            <h3>Browse Places</h3>
            <p>Use category filters to explore specific types of attractions</p>
          </div>
          <div class="instruction-card">
            <span class="instruction-icon">2️⃣</span>
            <h3>Add to Favorites</h3>
            <p>Click the heart icon to save your favorite places</p>
          </div>
          <div class="instruction-card">
            <span class="instruction-icon">3️⃣</span>
            <h3>View on Map</h3>
            <p>Use "View Map" button to see exact location details</p>
          </div>
          <div class="instruction-card">
            <span class="instruction-icon">4️⃣</span>
            <h3>Plan Your Trip</h3>
            <p>Check Favorites to organize your Karnataka itinerary</p>
          </div>
        </div>
      </div>

      <!-- Places Display Section -->
      <div class="places-display-section">
        <h2>All Tourist Places</h2>
        <div id="places-grid" class="places-grid">
  `;

  // Display all places initially
  Object.entries(allTouristPlaces).forEach(([place, details]) => {
    html += createPlaceCard(place, details);
  });

  html += `
        </div>
      </div>

      <button class="back-btn" onclick="showHome()">Back to Home</button>
    </div>
  `;

  content.innerHTML = html;
  scrollToTop();
}

// Create Place Card
function createPlaceCard(place, details) {
  const isFavorited = favorites.includes(place);
  const heartClass = isFavorited ? 'heart-filled' : 'heart-empty';
  const heartIcon = isFavorited ? '❤️' : '🤍';
  const images = placeImages[place] || [];

  const galleryHtml = images.length ? `
    <div class="card-gallery">
      ${images.map((file, i) => `<img class="gallery-img" style="animation-delay:${i * 4}s" src="${wikiImg(file)}" alt="${place} photo ${i + 1}" loading="lazy">`).join('')}
      <span class="gallery-caption">${getCategoryEmoji(details.category)} ${place} · ${details.district}</span>
    </div>
  ` : '';

  return `
    <div class="place-card">
      ${galleryHtml}
      <div class="card-header">
        <h3>${place}</h3>
        <button class="favorite-btn ${heartClass}" onclick="toggleFavorite('${place}')" title="Add to favorites">${heartIcon}</button>
      </div>
      <div class="card-category">
        <span class="category-tag">${getCategoryEmoji(details.category)} ${details.category}</span>
        <span class="district-tag">📍 ${details.district}</span>
      </div>
      <p class="card-description">${details.description}</p>
      <div class="card-actions">
        <button class="action-btn map-btn" onclick="showPlaceDetailsMap('${place}', '${details.district}')">🗺️ View Map</button>
        <button class="action-btn explore-btn" onclick="showPlaces('${details.district}')">🔍 Explore More</button>
      </div>
    </div>
  `;
}

// Get Category Emoji
function getCategoryEmoji(category) {
  const emojis = {
    "All": "🌟",
    "Historical": "🏛️",
    "Nature": "🌄",
    "Beaches": "🏖️",
    "Wildlife": "🐾",
    "Pilgrimage": "🛕"
  };
  return emojis[category] || "🌟";
}

// Filter Tourist Places
function filterTouristPlaces(category) {
  const placesGrid = document.getElementById('places-grid');
  let filtered = {};

  if (category === 'All') {
    filtered = allTouristPlaces;
  } else {
    Object.entries(allTouristPlaces).forEach(([place, details]) => {
      if (details.category === category) {
        filtered[place] = details;
      }
    });
  }

  placesGrid.innerHTML = '';
  Object.entries(filtered).forEach(([place, details]) => {
    placesGrid.innerHTML += createPlaceCard(place, details);
  });
}

// Toggle Favorite
function toggleFavorite(place) {
  if (favorites.includes(place)) {
    favorites = favorites.filter(fav => fav !== place);
  } else {
    favorites.push(place);
  }
  localStorage.setItem('karnatakaFavorites', JSON.stringify(favorites));
  showTouristPlacesPage(); // Refresh the page
}

// Show Favorites
function showFavorites() {
  if (favorites.length === 0) {
    content.innerHTML = `
      <div class="favorites-page">
        <h2>❤️ My Favorites</h2>
        <p class="no-favorites">You haven't added any favorites yet! Explore tourist places and click the heart icon to add them here.</p>
        <button class="cta-btn" onclick="showTouristPlacesPage()">Browse Tourist Places</button>
        <button class="back-btn" onclick="showHome()">Back to Home</button>
      </div>
    `;
    scrollToTop();
    return;
  }

  let html = `
    <div class="favorites-page">
      <h2>❤️ My Favorites (${favorites.length})</h2>
      <p class="favorites-intro">Your curated list of favorite Karnataka tourist destinations</p>
      <div class="favorites-grid">
  `;

  favorites.forEach(place => {
    const details = allTouristPlaces[place];
    if (details) {
      html += createPlaceCard(place, details);
    }
  });

  html += `
      </div>
      <button class="cta-btn" onclick="showTouristPlacesPage()">Browse More Places</button>
      <button class="back-btn" onclick="showHome()">Back to Home</button>
    </div>
  `;

  content.innerHTML = html;
  scrollToTop();
}

// Show Place Details on Map
function showPlaceDetailsMap(place, district) {
  const placesMap = {
    "Hampi": "Hampi, Ballari",
    "Mysore Palace": "Mysore Palace, Mysuru",
    "Belur Temple": "Belur, Hassan",
    "Halebidu": "Halebidu, Hassan",
    "Badami Caves": "Badami Caves, Bagalkot",
    "Bidar Fort": "Bidar Fort, Bidar",
    "Gol Gumbaz": "Gol Gumbaz, Vijayapura",
    "Jog Falls": "Jog Falls, Uttara Kannada",
    "Coorg": "Coorg, Kodagu",
    "Mullayanagiri": "Mullayanagiri, Chikkamagaluru",
    "Bandipur National Park": "Bandipur National Park, Chamarajanagar",
    "Daroji Sloth Bear Sanctuary": "Daroji Sloth Bear Sanctuary, Ballari",
    "Ranganathittu Bird Sanctuary": "Ranganathittu Bird Sanctuary, Mysuru",
    "Gokarna": "Gokarna, Uttara Kannada",
    "Panambur Beach": "Panambur Beach, Mangalore",
    "Malpe Beach": "Malpe Beach, Udupi",
    "Maravanthe Beach": "Maravanthe Beach, Udupi",
    "Udupi Krishna Temple": "Krishna Temple, Udupi",
    "Shravanabelagola": "Shravanabelagola, Hassan",
    "Dargah of Khwaja Bande Nawaz": "Dargah Hazrat Khwaja Bande Nawaz, Kalaburagi",
    "Murudeshwar Temple": "Murudeshwar Temple, Uttara Kannada"
  };

  let mapContainer = document.getElementById('place-map-container');
  if (!mapContainer) {
    mapContainer = document.createElement('div');
    mapContainer.id = 'place-map-container';
    mapContainer.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: flex; justify-content: center; align-items: center; z-index: 1000;';
    document.body.appendChild(mapContainer);
  }

  if (placesMap[place]) {
    mapContainer.innerHTML = `
      <div style="background: white; border-radius: 15px; padding: 20px; max-width: 800px; width: 90%; max-height: 90vh; overflow-y: auto;">
        <h2>${place}</h2>
        <button onclick="closePlaceMap()" style="float: right; background: #FF5722; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Close</button>
        <div style="clear: both;"></div>
        <iframe width="100%" height="500" style="border: none; border-radius: 10px; margin-top: 10px;"
          src="https://www.google.com/maps?q=${encodeURIComponent(placesMap[place])}&output=embed"
          loading="lazy"
          allowfullscreen>
        </iframe>
        <p style="margin-top: 15px; color: #666;">Located in: ${district}</p>
      </div>
    `;
  } else {
    mapContainer.innerHTML = `
      <div style="background: white; border-radius: 15px; padding: 20px; text-align: center;">
        <h2>Map Not Available</h2>
        <p>Map data for ${place} is currently unavailable.</p>
        <button onclick="closePlaceMap()" style="background: #FF5722; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 15px;">Close</button>
      </div>
    `;
  }
}

// Close Place Map
function closePlaceMap() {
  const mapContainer = document.getElementById('place-map-container');
  if (mapContainer) {
    mapContainer.remove();
  }
}

// Show Contact Page
function showContact() {
  content.innerHTML = `
    <div class="contact-page">
      <!-- Heading Section -->
      <div class="contact-heading">
        <h1>📞 Contact Us</h1>
        <p class="contact-intro">We'd love to hear from you! Share your feedback, suggestions, or any queries about exploring Karnataka's beautiful destinations.</p>
      </div>

      <!-- Contact Information Section -->
      <div class="contact-info-section">
        <h2>Get In Touch</h2>
        <div class="contact-info-grid">
          <div class="contact-info-card">
            <span class="contact-icon">📧</span>
            <h3>Email</h3>
            <p>mropkarthik25@gmail.com</p>
          </div>
          <div class="contact-info-card">
            <span class="contact-icon">📞</span>
            <h3>Phone</h3>
            <p>+91 7349385064</p>
          
          </div>
          <div class="contact-info-card">
            <span class="contact-icon">📍</span>
            <h3>Location</h3>
            <p> Karnataka Tourist Place </p>
            <p>Kuknoor, Koppal, Karnataka</p> 
          </div>
        </div>
      </div>

      <!-- Contact Form Section -->
      <div class="contact-form-section">
        <h2>Send us a Message</h2>
        <form id="contactForm" class="contact-form" novalidate>
          <div class="form-group">
            <label for="name">Name *</label>
            <input type="text" id="name" name="name" required placeholder="Enter your full name">
            <span class="field-error" id="nameError"></span>
          </div>

          <div class="form-group">
            <label for="email">Email *</label>
            <input type="email" id="email" name="email" required placeholder="Enter your email address">
            <span class="field-error" id="emailError"></span>
          </div>

          <div class="form-group">
            <label for="message">Message *</label>
            <textarea id="message" name="message" required placeholder="Share your feedback, suggestions, or queries..." rows="5"></textarea>
            <span class="field-error" id="messageError"></span>
          </div>

          <button type="submit" class="submit-btn">Send Message</button>
        </form>

        <div id="formMessage" class="form-message" style="display: none;"></div>
      </div>
          
      </div>

      <!-- Rating Section -->
      <div class="rating-section">
        <h2>Rate Your Karnataka Experience</h2>
        <p>How would you rate our Karnataka Tourism Explorer? Your feedback helps us improve the experience.</p>
        
        <!-- Stars Container -->
        <div class="rating-container">
          <div class="rating-stars" id="ratingStars">
            <button class="star-btn" data-rating="1" aria-label="1 star">★</button>
            <button class="star-btn" data-rating="2" aria-label="2 stars">★</button>
            <button class="star-btn" data-rating="3" aria-label="3 stars">★</button>
            <button class="star-btn" data-rating="4" aria-label="4 stars">★</button>
            <button class="star-btn" data-rating="5" aria-label="5 stars">★</button>
          </div>
          <div class="rating-display">
            <span id="ratingValue" class="rating-value">0</span>
            <span id="emojiReaction" class="emoji-reaction"></span>
          </div>
        </div>

        <!-- Dynamic Message -->
        <div id="ratingMessage" class="rating-message" style="display: none;"></div>

        <!-- Feedback Section (Always Visible) -->
        <div id="feedbackSection" class="feedback-section">
          <textarea id="feedbackText" class="feedback-textarea" placeholder="Tell us more about your experience and feedback..."></textarea>
          <div class="feedback-buttons">
            <button id="submitFeedback" class="feedback-submit-btn">Submit Feedback</button>
            <button id="resetRating" class="reset-rating-btn">Reset Rating</button>
          </div>
          <div id="feedbackConfirm" class="feedback-confirm" style="display: none;"></div>
        </div>

        <p class="rating-note" id="ratingNote">Rate us and share your experience!</p>
      </div>

      <button class="back-btn" onclick="showHome()">Back to Home</button>
    </div>
  `;

  // Add form submission handler and rating star events
  setTimeout(() => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', handleContactForm);

      // Live validation: clear/re-check a field's error as the user types or leaves it
      ['name', 'email', 'message'].forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
          field.addEventListener('blur', () => validateField(fieldId));
          field.addEventListener('input', () => {
            if (field.classList.contains('input-error')) validateField(fieldId);
          });
        }
      });
    }

    // Initialize advanced rating system
    initializeAdvancedRatingSystem();
  }, 100);

  scrollToTop();
}

// Validate a single contact-form field and show/hide its inline error message.
// Returns true if the field is valid.
function validateField(fieldId) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(fieldId + 'Error');
  if (!field || !errorEl) return true;

  const value = field.value.trim();
  let errorText = '';

  if (fieldId === 'name') {
    if (!value) errorText = 'Please enter your name.';
    else if (value.length < 2) errorText = 'Name must be at least 2 characters.';
  } else if (fieldId === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) errorText = 'Please enter your email address.';
    else if (!emailRegex.test(value)) errorText = 'Please enter a valid email address.';
  } else if (fieldId === 'message') {
    if (!value) errorText = 'Please enter a message.';
    else if (value.length < 5) errorText = 'Message is too short — tell us a bit more.';
  }

  if (errorText) {
    field.classList.add('input-error');
    errorEl.textContent = errorText;
    errorEl.style.display = 'block';
    return false;
  } else {
    field.classList.remove('input-error');
    errorEl.textContent = '';
    errorEl.style.display = 'none';
    return true;
  }
}

// Handle Contact Form Submission
async function handleContactForm(event) {
  event.preventDefault();

  const form = event.target;

  // Validate every field and show inline errors; focus the first invalid one.
  const fieldIds = ['name', 'email', 'message'];
  const results = fieldIds.map(id => validateField(id));
  const allValid = results.every(Boolean);

  if (!allValid) {
    const firstInvalid = fieldIds[results.findIndex(r => !r)];
    document.getElementById(firstInvalid).focus();
    showFormMessage('Please fix the highlighted fields below.', 'error');
    return;
  }

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Show loading state
  const submitBtn = form.querySelector('.submit-btn');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  try {
    // Send data to backend using fetch API
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, message })
    });

    let result;
    try {
      result = await response.json();
    } catch (parseError) {
      // Server responded but not with JSON (e.g. a proxy error page)
      showFormMessage('Something went wrong on the server. Please try again in a moment.', 'error');
      return;
    }

    if (response.ok && result.success) {
      const storedNote = result.storage === 'local'
        ? " (Our database is briefly offline, so it's saved locally and will sync automatically.)"
        : '';
      showFormMessage((result.message || 'Message sent!') + storedNote, 'success');
      form.reset();
      fieldIds.forEach(id => {
        document.getElementById(id).classList.remove('input-error');
        const errorEl = document.getElementById(id + 'Error');
        if (errorEl) { errorEl.textContent = ''; errorEl.style.display = 'none'; }
      });
    } else {
      // Server understood the request but rejected it (validation, etc.)
      showFormMessage(result.message || 'Failed to send message. Please try again.', 'error');
    }

  } catch (error) {
    // This only fires for a genuine network failure (server unreachable, offline, etc.)
    // — not for expected error responses, since those are handled above.
    console.error('Error submitting form:', error);
    showFormMessage("Couldn't reach the server. If you're viewing this file directly in a browser, start it with \"npm start\" and open http://localhost:3000 instead — then try again.", 'error');
  } finally {
    // Reset button state
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
}

// Show Form Message
function showFormMessage(message, type) {
  const formMessage = document.getElementById('formMessage');
  if (formMessage) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';

    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 5000);
  }
}

// Update the rating stars UI
function updateRatingStars(rating) {
  const starButtons = document.querySelectorAll('.rating-stars .star-btn');
  starButtons.forEach((button, index) => {
    if (index < rating) {
      button.classList.add('selected');
      button.style.background = 'rgba(255, 215, 0, 0.95)';
      button.style.color = '#1f1f1f';
    } else {
      button.classList.remove('selected');
      button.style.background = 'rgba(255, 255, 255, 0.08)';
      button.style.color = '#ffd700';
    }
  });
}

// ===== ADVANCED RATING SYSTEM =====

// Initialize advanced rating system with all features
function initializeAdvancedRatingSystem() {
  const starButtons = document.querySelectorAll('#ratingStars .star-btn');
  const ratingMessage = document.getElementById('ratingMessage');
  const feedbackSection = document.getElementById('feedbackSection');
  const ratingValue = document.getElementById('ratingValue');
  const emojiReaction = document.getElementById('emojiReaction');
  const ratingNote = document.getElementById('ratingNote');
  let currentRating = 0;

  // Load saved rating from localStorage
  const savedRating = localStorage.getItem('karnatakaRating');
  if (savedRating) {
    currentRating = parseInt(savedRating);
    updateStarDisplay(starButtons, currentRating);
    ratingValue.textContent = currentRating;
    showRatingFeedback(currentRating, ratingMessage, emojiReaction);
  }

  // Feedback section is always visible now
  feedbackSection.style.display = 'block';

  // Add hover effect
  starButtons.forEach((button, index) => {
    button.addEventListener('mouseenter', () => {
      if (!localStorage.getItem('karnatakaRatingSubmitted')) {
        updateStarDisplay(starButtons, index + 1);
      }
    });
  });

  // Reset hover when mouse leaves
  document.getElementById('ratingStars').addEventListener('mouseleave', () => {
    if (!localStorage.getItem('karnatakaRatingSubmitted')) {
      updateStarDisplay(starButtons, currentRating);
    }
  });

  // Handle star click
  starButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const rating = parseInt(button.getAttribute('data-rating'));
      currentRating = rating;

      // Update display
      updateStarDisplay(starButtons, rating);
      ratingValue.textContent = rating;

      // Show emoji and message
      showRatingFeedback(rating, ratingMessage, emojiReaction);

      // Save to localStorage
      localStorage.setItem('karnatakaRating', rating);

      // Add animation
      animateStars(starButtons);
    });
  });

  // Handle feedback submission
  const submitBtn = document.getElementById('submitFeedback');
  const feedbackText = document.getElementById('feedbackText');
  const feedbackConfirm = document.getElementById('feedbackConfirm');
  const resetBtn = document.getElementById('resetRating');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const feedback = feedbackText.value.trim();

      // Require an actual star rating — typed feedback alone (or nothing at
      // all) is not enough to submit, so an empty/blank click can't go through.
      if (currentRating === 0) {
        feedbackConfirm.textContent = '⚠️ Please select a star rating before submitting.';
        feedbackConfirm.className = 'feedback-confirm feedback-confirm-error';
        feedbackConfirm.style.display = 'block';
        document.getElementById('ratingStars').scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => { feedbackConfirm.style.display = 'none'; }, 4000);
        return;
      }

      // Save feedback
      const feedbackData = {
        rating: currentRating,
        feedback: feedback,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('karnatakaRatingFeedback', JSON.stringify(feedbackData));

      // Show confirmation
      feedbackConfirm.textContent = '✅ Thank you for sharing your Karnataka experience!';
      feedbackConfirm.className = 'feedback-confirm feedback-confirm-success';
      feedbackConfirm.style.display = 'block';
      feedbackText.disabled = true;
      submitBtn.disabled = true;
      submitBtn.textContent = '✓ Submitted';

      // Mark as submitted
      localStorage.setItem('karnatakaRatingSubmitted', 'true');

      // Disable stars
      starButtons.forEach(btn => btn.disabled = true);

      // Hide after 5 seconds
      setTimeout(() => {
        feedbackConfirm.style.display = 'none';
      }, 5000);
    });
  }

  // Handle reset
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentRating = 0;
      localStorage.removeItem('karnatakaRating');
      localStorage.removeItem('karnatakaRatingSubmitted');
      localStorage.removeItem('karnatakaRatingFeedback');
      
      updateStarDisplay(starButtons, 0);
      ratingValue.textContent = '0';
      emojiReaction.textContent = '';
      ratingMessage.style.display = 'none';
      feedbackText.value = '';
      feedbackText.disabled = false;
      feedbackConfirm.style.display = 'none';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Feedback';
      starButtons.forEach(btn => btn.disabled = false);
    });
  }
}

// Update star display
function updateStarDisplay(starButtons, rating) {
  starButtons.forEach((button, index) => {
    if (index < rating) {
      button.classList.add('active');
      button.style.color = '#FFD700';
      button.style.transform = 'scale(1.1)';
    } else {
      button.classList.remove('active');
      button.style.color = '#ffd700';
      button.style.transform = 'scale(1)';
    }
  });
}

// Show rating feedback message and emoji
function showRatingFeedback(rating, messageEl, emojiEl) {
  let message = '';
  let emoji = '';

  if (rating === 0) {
    message = 'Thanks for sharing your experience!';
    emoji = '😊';
    messageEl.textContent = message;
  } else if (rating <= 2) {
    message = "We'll improve your experience.";
    emoji = '😞';
    messageEl.textContent = `Thanks for rating us ${rating} star${rating > 1 ? 's' : ''}! ${message}`;
  } else if (rating === 3) {
    message = "Thanks! We'll try to do better.";
    emoji = '😐';
    messageEl.textContent = `Thanks for rating us ${rating} stars! ${message}`;
  } else if (rating === 4) {
    message = "Glad you enjoyed Karnataka Tourism!";
    emoji = '😄';
    messageEl.textContent = `Thanks for rating us ${rating} stars! ${message}`;
  } else if (rating === 5) {
    message = "Glad you enjoyed Karnataka Tourism!";
    emoji = '😍';
    messageEl.textContent = `Thanks for rating us ${rating} stars! ${message}`;
  }

  messageEl.style.display = 'block';
  emojiEl.textContent = emoji;
}

// Animate stars when rated
function animateStars(starButtons) {
  starButtons.forEach((button) => {
    button.style.animation = 'none';
    setTimeout(() => {
      button.style.animation = 'starPulse 0.6s ease-in-out';
    }, 10);
  });
}

// Show Messages Page - Admin Panel to view all contact form submissions
async function showMessages() {
  content.innerHTML = `
    <div class="messages-page">
      <!-- Admin Panel Header -->
      <div class="admin-header">
        <h1>📬 User Feedback Messages</h1>
        <span class="admin-label">Admin Panel</span>
        <p class="messages-intro">View all contact form submissions from visitors</p>
      </div>

      <!-- Loading State -->
      <div id="messages-loading" class="loading-spinner" style="display: none;">
        <p>Loading messages...</p>
      </div>

      <!-- Messages Container -->
      <div id="messages-container" class="messages-container">
        <!-- Messages will be loaded here -->
      </div>

      <button class="back-btn" onclick="showHome()">Back to Home</button>
    </div>
  `;

  scrollToTop();

  // Fetch and display messages
  await fetchAndDisplayMessages();
}

// Fetch messages from the backend and display them
async function fetchAndDisplayMessages() {
  const loadingSpinner = document.getElementById('messages-loading');
  const messagesContainer = document.getElementById('messages-container');

  // Show loading state
  loadingSpinner.style.display = 'block';

  try {
    // Fetch messages from backend API
    const response = await fetch('/api/admin/messages');
    
    // Check if response is valid JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      loadingSpinner.style.display = 'none';
      messagesContainer.innerHTML = `
        <div class="error-message">
          <h3>⚠️ Server Configuration Error</h3>
          <p>The server returned invalid data. This usually means:</p>
          <ul style="text-align: left; display: inline-block; margin: 10px 0;">
            <li>❌ MongoDB is not running or not installed</li>
            <li>❌ Database connection failed</li>
            <li>❌ Server encountered an error</li>
          </ul>
          <p><strong>Solution:</strong></p>
          <ul style="text-align: left; display: inline-block; margin: 10px 0;">
            <li>✅ Install MongoDB Community Edition</li>
            <li>✅ Or use MongoDB Atlas (cloud): mongodb.com/cloud/atlas</li>
            <li>✅ Update connection string in server.js</li>
          </ul>
          <p style="font-size: 0.9rem; margin-top: 15px; color: #999;">Check browser console (F12) for more details</p>
        </div>
      `;
      return;
    }

    const result = await response.json();
    loadingSpinner.style.display = 'none';

    // Check if database is connected
    if (result.database && result.database.status === 'disconnected') {
      messagesContainer.innerHTML = `
        <div class="error-message">
          <h3>⚠️ Database Not Connected</h3>
          <p>MongoDB connection failed. The messages cannot be retrieved.</p>
          <p><strong>Steps to fix:</strong></p>
          <ol style="text-align: left; display: inline-block;">
            <li>Install MongoDB locally, OR</li>
            <li>Set up MongoDB Atlas (free cloud database)</li>
            <li>Update the connection string in server.js</li>
            <li>Restart the Node.js server</li>
          </ol>
          <p style="font-size: 0.9rem; margin-top: 15px;">
            📚 Guide: <a href="https://www.mongodb.com/docs/manual/installation/" target="_blank" style="color: #667eea;">MongoDB Installation</a> | 
            <a href="https://www.mongodb.com/cloud/atlas" target="_blank" style="color: #667eea;">MongoDB Atlas</a>
          </p>
        </div>
      `;
      return;
    }

    if (!response.ok || !result.success) {
      messagesContainer.innerHTML = `
        <div class="error-message">
          <h3>⚠️ Error Loading Messages</h3>
          <p>${result.message || 'Failed to load messages. Please try again later.'}</p>
        </div>
      `;
      return;
    }

    // Check if there are any messages
    if (!result.messages || result.messages.length === 0) {
      messagesContainer.innerHTML = `
        <div class="no-messages">
          <h3>📭 No Messages Available</h3>
          <p>No contact form submissions yet. When visitors send messages through the contact form, they will appear here.</p>
        </div>
      `;
      return;
    }

    // Display message count
    const countHeader = `
      <div class="messages-count">
        <p>Total Messages: <strong>${result.count || result.messages.length}</strong></p>
      </div>
    `;

    // Display all messages
    let messagesHTML = countHeader + '<div class="messages-list">';

    result.messages.forEach((msg, index) => {
      const formattedDate = new Date(msg.createdAt).toLocaleString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata'
      });

      messagesHTML += `
        <div class="message-card">
          <div class="message-header">
            <div class="message-info">
              <h3 class="message-name">${escapeHtml(msg.name)}</h3>
              <p class="message-email">📧 ${escapeHtml(msg.email)}</p>
            </div>
            <span class="message-number">#${index + 1}</span>
          </div>

          <div class="message-date">
            📅 ${formattedDate}
          </div>

          <div class="message-content">
            <p>${escapeHtml(msg.message)}</p>
          </div>

          <div class="message-actions">
            <button class="copy-btn" onclick="copyMessageToClipboard('${escapeHtml(msg.name)}', '${escapeHtml(msg.email)}', '${escapeHtml(msg.message)}')">📋 Copy</button>
            <button class="reply-btn" onclick="openReplyModal('${escapeHtml(msg.email)}', '${escapeHtml(msg.name)}')">✉️ Reply</button>
          </div>
        </div>
      `;
    });

    messagesHTML += '</div>';
    messagesContainer.innerHTML = messagesHTML;

  } catch (error) {
    console.error('Error fetching messages:', error);
    loadingSpinner.style.display = 'none';
    messagesContainer.innerHTML = `
      <div class="error-message">
        <h3>⚠️ Connection Error</h3>
        <p>Failed to connect to the server. This might happen if:</p>
        <ul style="text-align: left; display: inline-block; margin: 10px 0;">
          <li>❌ Node.js server is not running</li>
          <li>❌ Server is on a different port</li>
          <li>❌ Network connection issue</li>
        </ul>
        <p><strong>Error details:</strong> ${error.message}</p>
        <p style="font-size: 0.9rem; margin-top: 15px;">
          ✅ Make sure to run: <code style="background: #333; padding: 5px 10px; border-radius: 5px;">node server.js</code>
        </p>
      </div>
    `;
  }
}

// Helper function to escape HTML and prevent XSS attacks
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Copy message details to clipboard
function copyMessageToClipboard(name, email, message) {
  const text = `From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  navigator.clipboard.writeText(text).then(() => {
    alert('Message copied to clipboard!');
  }).catch(() => {
    alert('Failed to copy to clipboard');
  });
}

// Open reply modal (placeholder function)
function openReplyModal(email, name) {
  alert(`Reply feature:\nSend email to: ${email}\nFor: ${name}\n\n(This is a placeholder for the reply feature)`);
}