/**
 * Home page functionality
 */

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    renderSearchBar();
    await loadCategories();
    await loadPopularServices();
});

/**
 * Load and display categories
 */
async function loadCategories() {
    const categories = [
        { name: 'Digital', icon: 'fa-laptop', value: 'digital' },
        { name: 'Physical', icon: 'fa-box', value: 'physical' },
        { name: 'Consulting', icon: 'fa-briefcase', value: 'consulting' },
        { name: 'Design', icon: 'fa-palette', value: 'design' },
        { name: 'Development', icon: 'fa-code', value: 'development' },
        { name: 'Marketing', icon: 'fa-bullhorn', value: 'marketing' },
        { name: 'Education', icon: 'fa-graduation-cap', value: 'education' },
        { name: 'Healthcare', icon: 'fa-heart', value: 'healthcare' },
    ];
    
    const categoriesEl = document.getElementById('categories');
    if (categoriesEl) {
        categoriesEl.innerHTML = categories.map(cat => `
            <a href="services.html?category=${cat.value}" class="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition cursor-pointer">
                <i class="fas ${cat.icon} text-3xl text-blue-600 mb-2"></i>
                <p class="font-semibold text-gray-800">${cat.name}</p>
            </a>
        `).join('');
    }
}

/**
 * Load and display popular services
 */
async function loadPopularServices() {
    try {
        const response = await servicesAPI.getAll({ ordering: '-created_at' });
        const services = response.results || response;
        const popularServices = services.slice(0, 8);
        
        const servicesEl = document.getElementById('popular-services');
        if (servicesEl) {
            if (popularServices.length === 0) {
                servicesEl.innerHTML = '<p class="text-gray-600 col-span-full text-center">No services available yet.</p>';
            } else {
                servicesEl.innerHTML = popularServices.map(service => renderServiceCard(service)).join('');
            }
        }
    } catch (error) {
        console.error('Error loading popular services:', error);
        const servicesEl = document.getElementById('popular-services');
        if (servicesEl) {
            servicesEl.innerHTML = '<p class="text-red-600 col-span-full text-center">Error loading services. Please try again later.</p>';
        }
    }
}



