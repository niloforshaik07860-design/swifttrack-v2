// ==================== SWIFTTRACK PRO API INTEGRATION ====================
// Replace this URL after setting up Cloudflare Tunnel
const API_URL = 'http://localhost:5000';
// After Cloudflare setup, change to: const API_URL = 'https://your-tunnel-name.trycloudflare.com';

// ==================== AUTHENTICATION ====================

async function login(username, password) {
    try {
        const response = await fetch(`${API_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('user', JSON.stringify(data.user));
            return data;
        } else {
            return { success: false, message: data.message };
        }
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, message: 'Connection error. Make sure API is running.' };
    }
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function checkAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    return user;
}

// ==================== DELIVERIES ====================

async function getAllDeliveries() {
    try {
        const response = await fetch(`${API_URL}/api/deliveries`);
        const data = await response.json();
        
        if (data.success) {
            return data.deliveries;
        } else {
            console.error('Error fetching deliveries:', data.message);
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

async function getCustomerDeliveries(customerId) {
    try {
        const response = await fetch(`${API_URL}/api/deliveries/customer/${customerId}`);
        const data = await response.json();
        
        if (data.success) {
            return data.deliveries;
        } else {
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

async function getDriverDeliveries(driverId) {
    try {
        const response = await fetch(`${API_URL}/api/deliveries/driver/${driverId}`);
        const data = await response.json();
        
        if (data.success) {
            return data.deliveries;
        } else {
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

async function createDelivery(deliveryData) {
    try {
        const response = await fetch(`${API_URL}/api/deliveries/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(deliveryData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            return data;
        } else {
            return { success: false, message: data.message };
        }
    } catch (error) {
        console.error('API error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function updateDelivery(deliveryId, updateData) {
    try {
        const response = await fetch(`${API_URL}/api/deliveries/update/${deliveryId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            return { success: true };
        } else {
            return { success: false, message: data.message };
        }
    } catch (error) {
        console.error('API error:', error);
        return { success: false, message: 'Connection error' };
    }
}

// ==================== USERS ====================

async function getAllUsers() {
    try {
        const response = await fetch(`${API_URL}/api/users`);
        const data = await response.json();
        
        if (data.success) {
            return data.users;
        } else {
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

async function getUsersByRole(role) {
    try {
        const response = await fetch(`${API_URL}/api/users/role/${role}`);
        const data = await response.json();
        
        if (data.success) {
            return data.users;
        } else {
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

// ==================== ROUTES ====================

async function getAllRoutes() {
    try {
        const response = await fetch(`${API_URL}/api/routes`);
        const data = await response.json();
        
        if (data.success) {
            return data.routes;
        } else {
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

// ==================== NOTIFICATIONS ====================

async function getNotifications(userId) {
    try {
        const response = await fetch(`${API_URL}/api/notifications/${userId}`);
        const data = await response.json();
        
        if (data.success) {
            return data.notifications;
        } else {
            return [];
        }
    } catch (error) {
        console.error('API error:', error);
        return [];
    }
}

// ==================== STATISTICS ====================

async function getStats() {
    try {
        const response = await fetch(`${API_URL}/api/stats`);
        const data = await response.json();
        
        if (data.success) {
            return data.stats;
        } else {
            return null;
        }
    } catch (error) {
        console.error('API error:', error);
        return null;
    }
}

// ==================== UTILITY FUNCTIONS ====================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB') + ' ' + date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function getStatusBadgeClass(status) {
    switch(status) {
        case 'delivered': return 'badge-success';
        case 'in-transit': return 'badge-info';
        case 'pending': return 'badge-warning';
        case 'active': return 'badge-success';
        case 'inactive': return 'badge-danger';
        default: return 'badge-secondary';
    }
}
