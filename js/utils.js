/* ============================================
   Hotel Management System - Shared Utilities
   ============================================ */

/* ----- Authentication ----- */
const Auth = {
    login(email, password, role, subRole) {
        const user = DATA.users.find(u => u.email === email && u.password === password && u.role === role);
        if (!user) return null;
        if (role === 'staff' && user.subRole !== subRole) return null;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        return user;
    },
    logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    },
    getUser() {
        const data = sessionStorage.getItem('currentUser');
        return data ? JSON.parse(data) : null;
    },
    requireAuth(allowedRoles) {
        const user = this.getUser();
        if (!user || !allowedRoles.includes(user.role)) {
            window.location.href = '../index.html';
            return null;
        }
        return user;
    }
};

/* ----- Toast Notifications ----- */
const Toast = {
    container: null,
    init() {
        if (!document.querySelector('.toast-container')) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        } else {
            this.container = document.querySelector('.toast-container');
        }
    },
    show(message, type = 'info') {
        if (!this.container) this.init();
        const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas ${icons[type]}"></i>
            <span class="toast-msg">${message}</span>
            <button class="toast-close" onclick="this.parentElement.classList.add('removing'); setTimeout(()=>this.parentElement.remove(),300)">
                <i class="fas fa-times"></i>
            </button>`;
        this.container.appendChild(toast);
        setTimeout(() => {
            if (toast.parentElement) {
                toast.classList.add('removing');
                setTimeout(() => toast.remove(), 300);
            }
        }, 4000);
    }
};

/* ----- Sidebar Navigation ----- */
function initSidebar() {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.querySelector('.top-header h2');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.dataset.section;
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            sections.forEach(s => {
                s.classList.remove('active');
                if (s.id === target) s.classList.add('active');
            });
            if (pageTitle && item.dataset.title) {
                pageTitle.textContent = item.dataset.title;
            }
            // Close mobile sidebar
            document.querySelector('.sidebar')?.classList.remove('open');
        });
    });

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('open');
        });
    }
}

/* ----- Modal Helpers ----- */
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('show');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('show');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('show');
    }
});

/* ----- Form Validation ----- */
function validateRequired(input) {
    const value = input.value.trim();
    const errorMsg = input.parentElement.querySelector('.error-msg');
    if (!value) {
        input.classList.add('error');
        if (errorMsg) errorMsg.classList.add('show');
        return false;
    }
    input.classList.remove('error');
    if (errorMsg) errorMsg.classList.remove('show');
    return true;
}

function validateEmail(input) {
    const value = input.value.trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errorMsg = input.parentElement.querySelector('.error-msg');
    if (!re.test(value)) {
        input.classList.add('error');
        if (errorMsg) {
            errorMsg.textContent = 'Please enter a valid email';
            errorMsg.classList.add('show');
        }
        return false;
    }
    input.classList.remove('error');
    if (errorMsg) errorMsg.classList.remove('show');
    return true;
}

/* ----- Format Currency ----- */
function formatCurrency(amount) {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 0 })}`;
}

/* ----- Format Date ----- */
function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}
/* ----- Generate ID ----- */
function generateId(prefix) {
    return prefix + String(Math.floor(Math.random() * 9000) + 1000);
}

/* ----- Status Badge Helper ----- */
function statusBadge(status) {
    const map = {
        'available': 'badge-success', 'occupied': 'badge-danger', 'reserved': 'badge-info',
        'maintenance': 'badge-warning', 'clean': 'badge-success', 'dirty': 'badge-danger',
        'dnd': 'badge-purple', 'checked-in': 'badge-info', 'checked-out': 'badge-warning',
        'confirmed': 'badge-success', 'pending': 'badge-warning', 'completed': 'badge-purple',
        'cancelled': 'badge-danger', 'paid': 'badge-success', 'active': 'badge-success',
        'on-leave': 'badge-warning', 'Received': 'badge-info', 'Preparing': 'badge-warning',
        'Ready': 'badge-success', 'Delivered': 'badge-purple', 'in-progress': 'badge-info'
    };
    return `<span class="badge ${map[status] || 'badge-info'}">${status}</span>`;
}

/* ----- Star Rating HTML ----- */
function starRatingHTML(rating, interactive = false) {
    let html = '<div class="star-rating">';
    for (let i = 1; i <= 5; i++) {
        const active = i <= rating ? 'active' : '';
        const click = interactive ? `onclick="setRating(${i})"` : '';
        html += `<i class="fas fa-star ${active}" ${click} data-rating="${i}"></i>`;
    }
    html += '</div>';
    return html;
}

/* ----- PDF Download Stub ----- */
function downloadPDF(title) {
    Toast.show(`Generating ${title}... Download will start shortly.`, 'info');
    setTimeout(() => {
        Toast.show(`${title} downloaded successfully!`, 'success');
    }, 1500);
}

/* ----- Init user info in header ----- */
function initUserHeader(user) {
    const avatarEl = document.querySelector('.user-avatar .avatar');
    const nameEl = document.querySelector('.user-avatar span');
    if (avatarEl && user) avatarEl.textContent = user.avatar || user.name.split(' ').map(n => n[0]).join('');
    if (nameEl && user) nameEl.textContent = user.name;
}

/* ----- Logout handler ----- */
function initLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            Auth.logout();
        });
    }
}
