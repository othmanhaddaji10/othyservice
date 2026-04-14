/**
 * Add service page functionality
 */

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    if (!checkAuth(true) || !checkRole('provider')) return;
});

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
        await servicesAPI.create(serviceData);
        alert('Service created successfully!');
        window.location.href = 'dashboard.html';
    } catch (error) {
        alert('Error creating service: ' + error.message);
    }
});



