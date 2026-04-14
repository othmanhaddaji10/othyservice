/**
 * Service detail page functionality
 */

let currentService = null;

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const serviceId = urlParams.get('id');
    
    if (serviceId) {
        await loadServiceDetail(serviceId);
        await loadReviews(serviceId);
    } else {
        document.getElementById('service-detail').innerHTML = '<p class="text-red-600">Service not found.</p>';
    }
});

/**
 * Load service details
 */
async function loadServiceDetail(serviceId) {
    try {
        const service = await servicesAPI.getById(serviceId);
        currentService = service;
        
        const imageUrl = service.image_url || 'https://via.placeholder.com/800x400?text=Service';
        const rating = service.average_rating ? `${service.average_rating} ⭐ (${service.total_reviews} reviews)` : 'No ratings yet';
        
        const detailHTML = `
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <img src="${imageUrl}" alt="${service.title}" class="w-full h-96 object-cover" onerror="this.src='https://via.placeholder.com/800x400?text=Service'">
                <div class="p-8">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h1 class="text-3xl font-bold text-gray-800 mb-2">${service.title}</h1>
                            <p class="text-gray-600 mb-4">${rating}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-3xl font-bold text-blue-600">$${parseFloat(service.price).toFixed(2)}</p>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <p class="text-sm text-gray-500">Category</p>
                            <p class="font-semibold">${service.category}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Location</p>
                            <p class="font-semibold"><i class="fas fa-map-marker-alt mr-1"></i>${service.city}</p>
                        </div>
                    </div>
                    
                    <div class="mb-6">
                        <h2 class="text-xl font-semibold mb-2">Description</h2>
                        <p class="text-gray-700">${service.description}</p>
                    </div>
                    
                    <div class="mb-6 p-4 bg-gray-50 rounded-lg">
                        <h3 class="font-semibold mb-2">Service Provider</h3>
                        <p class="text-gray-700">${service.provider_name}</p>
                        <p class="text-sm text-gray-500">${service.provider_email}</p>
                    </div>
                    
                    ${isAuthenticated() && getCurrentUser()?.role === 'client' ? `
                        <button onclick="requestService()" class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-lg font-semibold">
                            Request Service
                        </button>
                    ` : !isAuthenticated() ? `
                        <a href="login.html" class="block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-lg font-semibold text-center">
                            Login to Request Service
                        </a>
                    ` : ''}
                </div>
            </div>
            
            <!-- Reviews Section -->
            <div class="mt-8 bg-white rounded-lg shadow-md p-8">
                <h2 class="text-2xl font-bold mb-6">Reviews</h2>
                <div id="reviews-list"></div>
                
                ${isAuthenticated() && getCurrentUser()?.role === 'client' ? `
                    <div class="mt-8 border-t pt-6">
                        <h3 class="text-xl font-semibold mb-4">Write a Review</h3>
                        <form id="review-form" class="space-y-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                                <select id="review-rating" required class="w-full px-4 py-2 border rounded-lg">
                                    <option value="">Select Rating</option>
                                    <option value="5">5 - Excellent</option>
                                    <option value="4">4 - Very Good</option>
                                    <option value="3">3 - Good</option>
                                    <option value="2">2 - Fair</option>
                                    <option value="1">1 - Poor</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                                <textarea id="review-comment" rows="4" class="w-full px-4 py-2 border rounded-lg"></textarea>
                            </div>
                            <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                                Submit Review
                            </button>
                        </form>
                    </div>
                ` : ''}
            </div>
        `;
        
        document.getElementById('service-detail').innerHTML = detailHTML;
        
        // Add review form handler
        const reviewForm = document.getElementById('review-form');
        if (reviewForm) {
            reviewForm.addEventListener('submit', handleReviewSubmit);
        }
    } catch (error) {
        console.error('Error loading service:', error);
        document.getElementById('service-detail').innerHTML = '<p class="text-red-600">Error loading service details.</p>';
    }
}

/**
 * Load reviews for service
 */
async function loadReviews(serviceId) {
    try {
        const reviews = await servicesAPI.getReviews(serviceId);
        const reviewsEl = document.getElementById('reviews-list');
        
        if (reviewsEl) {
            if (reviews.length === 0) {
                reviewsEl.innerHTML = '<p class="text-gray-600">No reviews yet. Be the first to review!</p>';
            } else {
                reviewsEl.innerHTML = reviews.map(review => `
                    <div class="border-b pb-4 mb-4">
                        <div class="flex justify-between items-start mb-2">
                            <div>
                                <p class="font-semibold">${review.client_name}</p>
                                <p class="text-yellow-500">${'⭐'.repeat(review.rating)}</p>
                            </div>
                            <p class="text-sm text-gray-500">${new Date(review.created_at).toLocaleDateString()}</p>
                        </div>
                        <p class="text-gray-700">${review.comment || 'No comment provided.'}</p>
                    </div>
                `).join('');
            }
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

/**
 * Request service (create order)
 */
async function requestService() {
    if (!currentService) return;
    
    if (!confirm(`Request service "${currentService.title}" for $${currentService.price}?`)) {
        return;
    }
    
    try {
        await ordersAPI.create({
            service: currentService.id
        });
        alert('Service request submitted successfully!');
        window.location.reload();
    } catch (error) {
        alert('Error requesting service: ' + error.message);
    }
}

/**
 * Handle review submission
 */
async function handleReviewSubmit(e) {
    e.preventDefault();
    
    if (!currentService) return;
    
    const rating = document.getElementById('review-rating').value;
    const comment = document.getElementById('review-comment').value;
    
    try {
        await reviewsAPI.create({
            service: currentService.id,
            rating: parseInt(rating),
            comment: comment
        });
        alert('Review submitted successfully!');
        window.location.reload();
    } catch (error) {
        alert('Error submitting review: ' + error.message);
    }
}



