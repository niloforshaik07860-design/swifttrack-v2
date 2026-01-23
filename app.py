from flask import Flask, request, jsonify
from flask_cors import CORS
from openpyxl import load_workbook
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Excel file path
EXCEL_FILE = 'swifttrack_database.xlsx'

# Helper function to load Excel workbook
def load_excel():
    if not os.path.exists(EXCEL_FILE):
        return None
    return load_workbook(EXCEL_FILE)

# Helper function to save Excel workbook
def save_excel(wb):
    wb.save(EXCEL_FILE)

# ==================== AUTHENTICATION ====================

@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        users_sheet = wb['Users']
        
        # Check credentials
        for row in users_sheet.iter_rows(min_row=2, values_only=False):
            if row[1].value == username and row[2].value == password:
                user_data = {
                    'user_id': row[0].value,
                    'username': row[1].value,
                    'full_name': row[3].value,
                    'email': row[4].value,
                    'phone': row[5].value,
                    'role': row[6].value,
                    'status': row[7].value
                }
                
                # Update last login
                row[9].value = datetime.now().strftime('%Y-%m-%d')
                save_excel(wb)
                
                return jsonify({
                    'success': True,
                    'message': 'Login successful',
                    'user': user_data
                })
        
        return jsonify({'success': False, 'message': 'Invalid credentials'}), 401
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== DELIVERIES ====================

@app.route('/api/deliveries', methods=['GET'])
def get_deliveries():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        deliveries_sheet = wb['Deliveries']
        deliveries = []
        
        for row in deliveries_sheet.iter_rows(min_row=2, values_only=True):
            delivery = {
                'delivery_id': row[0],
                'tracking_number': row[1],
                'customer_id': row[2],
                'supplier_id': row[3],
                'driver_id': row[4],
                'route_id': row[5],
                'pickup_address': row[6],
                'delivery_address': row[7],
                'status': row[8],
                'priority': row[9],
                'weight_kg': row[10],
                'package_type': row[11],
                'created_date': row[12],
                'pickup_date': row[13],
                'delivery_date': row[14],
                'notes': row[15]
            }
            deliveries.append(delivery)
        
        return jsonify({'success': True, 'deliveries': deliveries})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/deliveries/customer/<int:customer_id>', methods=['GET'])
def get_customer_deliveries(customer_id):
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        deliveries_sheet = wb['Deliveries']
        deliveries = []
        
        for row in deliveries_sheet.iter_rows(min_row=2, values_only=True):
            if row[2] == customer_id:  # customer_id column
                delivery = {
                    'delivery_id': row[0],
                    'tracking_number': row[1],
                    'customer_id': row[2],
                    'supplier_id': row[3],
                    'driver_id': row[4],
                    'route_id': row[5],
                    'pickup_address': row[6],
                    'delivery_address': row[7],
                    'status': row[8],
                    'priority': row[9],
                    'weight_kg': row[10],
                    'package_type': row[11],
                    'created_date': row[12],
                    'pickup_date': row[13],
                    'delivery_date': row[14],
                    'notes': row[15]
                }
                deliveries.append(delivery)
        
        return jsonify({'success': True, 'deliveries': deliveries})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/deliveries/driver/<int:driver_id>', methods=['GET'])
def get_driver_deliveries(driver_id):
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        deliveries_sheet = wb['Deliveries']
        deliveries = []
        
        for row in deliveries_sheet.iter_rows(min_row=2, values_only=True):
            if row[4] == driver_id:  # driver_id column
                delivery = {
                    'delivery_id': row[0],
                    'tracking_number': row[1],
                    'customer_id': row[2],
                    'supplier_id': row[3],
                    'driver_id': row[4],
                    'route_id': row[5],
                    'pickup_address': row[6],
                    'delivery_address': row[7],
                    'status': row[8],
                    'priority': row[9],
                    'weight_kg': row[10],
                    'package_type': row[11],
                    'created_date': row[12],
                    'pickup_date': row[13],
                    'delivery_date': row[14],
                    'notes': row[15]
                }
                deliveries.append(delivery)
        
        return jsonify({'success': True, 'deliveries': deliveries})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/deliveries/create', methods=['POST'])
def create_delivery():
    try:
        data = request.json
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        deliveries_sheet = wb['Deliveries']
        
        # Get next delivery ID
        max_id = 0
        for row in deliveries_sheet.iter_rows(min_row=2, values_only=True):
            if row[0] and row[0] > max_id:
                max_id = row[0]
        
        next_id = max_id + 1
        tracking_number = f"TRK{1000 + next_id}"
        
        # Add new delivery
        new_row = [
            next_id,
            tracking_number,
            data.get('customer_id'),
            data.get('supplier_id'),
            data.get('driver_id', ''),
            data.get('route_id', ''),
            data.get('pickup_address'),
            data.get('delivery_address'),
            'pending',  # Default status
            data.get('priority', 'medium'),
            data.get('weight_kg', 0),
            data.get('package_type', 'parcel'),
            datetime.now().strftime('%Y-%m-%d'),
            data.get('pickup_date'),
            data.get('delivery_date'),
            data.get('notes', '')
        ]
        
        deliveries_sheet.append(new_row)
        save_excel(wb)
        
        return jsonify({
            'success': True,
            'message': 'Delivery created successfully',
            'delivery_id': next_id,
            'tracking_number': tracking_number
        })
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/deliveries/update/<int:delivery_id>', methods=['PUT'])
def update_delivery(delivery_id):
    try:
        data = request.json
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        deliveries_sheet = wb['Deliveries']
        
        # Find and update delivery
        found = False
        for row in deliveries_sheet.iter_rows(min_row=2, values_only=False):
            if row[0].value == delivery_id:
                # Update fields that are provided
                if 'status' in data:
                    row[8].value = data['status']
                if 'driver_id' in data:
                    row[4].value = data['driver_id']
                if 'route_id' in data:
                    row[5].value = data['route_id']
                if 'pickup_date' in data:
                    row[13].value = data['pickup_date']
                if 'delivery_date' in data:
                    row[14].value = data['delivery_date']
                if 'notes' in data:
                    row[15].value = data['notes']
                
                found = True
                break
        
        if found:
            save_excel(wb)
            return jsonify({'success': True, 'message': 'Delivery updated successfully'})
        else:
            return jsonify({'success': False, 'message': 'Delivery not found'}), 404
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== USERS ====================

@app.route('/api/users', methods=['GET'])
def get_users():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        users_sheet = wb['Users']
        users = []
        
        for row in users_sheet.iter_rows(min_row=2, values_only=True):
            user = {
                'user_id': row[0],
                'username': row[1],
                'full_name': row[3],
                'email': row[4],
                'phone': row[5],
                'role': row[6],
                'status': row[7],
                'created_date': row[8],
                'last_login': row[9]
            }
            users.append(user)
        
        return jsonify({'success': True, 'users': users})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/api/users/role/<role>', methods=['GET'])
def get_users_by_role(role):
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        users_sheet = wb['Users']
        users = []
        
        for row in users_sheet.iter_rows(min_row=2, values_only=True):
            if row[6] == role:  # role column
                user = {
                    'user_id': row[0],
                    'username': row[1],
                    'full_name': row[3],
                    'email': row[4],
                    'phone': row[5],
                    'role': row[6],
                    'status': row[7],
                    'created_date': row[8],
                    'last_login': row[9]
                }
                users.append(user)
        
        return jsonify({'success': True, 'users': users})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== CUSTOMERS ====================

@app.route('/api/customers', methods=['GET'])
def get_customers():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        customers_sheet = wb['Customers']
        customers = []
        
        for row in customers_sheet.iter_rows(min_row=2, values_only=True):
            customer = {
                'customer_id': row[0],
                'customer_name': row[1],
                'company_name': row[2],
                'email': row[3],
                'phone': row[4],
                'address': row[5],
                'city': row[6],
                'postcode': row[7],
                'country': row[8],
                'status': row[9],
                'created_date': row[10]
            }
            customers.append(customer)
        
        return jsonify({'success': True, 'customers': customers})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== SUPPLIERS ====================

@app.route('/api/suppliers', methods=['GET'])
def get_suppliers():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        suppliers_sheet = wb['Suppliers']
        suppliers = []
        
        for row in suppliers_sheet.iter_rows(min_row=2, values_only=True):
            supplier = {
                'supplier_id': row[0],
                'supplier_name': row[1],
                'company_name': row[2],
                'email': row[3],
                'phone': row[4],
                'address': row[5],
                'city': row[6],
                'postcode': row[7],
                'country': row[8],
                'status': row[9],
                'created_date': row[10]
            }
            suppliers.append(supplier)
        
        return jsonify({'success': True, 'suppliers': suppliers})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== VEHICLES ====================

@app.route('/api/vehicles', methods=['GET'])
def get_vehicles():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        vehicles_sheet = wb['Vehicles']
        vehicles = []
        
        for row in vehicles_sheet.iter_rows(min_row=2, values_only=True):
            vehicle = {
                'vehicle_id': row[0],
                'driver_id': row[1],
                'registration_number': row[2],
                'vehicle_type': row[3],
                'make_model': row[4],
                'capacity_kg': row[5],
                'fuel_type': row[6],
                'status': row[7],
                'last_service_date': row[8]
            }
            vehicles.append(vehicle)
        
        return jsonify({'success': True, 'vehicles': vehicles})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== ROUTES ====================

@app.route('/api/routes', methods=['GET'])
def get_routes():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        routes_sheet = wb['Routes']
        routes = []
        
        for row in routes_sheet.iter_rows(min_row=2, values_only=True):
            route = {
                'route_id': row[0],
                'route_name': row[1],
                'start_location': row[2],
                'end_location': row[3],
                'distance_km': row[4],
                'estimated_duration_hours': row[5],
                'status': row[6],
                'assigned_driver_id': row[7]
            }
            routes.append(route)
        
        return jsonify({'success': True, 'routes': routes})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== STATISTICS ====================

@app.route('/api/stats', methods=['GET'])
def get_stats():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        deliveries_sheet = wb['Deliveries']
        
        total = 0
        pending = 0
        in_transit = 0
        delivered = 0
        picked_up = 0
        
        for row in deliveries_sheet.iter_rows(min_row=2, values_only=True):
            total += 1
            status = row[8]
            if status == 'pending':
                pending += 1
            elif status == 'in_transit':
                in_transit += 1
            elif status == 'delivered':
                delivered += 1
            elif status == 'picked_up':
                picked_up += 1
        
        stats = {
            'total_deliveries': total,
            'pending': pending,
            'in_transit': in_transit,
            'delivered': delivered,
            'picked_up': picked_up
        }
        
        return jsonify({'success': True, 'stats': stats})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== AUDIT LOG ====================

@app.route('/api/audit-log', methods=['GET'])
def get_audit_log():
    try:
        wb = load_excel()
        if not wb:
            return jsonify({'success': False, 'message': 'Database not found'}), 500
        
        audit_sheet = wb['Audit_Log']
        logs = []
        
        for row in audit_sheet.iter_rows(min_row=2, values_only=True):
            log = {
                'log_id': row[0],
                'user_id': row[1],
                'action': row[2],
                'table_name': row[3],
                'record_id': row[4],
                'old_value': row[5],
                'new_value': row[6],
                'timestamp': row[7]
            }
            logs.append(log)
        
        return jsonify({'success': True, 'logs': logs})
    
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

# ==================== MAIN ====================

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'ok',
        'message': 'SwiftTrack Pro API is healthy',
        'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    })

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        'message': 'SwiftTrack Pro API is running!',
        'version': '1.0',
        'endpoints': {
            'health': '/api/health',
            'login': '/api/login',
            'deliveries': '/api/deliveries',
            'users': '/api/users',
            'customers': '/api/customers',
            'suppliers': '/api/suppliers',
            'vehicles': '/api/vehicles',
            'routes': '/api/routes',
            'stats': '/api/stats',
            'audit_log': '/api/audit-log'
        }
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)