// Auth state management
let authState = {
    isAuthenticated: false,
    currentUser: null,
    error: null
};

// Load auth state from localStorage
function loadAuthState() {
    const savedAuth = localStorage.getItem('authState');
    if (savedAuth) {
        authState = JSON.parse(savedAuth);
    }
}

// Save auth state to localStorage
function saveAuthState() {
    localStorage.setItem('authState', JSON.stringify(authState));
}

// Render auth screens
function renderLogin() {
    return `
        Welcome Back!
        Sign in to continue shopping
        Email
        Password
        Remember me
        Forgot Password?
        ${authState.error ? `
            ${authState.error}
        ` : ''}
        Sign In
        or continue with
        Google
        Facebook
        Don't have an account?
        Create Account
    `;
}

function renderSignup() {
    return `
        Create Account
        Join us for a better shopping experience
        Full Name
        Email
        Password
        Confirm Password
        I agree to the Terms and
        Privacy Policy
        ${authState.error ? `
            ${authState.error}
        ` : ''}
        Create Account
        or sign up with
        Google
        Facebook
        Already have an account?
        Sign In
    `;
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.parentElement.querySelector('.password-toggle i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Auth handlers
async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        // Here you would typically make an API call to your backend
        // For demo purposes, we'll simulate a successful login
        const user = {
            email,
            name: email.split('@')[0],
            avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=4CAF50&color=fff`
        };

        authState.isAuthenticated = true;
        authState.currentUser = user;
        authState.error = null;

        saveAuthState();
        showToast('Successfully logged in!');
        navigate('profile');

    } catch (error) {
        authState.error = 'Invalid email or password';
        renderApp();
    }
}

async function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        authState.error = 'Passwords do not match';
        renderApp();
        return;
    }

    try {
        // Here you would typically make an API call to your backend
        // For demo purposes, we'll simulate a successful signup
        const user = {
            email,
            name,
            avatar: `https://ui-avatars.com/api/?name=${name}&background=4CAF50&color=fff`
        };

        authState.isAuthenticated = true;
        authState.currentUser = user;
        authState.error = null;

        saveAuthState();
        showToast('Account created successfully!');
        navigate('profile');

    } catch (error) {
        authState.error = 'Error creating account';
        renderApp();
    }
}

function socialLogin(provider) {
    // Here you would implement social login logic
    showToast(`${provider} login coming soon!`);
}

function logout() {
    authState.isAuthenticated = false;
    authState.currentUser = null;
    authState.error = null;

    saveAuthState();
    showToast('Successfully logged out!');
    navigate('login');
}

// Initialize auth state
loadAuthState();
