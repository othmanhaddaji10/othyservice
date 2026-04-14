/**
 * Provider dashboard functionality
 */

// Initialize page
document.addEventListener('DOMContentLoaded', async () => {
    if (!checkAuth(true) || !checkRole('provider')) return;
    
    await loadDashboardStats();
    await loadMyServices();
    await loadOrders();
});

/**
 * Load dashboard statistics
 */
async function loadDashboardStats() {
    try {
        const services = await servicesAPI.getAll();
        const orders = await ordersAPI.getProviderOrders();
        
        const allServices = services.results || services;
        const allOrders = orders.results || orders || [];
        
        const stats = {
            totalServices: allServices.length,
            totalOrders: allOrders.length,
            pendingOrders: allOrders.filter(o => o.status === 'pending').length
        };
        
        renderDashboardCards(stats);
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

/**
 * Load provider's services
 */
async function loadMyServices() {
    try {
        const services = await servicesAPI.getAll();
        const allServices = services.results || services;
        const user = getCurrentUser();
        
        // Filter services by current provider
        const myServices = allServices.filter(s => s.provider === user.id);
        
        const servicesEl = document.getElementById('my-services');
        if (servicesEl) {
            if (myServices.length === 0) {
                servicesEl.innerHTML = '<p class="text-gray-600 col-span-full text-center py-8">You have no services yet. <a href="add-service.html" class="text-blue-600 hover:underline">Add your first service</a></p>';
            } else {
                servicesEl.innerHTML = myServices.map(service => `
                    <div class="bg-white rounded-lg shadow-md overflow-hidden">
                        <img src="${service.image_url || 'https://via.placeholder.com/300x200?text=Service'}" alt="${service.title}" class="w-full h-32 object-cover" onerror="this.src='https://via.placeholder.com/300x200?text=Service'">
                        <div class="p-4">
                            <h3 class="font-semibold mb-2">${service.title}</h3>
                            <p class="text-blue-600 font-bold mb-2">$${parseFloat(service.price).toFixed(2)}</p>
                            <div class="flex gap-2">
                                <a href="edit-service.html?id=${service.id}" class="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                                    Edit
                                </a>
                                <a href="service-detail.html?id=${service.id}" class="flex-1 bg-gray-300 text-gray-700 text-center py-2 rounded-lg hover:bg-gray-400 transition text-sm">
                                    View
                                </a>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        }
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

/**
 * Load provider orders
 */
async function loadOrders() {
    try {
        const orders = await ordersAPI.getProviderOrders();
        const allOrders = orders.results || orders || [];
        
        const ordersEl = document.getElementById('orders-list');
        if (ordersEl) {
            if (allOrders.length === 0) {
                ordersEl.innerHTML = '<p class="text-gray-600">You have no orders yet.</p>';
            } else {
                ordersEl.innerHTML = allOrders.map(order => `
                    <div class="border-b pb-4 mb-4">
                        <div class="flex justify-between items-start">
                            <div>
                                <h3 class="font-semibold text-lg">${order.service_title}</h3>
                                <p class="text-gray-600">Client: ${order.client_name}</p>
                                <p class="text-sm text-gray-500">Ordered: ${new Date(order.created_at).toLocaleDateString()}</p>
                            </div>
                            <div class="text-right">
                                <select id="status-${order.id}" onchange="updateOrderStatus(${order.id})" class="px-3 py-1 border rounded-lg mb-2">
                                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                                    <option value="accepted" ${order.status === 'accepted' ? 'selected' : ''}>Accepted</option>
                                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                                </select>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

/**
 * Update order status
 */
async function updateOrderStatus(orderId) {
    const selectEl = document.getElementById(`status-${orderId}`);
    const newStatus = selectEl.value;
    
    try {
        await ordersAPI.updateStatus(orderId, newStatus);
        alert('Order status updated successfully!');
        await loadOrders();
        await loadDashboardStats();
    } catch (error) {
        alert('Error updating order status: ' + error.message);
        window.location.reload();
    }
}



