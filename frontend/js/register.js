/**
 * Register page functionality
 */

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Redirect if already logged in
    if (isAuthenticated()) {
        redirectByRole();
    }
});

/**
 * Handle registration form submission
 */
document.getElementById('register-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const password2 = document.getElementById('password2').value;
    const role = document.getElementById('role').value;
    const errorEl = document.getElementById('error-message');
    
    errorEl.classList.add('hidden');
    
    // Validate passwords match
    if (password !== password2) {
        errorEl.textContent = 'Passwords do not match';
        errorEl.classList.remove('hidden');
        return;
    }
    
    try {
        const response = await authAPI.register({
            name,
            email,
            password,
            password2,
            role
        });
        setAuth(response.user, response.tokens);
        redirectByRole();
    } catch (error) {
        errorEl.textContent = error.message || 'Registration failed. Please try again.';
        errorEl.classList.remove('hidden');
    }
});



