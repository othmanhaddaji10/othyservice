/**
 * Authentication utility functions
 */

/**
 * Check authentication and redirect if needed
 */
function checkAuth(requireAuth = false, redirectTo = 'login.html') {
    if (requireAuth && !isAuthenticated()) {
        window.location.href = redirectTo;
        return false;
    }
    return true;
}

/**
 * Check role and redirect if needed
 */
function checkRole(requiredRole, redirectTo = 'index.html') {
    const user = getCurrentUser();
    if (!user || user.role !== requiredRole) {
        window.location.href = redirectTo;
        return false;
    }
    return true;
}

/**
 * Redirect based on user role after login
 */
function redirectByRole() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    if (user.role === 'provider') {
        window.location.href = 'dashboard.html';
    } else {
        window.location.href = 'index.html';
    }
}



