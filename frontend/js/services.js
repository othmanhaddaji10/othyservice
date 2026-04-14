/**
 * Services list page functionality
 */

let currentPage = 1;
let currentFilters = {};

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    renderFilterMenu();
    
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const search = urlParams.get('search');
    const category = urlParams.get('category');
    
    if (search) {
        currentFilters.search = search;
    }
    if (category) {
        currentFilters.category = category;
        document.getElementById('filter-category')?.setAttribute('value', category);
    }
    
    await loadServices();
});

/**
 * Load services with filters
 */
async function loadServices(page = 1) {
    try {
        const params = {
            page: page
        };
        
        // Add filters
        if (currentFilters.search) params.search = currentFilters.search;
        if (currentFilters.category) params.category = currentFilters.category;
        if (currentFilters.city) params.city = currentFilters.city;
        
        // Add price filters if set
        const minPrice = document.getElementById('filter-min-price')?.value;
        const maxPrice = document.getElementById('filter-max-price')?.value;
        if (minPrice) params.min_price = minPrice;
        if (maxPrice) params.max_price = maxPrice;
        
        const response = await servicesAPI.getAll(params);
        const services = response.results || response;
        
        const servicesEl = document.getElementById('services-list');
        if (servicesEl) {
            if (services.length === 0) {
                servicesEl.innerHTML = '<p class="text-gray-600 col-span-full text-center py-12">No services found. Try adjusting your filters.</p>';
            } else {
                servicesEl.innerHTML = services.map(service => renderServiceCard(service)).join('');
            }
        }
        
        // Render pagination if available
        if (response.count && response.count > 12) {
            renderPagination(response.count, page);
        }
    } catch (error) {
        console.error('Error loading services:', error);
        const servicesEl = document.getElementById('services-list');
        if (servicesEl) {
            servicesEl.innerHTML = '<p class="text-red-600 col-span-full text-center py-12">Error loading services. Please try again later.</p>';
        }
    }
}

/**
 * Apply filters
 */
function applyFilters() {
    const category = document.getElementById('filter-category')?.value;
    const city = document.getElementById('filter-city')?.value;
    const minPrice = document.getElementById('filter-min-price')?.value;
    const maxPrice = document.getElementById('filter-max-price')?.value;
    
    currentFilters = {};
    if (category) currentFilters.category = category;
    if (city) currentFilters.city = city;
    if (minPrice) currentFilters.min_price = minPrice;
    if (maxPrice) currentFilters.max_price = maxPrice;
    
    // Preserve search if exists
    const urlParams = new URLSearchParams(window.location.search);
    const search = urlParams.get('search');
    if (search) currentFilters.search = search;
    
    currentPage = 1;
    loadServices(currentPage);
}

/**
 * Clear filters
 */
function clearFilters() {
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-city').value = '';
    document.getElementById('filter-min-price').value = '';
    document.getElementById('filter-max-price').value = '';
    
    currentFilters = {};
    
    // Clear search from URL
    const url = new URL(window.location);
    url.searchParams.delete('search');
    window.history.replaceState({}, '', url);
    
    currentPage = 1;
    loadServices(currentPage);
}

/**
 * Render pagination
 */
function renderPagination(total, current) {
    const totalPages = Math.ceil(total / 12);
    const paginationEl = document.getElementById('pagination');
    
    if (!paginationEl || totalPages <= 1) return;
    
    let paginationHTML = '<div class="flex gap-2">';
    
    // Previous button
    if (current > 1) {
        paginationHTML += `<button onclick="loadServices(${current - 1})" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Previous</button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === current) {
            paginationHTML += `<button class="px-4 py-2 bg-blue-800 text-white rounded-lg">${i}</button>`;
        } else {
            paginationHTML += `<button onclick="loadServices(${i})" class="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400">${i}</button>`;
        }
    }
    
    // Next button
    if (current < totalPages) {
        paginationHTML += `<button onclick="loadServices(${current + 1})" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Next</button>`;
    }
    
    paginationHTML += '</div>';
    paginationEl.innerHTML = paginationHTML;
}

