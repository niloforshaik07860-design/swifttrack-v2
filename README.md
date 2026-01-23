# 🚚 SwiftTrack Pro - Complete Deployment Guide

## 📁 File Structure

Create this folder structure on your computer:

```
C:\SwiftTrackAPI\
├── app.py
├── requirements.txt
├── swifttrack_data.xlsx
└── frontend\
    ├── login.html
    ├── admin-dashboard.html
    ├── manager-dashboard.html
    ├── supplier-dashboard.html
    ├── customer-dashboard.html
    ├── driver-dashboard.html
    ├── css\
    │   └── styles.css
    └── js\
        └── api.js
```

---

## 📊 STEP 1: CREATE EXCEL DATABASE

1. **Open Microsoft Excel**
2. **Create a new workbook**: Save as `swifttrack_data.xlsx` in `C:\SwiftTrackAPI\`
3. **Create 5 sheets** with the following data:

### Sheet 1: Users
| user_id | username | password | role | full_name | email | phone | status |
|---------|----------|----------|------|-----------|-------|-------|--------|
| U001 | admin@swifttrack.com | admin123 | admin | Admin User | admin@swifttrack.com | +44 7700 900001 | active |
| U002 | manager@swifttrack.com | manager123 | manager | John Manager | manager@swifttrack.com | +44 7700 900002 | active |
| U003 | supplier@swifttrack.com | supplier123 | supplier | ABC Suppliers Ltd | supplier@swifttrack.com | +44 7700 900003 | active |
| U004 | customer@swifttrack.com | customer123 | customer | John Smith | customer@swifttrack.com | +44 7700 900999 | active |
| U005 | driver1@swifttrack.com | driver123 | driver | Mike Johnson | driver1@swifttrack.com | +44 7700 900111 | active |
| U006 | driver2@swifttrack.com | driver123 | driver | Sarah Williams | driver2@swifttrack.com | +44 7700 900456 | active |

### Sheet 2: Deliveries
| delivery_id | tracking_number | customer_id | customer_name | pickup_address | delivery_address | package_type | weight | status | driver_id | driver_name | estimated_delivery | created_date | priority | special_notes |
|-------------|----------------|-------------|---------------|----------------|------------------|--------------|--------|--------|-----------|-------------|-------------------|--------------|----------|---------------|
| DEL-8901 | STK-2024-8901 | U004 | John Smith | 45 Industrial Park, Leeds, LS1 4AP | 12 Rose Avenue, Manchester, M20 3LJ | Electronics | 2.5 kg | in-transit | U005 | Mike Johnson | 2024-01-18 14:00 | 2024-01-17 09:00 | normal | Handle with care |
| DEL-8875 | STK-2024-8875 | U004 | John Smith | 89 Warehouse Road, Birmingham, B1 1AA | 12 Rose Avenue, Manchester, M20 3LJ | Documents | 0.5 kg | delivered | U006 | Sarah Williams | 2024-01-17 11:30 | 2024-01-16 10:00 | urgent | Signed by John Smith |
| DEL-8823 | STK-2024-8823 | U004 | John Smith | 23 Factory Lane, Liverpool, L1 8JQ | 12 Rose Avenue, Manchester, M20 3LJ | Furniture Parts | 15 kg | pending | | Not assigned yet | 2024-01-19 10:00 | 2024-01-17 14:00 | high | Requires signature |

### Sheet 3: Routes
| route_id | route_name | driver_id | driver_name | delivery_ids | total_deliveries | completed | status | start_time | estimated_completion |
|----------|------------|-----------|-------------|--------------|------------------|-----------|--------|------------|---------------------|
| R001 | Manchester Route 1 | U005 | Mike Johnson | DEL-8901 | 1 | 0 | active | 2024-01-18 08:00 | 2024-01-18 17:00 |
| R002 | Leeds Route 1 | U006 | Sarah Williams | DEL-8875 | 1 | 1 | completed | 2024-01-17 09:00 | 2024-01-17 12:00 |

### Sheet 4: Notifications
| notification_id | user_id | message | type | created_date | is_read |
|----------------|---------|---------|------|--------------|---------|
| N001 | U004 | Your delivery DEL-8901 is in transit | delivery_update | 2024-01-18 10:00 | false |
| N002 | U004 | Delivery DEL-8875 has been completed | delivery_update | 2024-01-17 11:25 | true |
| N003 | U005 | New route R001 assigned to you | route_assignment | 2024-01-18 08:00 | false |

### Sheet 5: Settings
| setting_key | setting_value |
|-------------|---------------|
| company_name | SwiftTrack Pro |
| contact_email | support@swifttrack.com |
| contact_phone | +44 800 123 4567 |
| next_delivery_id | 9000 |
| next_route_id | 3 |

---

## 🐍 STEP 2: SETUP PYTHON API

1. **Install Python** (if not installed):
   - Download from https://python.org
   - During installation, CHECK "Add Python to PATH"

2. **Open Command Prompt (CMD)**

3. **Navigate to project folder**:
   ```bash
   cd C:\SwiftTrackAPI
   ```

4. **Install required packages**:
   ```bash
   pip install flask openpyxl flask-cors
   ```

5. **Run the API**:
   ```bash
   python app.py
   ```

   You should see:
   ```
   * Running on http://0.0.0.0:5000
   ```

6. **Test the API**:
   - Open browser: http://localhost:5000
   - You should see: "SwiftTrack Pro API is running!"

✅ **Keep this CMD window open!** The API must be running.

---

## ☁️ STEP 3: SETUP CLOUDFLARE TUNNEL

1. **Download Cloudflared**:
   - Go to: https://github.com/cloudflare/cloudflared/releases
   - Download: `cloudflared-windows-amd64.exe`
   - Rename to: `cloudflared.exe`
   - Move to: `C:\cloudflared.exe`

2. **Open NEW Command Prompt as Administrator**:
   - Press Windows Key
   - Type: `cmd`
   - Right-click → "Run as Administrator"

3. **Install Cloudflare Service**:
   ```bash
   cd C:\
   cloudflared service install
   ```

4. **Login to Cloudflare**:
   ```bash
   cloudflared tunnel login
   ```
   - Browser will open → Login to Cloudflare → Authorize

5. **Create Tunnel**:
   ```bash
   cloudflared tunnel create swifttrack-api
   ```
   - **COPY THE TUNNEL ID** that appears (e.g., `abc123-def456-ghi789`)

6. **Create config.yml**:
   - Go to: `C:\Users\YourUsername\.cloudflared\`
   - Create file: `config.yml`
   - Paste this (replace `<TUNNEL-ID>` with your actual ID):

   ```yaml
   tunnel: <TUNNEL-ID>
   credentials-file: C:/Users/YourUsername/.cloudflared/<TUNNEL-ID>.json

   ingress:
     - hostname: swifttrack-api.yourdomain.com
       service: http://localhost:5000
     - service: http_status:404
   ```

7. **Run the Tunnel**:
   ```bash
   cloudflared tunnel run swifttrack-api
   ```

   ✅ **Keep this CMD window open!** The tunnel must be running.

8. **Get your public URL**:
   - Option A: Free subdomain (automatically provided)
   - Option B: Custom domain (configure DNS in Cloudflare dashboard)

---

## 🌐 STEP 4: CONFIGURE FRONTEND

1. **Update API URL** in `frontend/js/api.js`:
   - Open: `C:\SwiftTrackAPI\frontend\js\api.js`
   - Find line 3:
     ```javascript
     const API_URL = 'http://localhost:5000';
     ```
   - Replace with your Cloudflare tunnel URL:
     ```javascript
     const API_URL = 'https://your-tunnel-name.trycloudflare.com';
     ```

---

## 📤 STEP 5: DEPLOY TO NETLIFY

1. **Go to Netlify**:
   - Visit: https://netlify.com
   - Sign up (free)

2. **Deploy**:
   - Click: "Add new site" → "Deploy manually"
   - **Drag and drop** the `C:\SwiftTrackAPI\frontend\` folder
   - Wait 30 seconds

3. **Get your live URL**:
   - Example: `https://swifttrack-pro-abc123.netlify.app`

---

## 🎉 STEP 6: TEST YOUR APP

1. **Open your Netlify URL** in browser

2. **Login with demo accounts**:
   - **Admin**: admin@swifttrack.com / admin123
   - **Manager**: manager@swifttrack.com / manager123
   - **Supplier**: supplier@swifttrack.com / supplier123
   - **Customer**: customer@swifttrack.com / customer123
   - **Driver**: driver1@swifttrack.com / driver123

3. **Test features**:
   - Book new deliveries (Customer/Supplier)
   - View all deliveries (Admin/Manager)
   - Manage deliveries (Driver)
   - Update delivery status (Admin)

---

## 🔧 TROUBLESHOOTING

### Problem: "Connection error" when logging in
**Solution**: 
- Make sure Flask API is running (`python app.py`)
- Make sure Cloudflare tunnel is running
- Check API_URL in `api.js` matches your tunnel URL

### Problem: Excel file not found
**Solution**: 
- Make sure `swifttrack_data.xlsx` is in `C:\SwiftTrackAPI\`
- Check file name is exactly: `swifttrack_data.xlsx`

### Problem: "Module not found" error
**Solution**: 
```bash
pip install flask openpyxl flask-cors
```

### Problem: Can't access API from Netlify
**Solution**: 
- Check CORS is enabled in Flask (already included in app.py)
- Update API_URL in api.js to use HTTPS tunnel URL

---

## 📝 IMPORTANT NOTES

1. **Two CMD windows must stay open**:
   - Window 1: `python app.py` (Flask API)
   - Window 2: `cloudflared tunnel run swifttrack-api` (Tunnel)

2. **If you restart your computer**:
   - Re-run Flask API: `python app.py`
   - Re-run Cloudflare tunnel: `cloudflared tunnel run swifttrack-api`

3. **Data persistence**:
   - All data saved in Excel file
   - Changes are permanent
   - Backup `swifttrack_data.xlsx` regularly

---

## 🎯 DEMO CREDENTIALS

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@swifttrack.com | admin123 |
| Manager | manager@swifttrack.com | manager123 |
| Supplier | supplier@swifttrack.com | supplier123 |
| Customer | customer@swifttrack.com | customer123 |
| Driver | driver1@swifttrack.com | driver123 |

---

## 📞 SUPPORT

If you encounter issues:
1. Check all CMD windows are running
2. Verify Excel file exists and has correct data
3. Check API_URL in api.js is correct
4. Test API directly: http://localhost:5000

---

## ✅ CHECKLIST

- [ ] Excel file created with all 5 sheets
- [ ] Python installed and packages installed
- [ ] Flask API running (http://localhost:5000 works)
- [ ] Cloudflare tunnel created and running
- [ ] Frontend API_URL updated with tunnel URL
- [ ] Frontend deployed to Netlify
- [ ] Can login and use the system

---

**Congratulations! Your SwiftTrack Pro system is now live! 🎉**
