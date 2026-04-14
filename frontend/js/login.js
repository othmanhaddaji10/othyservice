/**
 * Login page functionality
 */

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Redirect if already logged in
    if (isAuthenticated()) {
        redirectByRole();
    }
});

/**
 * Handle login form submission
 */
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('error-message');
    
    errorEl.classList.add('hidden');
    
    try {
        const response = await authAPI.login(email, password);
        setAuth(response.user, response.tokens);
        redirectByRole();
    } catch (error) {
        errorEl.textContent = error.message || 'Invalid email or password';
        errorEl.classList.remove('hidden');
    }
});



