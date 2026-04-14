/**
 * Profile page functionality
 */

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    if (!checkAuth(true)) return;
    
    await loadProfile();
    await loadOrders();
});

/**
 * Load user profile
 */
async function loadProfile() {
    try {
        const user = await profileAPI.get();
        
        document.getElementById('profile-name').value = user.name;
        document.getElementById('profile-email').value = user.email;
        document.getElementById('profile-role').value = user.role === 'client' ? 'Client' : 'Service Provider';
        
        // Hide orders section for providers
        if (user.role === 'provider') {
            document.getElementById('orders-section').style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading profile:', error);
        alert('Error loading profile');
    }
}

/**
 * Update profile
 */
document.getElementById('profile-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('profile-name').value;
    
    try {
        await profileAPI.update({ name });
        alert('Profile updated successfully!');
        window.location.reload();
    } catch (error) {
        alert('Error updating profile: ' + error.message);
    }
});

/**
 * Load user orders
 */
async function loadOrders() {
    const user = getCurrentUser();
    if (user?.role !== 'client') return;
    
    try {
        const orders = await ordersAPI.getClientOrders();
        const ordersEl = document.getElementById('orders-list');
        
        if (ordersEl) {
            if (orders.length === 0) {
                ordersEl.innerHTML = '<p class="text-gray-600">You have no orders yet.</p>';
            } else {
                ordersEl.innerHTML = orders.map(order => `
                    <div class="border-b pb-4 mb-4">
                        <div class="flex justify-between items-start">
                            <div>
                                <h3 class="font-semibold text-lg">${order.service_title}</h3>
                                <p class="text-gray-600">Price: $${parseFloat(order.service_price).toFixed(2)}</p>
                                <p class="text-sm text-gray-500">Ordered: ${new Date(order.created_at).toLocaleDateString()}</p>
                            </div>
                            <span class="px-3 py-1 rounded-full text-sm font-semibold ${
                                order.status === 'completed' ? 'bg-green-100 text-green-800' :
                                order.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                            }">
                                ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                        </div>
                    </div>
                `).join('');
            }
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}



