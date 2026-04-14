/**
 * Edit service page functionality
 */

let serviceId = null;

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    if (!checkAuth(true) || !checkRole('provider')) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    serviceId = urlParams.get('id');
    
    if (serviceId) {
        await loadService();
    } else {
        alert('Service ID not provided');
        window.location.href = 'dashboard.html';
    }
    
    // Delete button handler
    document.getElementById('delete-btn')?.addEventListener('click', handleDelete);
});

/**
 * Load service data
 */
async function loadService() {
    try {
        const service = await servicesAPI.getById(serviceId);
        
        document.getElementById('service-title').value = service.title;
        document.getElementById('service-description').value = service.description;
        document.getElementById('service-category').value = service.category;
        document.getElementById('service-city').value = service.city;
        document.getElementById('service-price').value = service.price;
        document.getElementById('service-image').value = service.image_url || '';
    } catch (error) {
        console.error('Error loading service:', error);
        alert('Error loading service');
        window.location.href = 'dashboard.html';
    }
}

/**
 * Handle service form submission
 */
document.getElementById('service-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const serviceData = {
        title: document.getElementById('service-title').value,
        description: document.getElementById('service-description').value,
        category: document.getElementById('service-category').value,
        city: document.getElementById('service-city').value,
        price: parseFloat(document.getElementById('service-price').value),
        image_url: document.getElementById('service-image').value || null
    };
    
    try {
        await servicesAPI.update(serviceId, serviceData);
        alert('Service updated successfully!');
        window.location.href = 'dashboard.html';
    } catch (error) {
        alert('Error updating service: ' + error.message);
    }
});

/**
 * Handle service deletion
 */
async function handleDelete() {
    if (!confirm('Are you sure you want to delete this service? This action cannot be undone.')) {
        return;
    }
    
    try {
        await servicesAPI.delete(serviceId);
        alert('Service deleted successfully!');
        window.location.href = 'dashboard.html';
    } catch (error) {
        alert('Error deleting service: ' + error.message);
    }
}



