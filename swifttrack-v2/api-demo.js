// ==================== SWIFTTRACK PRO - DEMO MODE ====================
// This version works WITHOUT the Python API - Perfect for Vercel deployment!
// Uses hardcoded demo data and localStorage

const DEMO_MODE = true; // Set to false when API is ready

// ==================== DEMO CREDENTIALS ====================
const DEMO_USERS = {
    'admin': {
        username: 'admin',
        password: 'admin123',
        user_id: 'USR-001',
        role: 'admin',
        full_name: 'Admin User',
        email: 'admin@swifttrack.com',
        phone: '+44 20 1234 5678',
        status: 'active'
    },
    'manager': {
        username: 'manager',
        password: 'manager123',
        user_id: 'USR-002',
        role: 'manager',
        full_name: 'Sarah Johnson',
        email: 'sarah@swifttrack.com',
        phone: '+44 20 1234 5679',
        status: 'active'
    },
    'supplier': {
        username: 'supplier',
        password: 'supplier123',
        user_id: 'USR-003',
        role: 'supplier',
        full_name: 'Global Supplies Ltd',
        email: 'contact@globalsupplies.com',
        phone: '+44 20 1234 5680',
        status: 'active'
    },
    'customer': {
        username: 'customer',
        password: 'customer123',
        user_id: 'USR-004',
        role: 'customer',
        full_name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+44 7700 900123',
        status: 'active'
    },
    'driver': {
        username: 'driver',
        password: 'driver123',
        user_id: 'USR-005',
        role: 'driver',
        full_name: 'Mike Brown',
        email: 'mike.brown@swifttrack.com',
        phone: '+44 7700 900124',
        status: 'active'
    }
};

// ==================== DEMO DATA ====================
const DEMO_DELIVERIES = [
    {
        delivery_id: 'DEL-001',
        tracking_number: 'STK-2024-001',
        customer_id: 'USR-004',
        customer_name: 'John Smith',
        pickup_address: '123 Warehouse St, London, E1 6AN',
        delivery_address: '45 High Street, Manchester, M1 1AD',
        package_type: 'Electronics',
        weight: 5.2,
        status: 'in-transit',
        driver_id: 'USR-005',
        driver_name: 'Mike Brown',
        estimated_delivery: '2024-01-20 14:30',
        created_date: '2024-01-19 09:00',
        priority: 'high',
        special_notes: 'Handle with care - fragile items'
    },
    {
        delivery_id: 'DEL-002',
        tracking_number: 'STK-2024-002',
        customer_id: 'USR-004',
        customer_name: 'John Smith',
        pickup_address: '78 Distribution Center, Birmingham, B2 4QA',
        delivery_address: '45 High Street, Manchester, M1 1AD',
        package_type: 'Documents',
        weight: 0.5,
        status: 'delivered',
        driver_id: 'USR-005',
        driver_name: 'Mike Brown',
        estimated_delivery: '2024-01-19 10:00',
        created_date: '2024-01-18 15:30',
        priority: 'normal',
        special_notes: 'Signature required'
    },
    {
        delivery_id: 'DEL-003',
        tracking_number: 'STK-2024-003',
        customer_id: 'USR-006',
        customer_name: 'Emma Wilson',
        pickup_address: '56 Factory Road, Leeds, LS1 2TW',
        delivery_address: '12 Park Lane, Bristol, BS1 5TR',
        package_type: 'Furniture',
        weight: 25.0,
        status: 'pending',
        driver_id: '',
        driver_name: 'Not assigned yet',
        estimated_delivery: '2024-01-21 16:00',
        created_date: '2024-01-19 11:20',
        priority: 'normal',
        special_notes: ''
    },
    {
        delivery_id: 'DEL-004',
        tracking_number: 'STK-2024-004',
        customer_id: 'USR-007',
        customer_name: 'TechCorp Industries',
        pickup_address: '90 Tech Park, Cambridge, CB1 2JT',
        delivery_address: '234 Business Ave, Edinburgh, EH1 3EG',
        package_type: 'Equipment',
        weight: 15.8,
        status: 'in-transit',
        driver_id: 'USR-008',
        driver_name: 'David Lee',
        estimated_delivery: '2024-01-20 17:45',
        created_date: '2024-01-19 08:15',
        priority: 'urgent',
        special_notes: 'Call before delivery'
    },
    {
        delivery_id: 'DEL-005',
        tracking_number: 'STK-2024-005',
        customer_id: 'USR-004',
        customer_name: 'John Smith',
        pickup_address: '123 Warehouse St, London, E1 6AN',
        delivery_address: '45 High Street, Manchester, M1 1AD',
        package_type: 'Clothing',
        weight: 3.0,
        status: 'pending',
        driver_id: '',
        driver_name: 'Not assigned yet',
        estimated_delivery: '2024-01-22 12:00',
        created_date: '2024-01-19 13:00',
        priority: 'normal',
        special_notes: ''
    }
];

const DEMO_USERS_LIST = [
    {
        user_id: 'USR-001',
        username: 'admin',
        role: 'admin',
        full_name: 'Admin User',
        email: 'admin@swifttrack.com',
        phone: '+44 20 1234 5678',
        status: 'active'
    },
    {
        user_id: 'USR-005',
        username: 'driver1',
        role: 'driver',
        full_name: 'Mike Brown',
        email: 'mike.brown@swifttrack.com',
        phone: '+44 7700 900124',
        status: 'active'
    },
    {
        user_id: 'USR-008',
        username: 'driver2',
        role: 'driver',
        full_name: 'David Lee',
        email: 'david.lee@swifttrack.com',
        phone: '+44 7700 900125',
        status: 'active'
    }
];

// ==================== AUTHENTICATION ====================

async function login(username, password) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (DEMO_MODE) {
        // Check demo credentials
        if (DEMO_USERS[username] && DEMO_USERS[username].password === password) {
            const user = { ...DEMO_USERS[username] };
            delete user.password; // Remove password before storing
            localStorage.setItem('user', JSON.stringify(user));
            return { success: true, message: 'Login successful (DEMO MODE)', user };
        } else {
            return { success: false, message: 'Invalid credentials. Try: admin/admin123, manager/manager123, customer/customer123, driver/driver123, supplier/supplier123' };
        }
    }
    
    // Real API code (for when API is ready)
    try {
        const response = await fetch(`${API_URL}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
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
        return { success: false, message: 'Connection error. Using demo mode.' };
    }
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function checkAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'index.html';
        return null;
    }
    return user;
}

// ==================== DELIVERIES ====================

async function getAllDeliveries() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (DEMO_MODE) {
        return DEMO_DELIVERIES;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/deliveries`);
        const data = await response.json();
        return data.success ? data.deliveries : [];
    } catch (error) {
        console.error('API error:', error);
        return DEMO_DELIVERIES; // Fallback to demo data
    }
}

async function getCustomerDeliveries(customerId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (DEMO_MODE) {
        return DEMO_DELIVERIES.filter(d => d.customer_id === customerId);
    }
    
    try {
        const response = await fetch(`${API_URL}/api/deliveries/customer/${customerId}`);
        const data = await response.json();
        return data.success ? data.deliveries : [];
    } catch (error) {
        console.error('API error:', error);
        return DEMO_DELIVERIES.filter(d => d.customer_id === customerId);
    }
}

async function getDriverDeliveries(driverId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (DEMO_MODE) {
        return DEMO_DELIVERIES.filter(d => d.driver_id === driverId);
    }
    
    try {
        const response = await fetch(`${API_URL}/api/deliveries/driver/${driverId}`);
        const data = await response.json();
        return data.success ? data.deliveries : [];
    } catch (error) {
        console.error('API error:', error);
        return DEMO_DELIVERIES.filter(d => d.driver_id === driverId);
    }
}

async function createDelivery(deliveryData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (DEMO_MODE) {
        const newDelivery = {
            delivery_id: `DEL-${String(DEMO_DELIVERIES.length + 1).padStart(3, '0')}`,
            tracking_number: `STK-2024-${String(DEMO_DELIVERIES.length + 1).padStart(3, '0')}`,
            ...deliveryData,
            status: 'pending',
            driver_id: '',
            driver_name: 'Not assigned yet',
            created_date: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };
        DEMO_DELIVERIES.push(newDelivery);
        return { 
            success: true, 
            message: 'Delivery created successfully (DEMO MODE)',
            delivery_id: newDelivery.delivery_id,
            tracking_number: newDelivery.tracking_number
        };
    }
    
    try {
        const response = await fetch(`${API_URL}/api/deliveries/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(deliveryData)
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API error:', error);
        return { success: false, message: 'Connection error' };
    }
}

async function updateDelivery(deliveryId, updateData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (DEMO_MODE) {
        const delivery = DEMO_DELIVERIES.find(d => d.delivery_id === deliveryId);
        if (delivery) {
            Object.assign(delivery, updateData);
            return { success: true, message: 'Delivery updated (DEMO MODE)' };
        }
        return { success: false, message: 'Delivery not found' };
    }
    
    try {
        const response = await fetch(`${API_URL}/api/deliveries/update/${deliveryId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updateData)
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API error:', error);
        return { success: false, message: 'Connection error' };
    }
}

// ==================== USERS ====================

async function getAllUsers() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (DEMO_MODE) {
        return DEMO_USERS_LIST;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/users`);
        const data = await response.json();
        return data.success ? data.users : [];
    } catch (error) {
        console.error('API error:', error);
        return DEMO_USERS_LIST;
    }
}

async function getUsersByRole(role) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (DEMO_MODE) {
        return DEMO_USERS_LIST.filter(u => u.role === role);
    }
    
    try {
        const response = await fetch(`${API_URL}/api/users/role/${role}`);
        const data = await response.json();
        return data.success ? data.users : [];
    } catch (error) {
        console.error('API error:', error);
        return DEMO_USERS_LIST.filter(u => u.role === role);
    }
}

// ==================== STATISTICS ====================

async function getStats() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (DEMO_MODE) {
        const total = DEMO_DELIVERIES.length;
        const pending = DEMO_DELIVERIES.filter(d => d.status === 'pending').length;
        const in_transit = DEMO_DELIVERIES.filter(d => d.status === 'in-transit').length;
        const delivered = DEMO_DELIVERIES.filter(d => d.status === 'delivered').length;
        
        return { total_deliveries: total, pending, in_transit, delivered };
    }
    
    try {
        const response = await fetch(`${API_URL}/api/stats`);
        const data = await response.json();
        return data.success ? data.stats : null;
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
