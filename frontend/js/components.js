/**
 * Reusable UI Components
 */

/**
 * Render Navbar component
 */
function renderNavbar() {
    const user = getCurrentUser();
    const isAuth = isAuthenticated();
    
    const navbarHTML = `
        <nav class="bg-white shadow-md">
            <div class="container mx-auto px-4">
                <div class="flex justify-between items-center py-4">
                    <a href="index.html" class="flex items-center">
                        <img src="othy.jpg" alt="Othy" class="h-14 w-auto">
                    </a>
                    <div class="flex items-center space-x-4">
                        <a href="index.html" class="text-gray-700 hover:text-blue-600">Home</a>
                        <a href="services.html" class="text-gray-700 hover:text-blue-600">Services</a>
                        ${isAuth ? `
                            ${user.role === 'provider' ? `
                                <a href="dashboard.html" class="text-gray-700 hover:text-blue-600">Dashboard</a>
                            ` : ''}
                            <a href="profile.html" class="text-gray-700 hover:text-blue-600">Profile</a>
                            <button onclick="handleLogout()" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                                Logout
                            </button>
                        ` : `
                            <a href="login.html" class="text-gray-700 hover:text-blue-600">Login</a>
                            <a href="register.html" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                                Sign Up
                            </a>
                        `}
                    </div>
                </div>
            </div>
        </nav>
    `;
    
    const navbarEl = document.getElementById('navbar');
    if (navbarEl) {
        navbarEl.innerHTML = navbarHTML;
    }
}

/**
 * Render Footer component
 */
function renderFooter() {
    const footerHTML = `
        <footer class="bg-gray-800 text-white py-8 mt-12">
            <div class="container mx-auto px-4">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 class="text-xl font-bold mb-4">Othy Service</h3>
                        <p class="text-gray-400">Your trusted platform for buying and selling services.</p>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li><a href="index.html" class="hover:text-white">Home</a></li>
                            <li><a href="services.html" class="hover:text-white">Services</a></li>
                            <li><a href="login.html" class="hover:text-white">Login</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-4">Contact</h4>
                        <p class="text-gray-400">Email: support@othyservice.com</p>
                        <p class="text-gray-400">Phone: +1 (555) 123-4567</p>
                    </div>
                </div>
                <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2024 Othy Service. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;
    
    const footerEl = document.getElementById('footer');
    if (footerEl) {
        footerEl.innerHTML = footerHTML;
    }
}

/**
 * Render Search Bar component
 */
function renderSearchBar(placeholder = 'Search services...') {
    const searchBarHTML = `
        <div class="relative">
            <input 
                type="text" 
                id="search-input" 
                placeholder="${placeholder}"
                class="w-full px-6 py-4 pl-12 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            >
            <i class="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            <button 
                onclick="handleSearch()" 
                class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-100"
            >
                Search
            </button>
        </div>
    `;
    
    const searchBarEl = document.getElementById('search-bar');
    if (searchBarEl) {
        searchBarEl.innerHTML = searchBarHTML;
    }
}

/**
 * Handle search functionality
 */
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `services.html?search=${encodeURIComponent(query)}`;
        } else {
            window.location.href = 'services.html';
        }
    }
}

// Allow Enter key to trigger search (using event delegation)
document.addEventListener('keypress', (e) => {
    if (e.target.id === 'search-input' && e.key === 'Enter') {
        handleSearch();
    }
});

/**
 * Render Service Card component
 */
function renderServiceCard(service) {
    const imageUrl = service.image_url || 'https://via.placeholder.com/300x200?text=Service';
    const rating = service.average_rating ? `${service.average_rating} ⭐` : 'No ratings';
    
    return `
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <img src="${imageUrl}" alt="${service.title}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/300x200?text=Service'">
            <div class="p-4">
                <h3 class="text-xl font-semibold mb-2 text-gray-800">${service.title}</h3>
                <p class="text-gray-600 text-sm mb-2 line-clamp-2">${service.description}</p>
                <div class="flex justify-between items-center mb-2">
                    <span class="text-blue-600 font-semibold">$${parseFloat(service.price).toFixed(2)}</span>
                    <span class="text-yellow-500">${rating}</span>
                </div>
                <div class="flex justify-between items-center text-sm text-gray-500 mb-3">
                    <span><i class="fas fa-map-marker-alt mr-1"></i>${service.city}</span>
                    <span><i class="fas fa-tag mr-1"></i>${service.category}</span>
                </div>
                <a href="service-detail.html?id=${service.id}" class="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition">
                    View Details
                </a>
            </div>
        </div>
    `;
}

/**
 * Render Filter Menu component
 */
function renderFilterMenu() {
    const filterMenuHTML = `
        <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold mb-4">Filters</h3>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select id="filter-category" class="w-full px-3 py-2 border rounded-lg">
                        <option value="">All Categories</option>
                        <option value="digital">Digital Services</option>
                        <option value="physical">Physical Services</option>
                        <option value="consulting">Consulting</option>
                        <option value="design">Design</option>
                        <option value="development">Development</option>
                        <option value="marketing">Marketing</option>
                        <option value="education">Education</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input type="text" id="filter-city" placeholder="Enter city" class="w-full px-3 py-2 border rounded-lg">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
                    <input type="number" id="filter-min-price" placeholder="0" min="0" class="w-full px-3 py-2 border rounded-lg">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
                    <input type="number" id="filter-max-price" placeholder="10000" min="0" class="w-full px-3 py-2 border rounded-lg">
                </div>
                
                <button onclick="applyFilters()" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                    Apply Filters
                </button>
                <button onclick="clearFilters()" class="w-full bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition">
                    Clear Filters
                </button>
            </div>
        </div>
    `;
    
    const filterMenuEl = document.getElementById('filter-menu');
    if (filterMenuEl) {
        filterMenuEl.innerHTML = filterMenuHTML;
    }
}

/**
 * Render Dashboard Cards component
 */
function renderDashboardCards(stats) {
    const cardsHTML = `
        <div class="bg-blue-600 text-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold mb-2">Total Services</h3>
            <p class="text-3xl font-bold">${stats.totalServices || 0}</p>
        </div>
        <div class="bg-green-600 text-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold mb-2">Total Orders</h3>
            <p class="text-3xl font-bold">${stats.totalOrders || 0}</p>
        </div>
        <div class="bg-yellow-600 text-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold mb-2">Pending Orders</h3>
            <p class="text-3xl font-bold">${stats.pendingOrders || 0}</p>
        </div>
    `;
    
    const cardsEl = document.getElementById('dashboard-cards');
    if (cardsEl) {
        cardsEl.innerHTML = cardsHTML;
    }
}

/**
 * Handle logout
 */
async function handleLogout() {
    try {
        await authAPI.logout();
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Logout error:', error);
        window.location.href = 'index.html';
    }
}

/**
 * Initialize components on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
    renderFooter();
});

