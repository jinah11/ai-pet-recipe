// AI Pet Recipe - Main Application Script

// Utility Functions
const PetRecipeApp = {
    // Check if user is logged in
    isLoggedIn: function() {
        const user = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
        return user !== null;
    },

    // Get current user
    getCurrentUser: function() {
        const userStr = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    },

    // Logout user
    logout: function() {
        localStorage.removeItem('currentUser');
        sessionStorage.removeItem('currentUser');
        localStorage.removeItem('petProfile');
        window.location.href = 'index.html';
    },

    // Validate email format
    validateEmail: function(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Show message
    showMessage: function(elementId, message, type = 'error') {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = message;
            element.className = type === 'error' ? 'error-message' : 'success-message';
            element.style.display = 'block';
        }
    },

    // Clear message
    clearMessage: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = '';
            element.style.display = 'none';
        }
    },

    // Format date
    formatDate: function(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Initialize page
    init: function() {
        console.log('AI Pet Recipe App Initialized');

        // Add smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Check login status on protected pages
        const protectedPages = ['profile.html', 'result.html'];
        const currentPage = window.location.pathname.split('/').pop();

        if (protectedPages.includes(currentPage) && !this.isLoggedIn()) {
            alert('로그인이 필요한 페이지입니다.');
            window.location.href = 'login.html';
        }
    }
};

// Animation on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with animation class
    document.querySelectorAll('.about-card, .step, .result-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Input validation helpers
function validateProfileForm(formData) {
    const errors = [];

    if (!formData.petName || formData.petName.trim().length === 0) {
        errors.push('반려견 이름을 입력해주세요.');
    }

    if (!formData.breed || formData.breed === '') {
        errors.push('견종을 선택해주세요.');
    }

    if (!formData.age || formData.age < 0 || formData.age > 30) {
        errors.push('올바른 나이를 입력해주세요 (0-30세).');
    }

    if (!formData.weight || formData.weight <= 0 || formData.weight > 100) {
        errors.push('올바른 체중을 입력해주세요 (0.1-100kg).');
    }

    if (!formData.gender) {
        errors.push('성별을 선택해주세요.');
    }

    if (!formData.activityLevel || formData.activityLevel === '') {
        errors.push('활동 수준을 선택해주세요.');
    }

    return errors;
}

// Local Storage Management
const StorageManager = {
    // Save user data
    saveUser: function(userData) {
        const users = this.getUsers();
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
    },

    // Get all users
    getUsers: function() {
        const usersStr = localStorage.getItem('users');
        return usersStr ? JSON.parse(usersStr) : [];
    },

    // Find user by email
    findUser: function(email) {
        const users = this.getUsers();
        return users.find(u => u.email === email);
    },

    // Save pet profile
    savePetProfile: function(profileData) {
        const profiles = this.getPetProfiles();
        profiles.push(profileData);
        localStorage.setItem('petProfiles', JSON.stringify(profiles));
    },

    // Get all pet profiles
    getPetProfiles: function() {
        const profilesStr = localStorage.getItem('petProfiles');
        return profilesStr ? JSON.parse(profilesStr) : [];
    },

    // Get user's pet profiles
    getUserPetProfiles: function(userId) {
        const profiles = this.getPetProfiles();
        return profiles.filter(p => p.userId === userId);
    },

    // Clear all data
    clearAll: function() {
        localStorage.removeItem('users');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('petProfiles');
        localStorage.removeItem('petProfile');
        sessionStorage.clear();
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    PetRecipeApp.init();

    // Initialize scroll animations if elements exist
    if (document.querySelector('.about-card') || document.querySelector('.step')) {
        initScrollAnimations();
    }

    // Add form validation feedback
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('invalid', function(e) {
            e.preventDefault();
            this.classList.add('invalid');
        });

        input.addEventListener('input', function() {
            this.classList.remove('invalid');
        });
    });
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Application Error:', e.error);
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PetRecipeApp, StorageManager, validateProfileForm };
}
