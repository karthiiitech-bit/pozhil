// API Client Service for POZHIL REST API

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Helper function for auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('pozhil_admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  async login(email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  async getMe() {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Impact Metrics
  async getImpactMetrics() {
    try {
      const res = await fetch(`${API_BASE_URL}/impact`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("API offline, returning fallback impact metrics");
    }
    return {
      metrics: [
        { id: 1, metric_key: 'trees_planted', label: 'Native Trees Planted', value_number: 124500, unit: '+', icon_name: 'Trees', description: 'Saplings nurtured in Tamil Nadu', is_verified: 1 },
        { id: 2, metric_key: 'water_bodies_restored', label: 'Water Bodies Restored', value_number: 42, unit: '', icon_name: 'Droplets', description: 'Traditional Ooranis and lakes desilted', is_verified: 1 },
        { id: 3, metric_key: 'volunteers_engaged', label: 'Volunteers Engaged', value_number: 8600, unit: '+', icon_name: 'Users', description: 'Community eco-warriors', is_verified: 1 },
        { id: 4, metric_key: 'awareness_programs', label: 'Awareness Workshops', value_number: 350, unit: '+', icon_name: 'BookOpen', description: 'School and farmer programs', is_verified: 1 },
        { id: 5, metric_key: 'waste_diverted', label: 'Plastic Waste Diverted', value_number: 68, unit: 'Tons', icon_name: 'Recycle', description: 'Recycled through eco-drives', is_verified: 1 },
        { id: 6, metric_key: 'districts_covered', label: 'Districts Covered', value_number: 18, unit: '', icon_name: 'MapPin', description: 'Counties in Tamil Nadu', is_verified: 1 }
      ]
    };
  },

  async updateImpactMetric(id, data) {
    const res = await fetch(`${API_BASE_URL}/impact/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Projects
  async getProjects(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE_URL}/projects${query ? '?' + query : ''}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("API offline, using mock project dataset");
    }
    return { projects: fallbackProjects };
  },

  async getProjectDetail(slugOrId) {
    try {
      const res = await fetch(`${API_BASE_URL}/projects/${slugOrId}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("API offline, using fallback project detail");
    }
    const found = fallbackProjects.find(p => p.slug === slugOrId || p.id === parseInt(slugOrId)) || fallbackProjects[0];
    return {
      project: found,
      updates: [
        { id: 101, update_title: 'Phase 2 Sapling Plantation Milestone Reached', update_date: '2024-08-15', content: 'Our field teams and local youth completed the second phase of planting 15,000 indigenous trees along the riverbank.', image_url: found.featured_image }
      ],
      gallery: [
        { id: 1, image_url: found.featured_image, caption: 'Field activity day', category: 'Field Work' },
        { id: 2, image_url: found.before_image, caption: 'Before site restoration', category: 'Before' },
        { id: 3, image_url: found.after_image, caption: 'After restoration status', category: 'After' }
      ],
      related: fallbackProjects.filter(p => p.id !== found.id).slice(0, 3)
    };
  },

  async createProject(data) {
    const res = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateProject(id, data) {
    const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteProject(id) {
    const res = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Stories
  async getStories(category = '') {
    try {
      const res = await fetch(`${API_BASE_URL}/stories${category ? '?category=' + category : ''}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("API offline, using mock stories");
    }
    return { stories: fallbackStories };
  },

  async getStoryDetail(slugOrId) {
    try {
      const res = await fetch(`${API_BASE_URL}/stories/${slugOrId}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("API offline");
    }
    const story = fallbackStories.find(s => s.slug === slugOrId || s.id === parseInt(slugOrId)) || fallbackStories[0];
    return { story, related: fallbackStories.filter(s => s.id !== story.id) };
  },

  // Events
  async getEvents() {
    try {
      const res = await fetch(`${API_BASE_URL}/events`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("API offline");
    }
    return { events: fallbackEvents };
  },

  async registerEvent(eventId, data) {
    const res = await fetch(`${API_BASE_URL}/events/${eventId}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Volunteer Submission
  async submitVolunteer(data) {
    const res = await fetch(`${API_BASE_URL}/volunteers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getVolunteersAdmin() {
    const res = await fetch(`${API_BASE_URL}/volunteers`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Membership Submission
  async submitMember(data) {
    const res = await fetch(`${API_BASE_URL}/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getMembersAdmin() {
    const res = await fetch(`${API_BASE_URL}/members`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Donations
  async submitDonation(data) {
    const res = await fetch(`${API_BASE_URL}/donations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getDonationsAdmin() {
    const res = await fetch(`${API_BASE_URL}/donations`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Contact
  async submitContact(data) {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getContactAdmin() {
    const res = await fetch(`${API_BASE_URL}/contact`, { headers: getAuthHeaders() });
    return res.json();
  },

  // CSR Enquiry
  async submitCSREnquiry(data) {
    const res = await fetch(`${API_BASE_URL}/csr-enquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getCSREnquiriesAdmin() {
    const res = await fetch(`${API_BASE_URL}/csr-enquiry`, { headers: getAuthHeaders() });
    return res.json();
  },

  // Gallery
  async getGallery(category = 'All') {
    try {
      const res = await fetch(`${API_BASE_URL}/gallery${category ? '?category=' + category : ''}`);
      if (res.ok) return await res.json();
    } catch (e) {}
    return { gallery: fallbackGallery };
  },

  // Admin Stats
  async getAdminStats() {
    const res = await fetch(`${API_BASE_URL}/admin/stats`, { headers: getAuthHeaders() });
    return res.json();
  }
};

// Fallback dataset for instant preview if backend is starting or offline
const fallbackProjects = [
  {
    id: 1,
    title: "Kaveri River Delta Miyawaki Forest & Eco-Belt",
    slug: "kaveri-delta-miyawaki-forest",
    category: "Tree Plantation & Afforestation",
    location: "Thanjavur & Nagapattinam Coastal Belt",
    district: "Thanjavur",
    latitude: 10.7870,
    longitude: 79.1378,
    status: "Ongoing",
    short_description: "Creating high-density native biodiverse Miyawaki forests along riverbanks to prevent soil erosion and enrich local bird species habitat.",
    problem: "Loss of native tree cover along Kaveri riverbanks led to severe topsoil erosion during seasonal monsoons and degradation of endemic bird nesting habitats.",
    approach: "Deploying the Miyawaki high-density planting technique with over 40 indigenous tree species including Neem, Jamun, Punnai, and Mahua.",
    impact_summary: "Restored 15 acres with 45,000 native trees, improving water retention and stabilizing vulnerable river bunds.",
    featured_image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
    before_image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
    after_image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=800",
    is_featured: 1,
    is_published: 1
  },
  {
    id: 2,
    title: "Pudukkottai Traditional Oorani & Wetland Restoration",
    slug: "pudukkottai-oorani-restoration",
    category: "Water Conservation",
    location: "Alangudi Block, Pudukkottai District",
    district: "Pudukkottai",
    latitude: 10.3833,
    longitude: 78.8000,
    status: "Completed",
    short_description: "Revitalizing traditional village rainwater harvesting ponds (Ooranis) and feeder channels to secure drinking water for 12 rural villages.",
    problem: "Silt accumulation, invasive weed growth, and choked inlet channels left ancestral village drinking water ponds dry for 8 months each year.",
    approach: "De-silting, strengthening bunds with vetiver grass, clearing 4 km of feeder channels, and forming women-led Water User Committees.",
    impact_summary: "Restored water storage capacity of 120,000 cubic meters across 8 Ooranis, raising surrounding groundwater levels by 3.5 meters.",
    featured_image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
    before_image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800",
    after_image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800",
    is_featured: 1,
    is_published: 1
  },
  {
    id: 3,
    title: "Nilgiris Shola Forest & Biodiversity Conservation Initiative",
    slug: "nilgiris-shola-forest-biodiversity",
    category: "Biodiversity",
    location: "Ooty & Kotagiri Biosphere Reserve",
    district: "Nilgiris",
    latitude: 11.4102,
    longitude: 76.6950,
    status: "Ongoing",
    short_description: "Protecting native high-altitude Shola-grassland ecosystems and eradicating invasive wattle species to preserve Nilgiri flora.",
    problem: "Invasive alien tree species were choking delicate high-altitude Shola forest streams and displacing endemic wildlife species.",
    approach: "Scientific eradication of invasive species followed by propagation and reintroduction of indigenous Shola tree saplings in specialized nurseries.",
    impact_summary: "Cultivated 12,000 Shola saplings and restored 25 hectares of sensitive high-altitude ecosystem.",
    featured_image: "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=1200",
    before_image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    after_image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
    is_featured: 1,
    is_published: 1
  },
  {
    id: 4,
    title: "Zero Plastic Coastal Villages & Ocean Cleanup Drive",
    slug: "zero-plastic-coastal-villages",
    category: "Waste Management",
    location: "Rameswaram Coastal Stretch",
    district: "Ramanathapuram",
    latitude: 9.2876,
    longitude: 79.3129,
    status: "Ongoing",
    short_description: "Mobilizing coastal fishing communities to collect marine plastic waste and build community recycling recovery hubs.",
    problem: "Accumulation of plastic waste along sensitive island coastlines threatened sea turtle nesting grounds and marine ecosystems.",
    approach: "Establishing community material recovery facilities, weekly shore cleanup drives, and distributing cloth bags to local fish markets.",
    impact_summary: "Diverted 32 tons of marine plastic waste; engaged 1,500 coastal households in household waste segregation.",
    featured_image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=1200",
    before_image: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80&w=800",
    after_image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800",
    is_featured: 0,
    is_published: 1
  },
  {
    id: 5,
    title: "Namma Gramam Organic Soil & Agroforestry Movement",
    slug: "namma-gramam-agroforestry",
    category: "Sustainable Agriculture",
    location: "Madurai Rural Panchayats",
    district: "Madurai",
    latitude: 9.9252,
    longitude: 78.1198,
    status: "Ongoing",
    short_description: "Training smallholder farmers in natural farming, bio-composting, multi-tier agroforestry, and traditional seed bank preservation.",
    problem: "Excessive reliance on synthetic fertilizers caused soil degradation, high cultivation costs, and falling agricultural returns.",
    approach: "Demonstration plots for Jeevamrutham preparation, planting high-value timber and fruit trees on farm borders, and seed distribution.",
    impact_summary: "Trained 450 small farmers across 800 acres in organic farming, reducing chemical input expenses by 40%.",
    featured_image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200",
    before_image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb1475a?auto=format&fit=crop&q=80&w=800",
    after_image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800",
    is_featured: 0,
    is_published: 1
  },
  {
    id: 6,
    title: "Pachai Palli Eco-Clubs & Environmental Education",
    slug: "pachai-palli-environmental-education",
    category: "Environmental Education",
    location: "Coimbatore Rural Government Schools",
    district: "Coimbatore",
    latitude: 11.0168,
    longitude: 76.9558,
    status: "Ongoing",
    short_description: "Establishing student-led Eco-Clubs, herbal gardens, rainwater harvesting models, and eco-training in schools.",
    problem: "Lack of experiential eco-education in rural schools left students disconnected from local environmental stewardship.",
    approach: "Interactive eco-workshops, setting up school compost pits and medicinal plant gardens, and tree adoption drives.",
    impact_summary: "Formed Eco-Clubs in 40 schools, empowering 6,000+ students as environmental guardians.",
    featured_image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1200",
    before_image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    after_image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800",
    is_featured: 0,
    is_published: 1
  }
];

const fallbackStories = [
  {
    id: 1,
    title: "How Village Women Restored a Dried Pond in Pudukkottai",
    slug: "women-led-pond-restoration-pudukkottai",
    category: "Community Impact",
    author: "POZHIL Field Team",
    published_date: "2024-08-20",
    short_description: "Driven by drought conditions, rural women united with POZHIL to de-silt an ancestral pond, securing clean water for 250 families.",
    content: "In Alangudi village of Pudukkottai, summers meant acute water scarcity. Wells would dry up by March, forcing local women to walk over 3 kilometers twice daily for potable water.\n\nWhen POZHIL initiated the Oorani Restoration project, local women took the lead. Over 45 village women formed a water management committee, mapped inlet channels, and volunteered alongside heavy equipment operators during de-silting.\n\nWith native vetiver grass planted along bunds to check erosion, monsoon rains filled the 10-foot deep pond. Today, the village water table has risen significantly, and 250 households enjoy year-round water access.",
    featured_image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 2,
    title: "Miyawaki Forests: Bringing Back Native Bird Species to Thanjavur",
    slug: "miyawaki-forests-native-birds-thanjavur",
    category: "Biodiversity",
    author: "Dr. K. Arul, Ecological Researcher",
    published_date: "2024-07-12",
    short_description: "Observational survey reveals a 300% increase in native avian species in POZHIL's 2-year-old Miyawaki urban forest sites.",
    content: "Dense multi-layered native planting provides food, roosting canopy, and nesting spots for bird species that had disappeared from urban surroundings.\n\nOur biodiversity team recorded 38 bird species including the Yellow-throated Bulbul, White-breasted Kingfisher, and Black-headed Oriole within the newly established Miyawaki plots in Thanjavur.\n\nThis confirms that scientific native afforestation yields rapid ecological dividends when local biodiversity is prioritized.",
    featured_image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 3,
    title: "Empowering School Students as Environmental Stewards",
    slug: "empowering-school-students-environmental-stewards",
    category: "Environmental Education",
    author: "S. Meenakshi, Green Educator",
    published_date: "2024-06-05",
    short_description: "Inside POZHIL's Pachai Palli initiative transforming rural government schools into self-sustaining eco-campuses.",
    content: "Environmental awareness works best when students see the results of their stewardship firsthand. Through school organic vegetable beds, rainwater collectors, and vermicomposting units, children learn sustainable living.\n\nOver 6,000 students have completed basic eco-stewardship workshops, leading to green school clubs in 40 institutions across Coimbatore and Tiruppur districts.",
    featured_image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1200"
  }
];

const fallbackEvents = [
  {
    id: 1,
    title: "Statewide Youth Eco-Summit & Tree Planting Drive",
    slug: "statewide-youth-eco-summit",
    category: "Awareness Campaign",
    event_date: "2024-10-15T09:00:00",
    location: "Anna University Campus & Adyar Eco Park, Chennai",
    district: "Chennai",
    description: "Interactive sessions on ecological restoration, youth climate leadership, and a 1,000 sapling planting drive in suburban habitats.",
    featured_image: "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=1200",
    max_participants: 250,
    status: "Upcoming"
  },
  {
    id: 2,
    title: "Community Water Harvesting & Lake Desilting Workshop",
    slug: "water-harvesting-lake-desilting-workshop",
    category: "Workshop & Field Action",
    event_date: "2024-11-02T08:30:00",
    location: "Community Hall, Tiruchirappalli",
    district: "Tiruchirappalli",
    description: "Hands-on workshop for farmers and panchayat leaders on traditional runoff management, bund stabilization, and groundwater recharge.",
    featured_image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
    max_participants: 150,
    status: "Upcoming"
  },
  {
    id: 3,
    title: "Plastic-Free Coastal Marine Protection Rally",
    slug: "plastic-free-coastal-rally",
    category: "Campaigns",
    event_date: "2024-11-20T07:00:00",
    location: "Marina Beach Promenade, Chennai",
    district: "Chennai",
    description: "Awareness march with coastal fishing federations and student volunteers advocating against ocean plastic dumping.",
    featured_image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=1200",
    max_participants: 300,
    status: "Upcoming"
  }
];

const fallbackGallery = [
  { id: 1, image_url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000", caption: "Tree Plantation Drive in Thanjavur", category: "Tree Plantation" },
  { id: 2, image_url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000", caption: "Oorani Pond Rejuvenation Works", category: "Water Conservation" },
  { id: 3, image_url: "https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&q=80&w=1000", caption: "Shola Biodiversity Survey in Nilgiris", category: "Biodiversity" },
  { id: 4, image_url: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=1000", caption: "Beach Cleanup & Plastic Waste Diverted", category: "Waste Management" },
  { id: 5, image_url: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000", caption: "Farmer Agroforestry Training Day", category: "Community" },
  { id: 6, image_url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1000", caption: "School Eco-Club Herbal Garden", category: "Awareness" }
];
