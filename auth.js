// ==================== THEME MANAGEMENT ====================
const themeToggle = document.getElementById('themeToggle');
const themeToggleLarge = document.getElementById('themeToggleLarge');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
document.body.classList.toggle('dark-mode', currentTheme === 'dark');

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggle?.addEventListener('click', toggleTheme);
themeToggleLarge?.addEventListener('click', toggleTheme);

// ==================== REGISTRATION FORM ====================
const registerForm = document.getElementById('registerForm');

if (registerForm) {
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const passwordStrength = document.getElementById('passwordStrength');

  // Password strength indicator
  passwordInput?.addEventListener('input', (e) => {
    const password = e.target.value;
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;

    passwordStrength.className = 'password-strength';
    if (strength >= 4) {
      passwordStrength.classList.add('strong');
    } else if (strength >= 2) {
      passwordStrength.classList.add('medium');
    } else if (strength > 0) {
      passwordStrength.classList.add('weak');
    }
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      fullName: document.getElementById('fullName').value.trim(),
      email: document.getElementById('email').value.trim(),
      password: passwordInput.value,
      confirmPassword: confirmPasswordInput.value
    };

    // Validation
    if (!formData.fullName || !formData.email || !formData.password) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showNotification('Passwords do not match', 'error');
      return;
    }

    if (formData.password.length < 8) {
      showNotification('Password must be at least 8 characters', 'error');
      return;
    }
const registerForm = document.getElementById('registerForm');

registerForm?.addEventListener('submit', function (e) {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  // Password match check
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // Save user data (example using localStorage)
  const user = {
    fullName,
    email,
    password
  };

  localStorage.setItem('user', JSON.stringify(user));

  alert("Registration successful! Redirecting to login...");

  // ✅ REDIRECT TO LOGIN PAGE
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
});

    // Show loading state
    const submitBtn = registerForm.querySelector('.auth-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Creating account...</span>';
    submitBtn.disabled = true;

    try {
      // Simulate API call (replace with actual API endpoint)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Store user data in localStorage (in production, this would come from API)
      const userData = {
        fullName: formData.fullName,
        email: formData.email,
        userId: generateUserId(),
        createdAt: new Date().toISOString()
      };

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');

      showNotification('Account created successfully! Redirecting...', 'success');

      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1500);

    } catch (error) {
      console.error('Registration error:', error);
      showNotification('Something went wrong. Please try again.', 'error');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// ==================== LOGIN FORM ====================
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      email: document.getElementById('email').value.trim(),
      password: document.getElementById('password').value
    };

    // Validation
    if (!formData.email || !formData.password) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    // Show loading state
    const submitBtn = loginForm.querySelector('.auth-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Logging in...</span>';
    submitBtn.disabled = true;

    try {
      // Simulate API call (replace with actual API endpoint)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Check if user exists (in production, validate against API)
      const storedUser = localStorage.getItem('user');
      
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        
        // In production, verify credentials with backend
        if (userData.email === formData.email) {
          localStorage.setItem('isLoggedIn', 'true');
          showNotification('Login successful! Redirecting...', 'success');
          
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1500);
        } else {
          throw new Error('Invalid credentials');
        }
      } else {
        throw new Error('User not found');
      }

    } catch (error) {
      console.error('Login error:', error);
      showNotification('Invalid email or password', 'error');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// ==================== SOCIAL AUTH (GOOGLE) ====================
document.querySelectorAll('.google-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    showNotification('Google Sign-In will be available soon!', 'info');
    
    // In production, implement Google OAuth
    // Example:
    // window.location.href = 'YOUR_BACKEND_URL/auth/google';
  });
});

// ==================== HELPER FUNCTIONS ====================
function generateUserId() {
  return 'user_' + Math.random().toString(36).substr(2, 9) + Date.now();
}

function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  // Style the notification
  const colors = {
    success: '#10b981',
    error: '#ef4444',
    info: '#3b82f6'
  };

  Object.assign(notification.style, {
    position: 'fixed',
    top: '100px',
    right: '20px',
    padding: '16px 24px',
    background: colors[type] || colors.info,
    color: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    zIndex: '10000',
    fontSize: '14px',
    fontWeight: '600',
    maxWidth: '400px',
    animation: 'slideInRight 0.3s ease',
    transition: 'all 0.3s ease'
  });

  document.body.appendChild(notification);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100px)';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
  // ESC key functionality can be added here if needed
  if (e.key === 'Escape') {
    // Close any open modals or dropdowns
  }
});

console.log('🔐 Authentication system initialized');
