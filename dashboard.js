// ==================== AUTH CHECK ====================
function checkAuth() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if (!isLoggedIn) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Check auth on page load
if (!checkAuth()) {
  // Will redirect if not logged in
}

// ==================== USER DATA ====================
function loadUserData() {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    const user = JSON.parse(userStr);
    
    // Update UI with user data
    document.getElementById('userName').textContent = user.fullName;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('welcomeName').textContent = user.fullName.split(' ')[0];
    
    // Set user initials
    const initials = user.fullName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    document.getElementById('userInitials').textContent = initials;
  }
}

loadUserData();

// ==================== THEME MANAGEMENT ====================
const themeToggle = document.getElementById('themeToggle');
const themeToggleLarge = document.getElementById('themeToggleLarge');

const currentTheme = localStorage.getItem('theme') || 'light';
document.body.classList.toggle('dark-mode', currentTheme === 'dark');

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggle?.addEventListener('click', toggleTheme);
themeToggleLarge?.addEventListener('click', toggleTheme);

// ==================== USER MENU ====================
const userMenuBtn = document.getElementById('userMenuBtn');
const userDropdown = document.getElementById('userDropdown');

userMenuBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  userDropdown.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
  userDropdown?.classList.remove('show');
});

// ==================== LOGOUT ====================
const logoutBtn = document.getElementById('logoutBtn');

logoutBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('isLoggedIn');
    showNotification('Logged out successfully', 'success');
    
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }
});

// ==================== PAGE NAVIGATION ====================
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const pages = document.querySelectorAll('.page-content');

function switchPage(pageId) {
  // Update active link
  sidebarLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageId) {
      link.classList.add('active');
    }
  });

  // Show selected page
  pages.forEach(page => {
    page.classList.remove('active');
    if (page.id === pageId) {
      page.classList.add('active');
    }
  });

  // Save current page
  localStorage.setItem('currentPage', pageId);
}

// Make switchPage available globally
window.switchPage = switchPage;

// Add click handlers to sidebar links
sidebarLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const pageId = link.dataset.page;
    switchPage(pageId);
  });
});

// Restore last visited page
const lastPage = localStorage.getItem('currentPage') || 'overview';
switchPage(lastPage);

// ==================== AI CHAT ====================
const aiChatInput = document.getElementById('aiChatInput');
const aiSendBtn = document.getElementById('aiSendBtn');
const aiChatMessages = document.getElementById('aiChatMessages');

let messageCount = 0;

function addMessage(content, isUser = false) {
  messageCount++;
  const messageDiv = document.createElement('div');
  messageDiv.className = `ai-message ${isUser ? 'user' : 'bot'}`;
  
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit' 
  });
  
  messageDiv.innerHTML = `
    <div class="message-avatar">${isUser ? getFirstInitial() : '🤖'}</div>
    <div class="message-content">
      <div class="message-bubble">
        ${content}
      </div>
      <div class="message-time">${timeStr}</div>
    </div>
  `;
  
  aiChatMessages.appendChild(messageDiv);
  aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

function getFirstInitial() {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    const user = JSON.parse(userStr);
    return user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
  return 'U';
}

async function sendMessage() {
  const message = aiChatInput.value.trim();
  
  if (!message) return;
  
  // Add user message
  addMessage(message, true);
  aiChatInput.value = '';
  
  // Disable input while processing
  aiChatInput.disabled = true;
  aiSendBtn.disabled = true;
  
  // Simulate AI thinking
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate AI response (in production, call your AI API)
  const aiResponse = generateAIResponse(message);
  addMessage(aiResponse);
  
  // Re-enable input
  aiChatInput.disabled = false;
  aiSendBtn.disabled = false;
  aiChatInput.focus();
}

function generateAIResponse(userMessage) {
  const responses = [
    "I'm ProCody AI! I can help you with AI/ML projects, code assistance, and system architecture. What specific help do you need?",
    "That's a great question! For the best results, I recommend breaking this down into smaller, manageable steps. Would you like me to help you with that?",
    "Based on your query, I suggest looking into modern frameworks and best practices. Would you like specific recommendations?",
    "I can help you with that! Let me provide some guidance on how to approach this problem effectively.",
    "Great idea! Here are some key considerations: scalability, security, and user experience. Which aspect would you like to focus on first?",
  ];
  
  // Simple keyword-based responses
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('ai') || lowerMessage.includes('machine learning') || lowerMessage.includes('ml')) {
    return "For AI and ML projects, I recommend starting with clear data collection strategies, choosing the right model architecture, and setting up proper evaluation metrics. What specific AI task are you working on?";
  }
  
  if (lowerMessage.includes('code') || lowerMessage.includes('bug') || lowerMessage.includes('debug')) {
    return "I'd be happy to help with your code! Please share the specific issue you're facing, including any error messages, and I'll provide debugging assistance and optimization suggestions.";
  }
  
  if (lowerMessage.includes('hrm') || lowerMessage.includes('crm')) {
    return "For HRM/CRM systems, key features include: user management, analytics dashboards, automated workflows, and integration capabilities. Would you like me to elaborate on any of these aspects?";
  }
  
  if (lowerMessage.includes('architecture') || lowerMessage.includes('design')) {
    return "System architecture is crucial! I recommend considering: microservices vs monolith, database choices, API design, caching strategies, and scalability patterns. What's your current setup?";
  }
  
  // Default response
  return responses[Math.floor(Math.random() * responses.length)];
}

// Send message on button click
aiSendBtn?.addEventListener('click', sendMessage);

// Send message on Enter key
aiChatInput?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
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

  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100px)';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// ==================== MOBILE SIDEBAR ====================
c// ==================== MOBILE SIDEBAR ====================
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');

menuBtn?.addEventListener('click', () => {
  sidebar?.classList.toggle('show');
  menuBtn.classList.toggle('open');   
});


// Close sidebar on mobile when clicking outside
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 768 && sidebar) {
    if (!e.target.closest('.sidebar') && !e.target.closest('#menuBtn')) {
      sidebar.classList.remove('show');
    }
  }
});

// ==================== QUICK ACTIONS ====================
document.querySelectorAll('.action-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const text = this.textContent.trim();
    
    if (text.includes('New Project')) {
      showNotification('Project creation will be available soon!', 'info');
    } else if (text.includes('View Reports')) {
      switchPage('analytics');
    } else if (text.includes('Settings')) {
      switchPage('settings');
    }
  });
});

// ==================== SETTINGS FORM ====================
const settingsForms = document.querySelectorAll('.settings-form');

settingsForms.forEach(form => {
  const saveBtn = form.querySelector('.primary-btn');
  
  saveBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Get form inputs
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"]');
    const userData = {};
    
    inputs.forEach(input => {
      userData[input.name || 'field'] = input.value;
    });
    
    // Update user data in localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      const updatedUser = { ...user, ...userData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Reload user data in UI
      loadUserData();
      
      showNotification('Settings saved successfully!', 'success');
    }
  });
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
  // Alt + 1-5 for quick page navigation
  if (e.altKey) {
    const keyMap = {
      '1': 'overview',
      '2': 'projects',
      '3': 'ai-assistant',
      '4': 'analytics',
      '5': 'settings'
    };
    
    if (keyMap[e.key]) {
      e.preventDefault();
      switchPage(keyMap[e.key]);
    }
  }
  
  // ESC to close dropdowns
  if (e.key === 'Escape') {
    userDropdown?.classList.remove('show');
  }
});

// ==================== AUTO-SAVE CURRENT PAGE ====================
// Save page state periodically
setInterval(() => {
  const activePage = document.querySelector('.page-content.active');
  if (activePage) {
    localStorage.setItem('currentPage', activePage.id);
  }
}, 5000);

// ==================== WELCOME MESSAGE ====================
// Show welcome notification on first visit
const isFirstVisit = !localStorage.getItem('hasVisitedDashboard');
if (isFirstVisit) {
  setTimeout(() => {
    showNotification('Welcome to your Protoncode dashboard! 🎉', 'success');
    localStorage.setItem('hasVisitedDashboard', 'true');
  }, 1000);
}

// ==================== ANALYTICS (MOCK DATA) ====================
function updateStats() {
  // In production, fetch real data from your backend
  const stats = {
    projects: 0,
    completedTasks: 0,
    timeTracked: '0h',
    aiQueries: messageCount
  };
  
  // Update stats in UI if on overview page
  const statValues = document.querySelectorAll('.stat-value');
  if (statValues.length >= 4) {
    statValues[3].textContent = stats.aiQueries;
  }
}

// Update stats every minute
setInterval(updateStats, 60000);

console.log('✅ Dashboard initialized successfully');
