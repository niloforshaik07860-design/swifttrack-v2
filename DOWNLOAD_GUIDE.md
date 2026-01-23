# 📥 SWIFTTRACK PRO - DOWNLOAD & INSTALLATION GUIDE

## 🎯 **WHAT YOU NEED TO DOWNLOAD**

I've created **11 files** for you. Here's how to download and organize them:

---

## 📂 **STEP 1: CREATE FOLDER STRUCTURE**

First, create these folders on your computer:

```
C:\SwiftTrackAPI\
├── frontend\
│   ├── css\
│   └── js\
```

**Commands to run in CMD:**
```bash
mkdir C:\SwiftTrackAPI
mkdir C:\SwiftTrackAPI\frontend
mkdir C:\SwiftTrackAPI\frontend\css
mkdir C:\SwiftTrackAPI\frontend\js
```

---

## 📥 **STEP 2: DOWNLOAD FILES FROM FIGMA MAKE**

In the Figma Make interface (left sidebar), you'll see these files. Download each one:

### **BACKEND FILES** → Save to `C:\SwiftTrackAPI\`

1. **app.py**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\app.py`
   - This is your Flask API server

2. **requirements.txt**
   - Right-click → Download  
   - Save to: `C:\SwiftTrackAPI\requirements.txt`
   - Lists Python packages needed

### **FRONTEND HTML FILES** → Save to `C:\SwiftTrackAPI\frontend\`

3. **login.html**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\login.html`

4. **admin-dashboard.html**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\admin-dashboard.html`

5. **manager-dashboard.html**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\manager-dashboard.html`

6. **supplier-dashboard.html**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\supplier-dashboard.html`

7. **customer-dashboard.html**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\customer-dashboard.html`

8. **driver-dashboard.html**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\driver-dashboard.html`

### **CSS FILE** → Save to `C:\SwiftTrackAPI\frontend\css\`

9. **styles.css**
   - Right-click → Download
   - Save to: `C:\SwiftTrackAPI\frontend\css\styles.css`

### **JAVASCRIPT FILE** → Save to `C:\SwiftTrackAPI\frontend\js\`

10. **api.js**
    - Right-click → Download
    - Save to: `C:\SwiftTrackAPI\frontend\js\api.js`

### **DOCUMENTATION FILES** → Save to `C:\SwiftTrackAPI\`

11. **README.md**
    - Right-click → Download
    - Save to: `C:\SwiftTrackAPI\README.md`
    - Contains complete setup instructions

---

## ✅ **STEP 3: VERIFY FILE STRUCTURE**

After downloading, your folder should look like this:

```
C:\SwiftTrackAPI\
├── app.py ✅
├── requirements.txt ✅
├── README.md ✅
└── frontend\
    ├── login.html ✅
    ├── admin-dashboard.html ✅
    ├── manager-dashboard.html ✅
    ├── supplier-dashboard.html ✅
    ├── customer-dashboard.html ✅
    ├── driver-dashboard.html ✅
    ├── css\
    │   └── styles.css ✅
    └── js\
        └── api.js ✅
```

**Total: 11 files downloaded**

---

## 📊 **STEP 4: CREATE EXCEL DATABASE (MANUAL)**

You need to create one more file manually:

**File:** `swifttrack_data.xlsx`  
**Location:** `C:\SwiftTrackAPI\swifttrack_data.xlsx`

### **How to Create:**

1. Open Microsoft Excel
2. Create a new blank workbook
3. Save as: `swifttrack_data.xlsx` in `C:\SwiftTrackAPI\`
4. Create 5 sheets with these exact names:
   - Users
   - Deliveries
   - Routes
   - Notifications
   - Settings

5. Copy data from the tables below into each sheet:

---

### **SHEET 1: Users**

Copy this table into Sheet 1:

| user_id | username | password | role | full_name | email | phone | status |
|---------|----------|----------|------|-----------|-------|-------|--------|
| U001 | admin@swifttrack.com | admin123 | admin | Admin User | admin@swifttrack.com | +44 7700 900001 | active |
| U002 | manager@swifttrack.com | manager123 | manager | John Manager | manager@swifttrack.com | +44 7700 900002 | active |
| U003 | supplier@swifttrack.com | supplier123 | supplier | ABC Suppliers Ltd | supplier@swifttrack.com | +44 7700 900003 | active |
| U004 | customer@swifttrack.com | customer123 | customer | John Smith | customer@swifttrack.com | +44 7700 900999 | active |
| U005 | driver1@swifttrack.com | driver123 | driver | Mike Johnson | driver1@swifttrack.com | +44 7700 900111 | active |
| U006 | driver2@swifttrack.com | driver123 | driver | Sarah Williams | driver2@swifttrack.com | +44 7700 900456 | active |

---

### **SHEET 2: Deliveries**

Copy this table into Sheet 2:

| delivery_id | tracking_number | customer_id | customer_name | pickup_address | delivery_address | package_type | weight | status | driver_id | driver_name | estimated_delivery | created_date | priority | special_notes |
|-------------|----------------|-------------|---------------|----------------|------------------|--------------|--------|--------|-----------|-------------|-------------------|--------------|----------|---------------|
| DEL-8901 | STK-2024-8901 | U004 | John Smith | 45 Industrial Park, Leeds, LS1 4AP | 12 Rose Avenue, Manchester, M20 3LJ | Electronics | 2.5 kg | in-transit | U005 | Mike Johnson | 2024-01-18 14:00 | 2024-01-17 09:00 | normal | Handle with care |
| DEL-8875 | STK-2024-8875 | U004 | John Smith | 89 Warehouse Road, Birmingham, B1 1AA | 12 Rose Avenue, Manchester, M20 3LJ | Documents | 0.5 kg | delivered | U006 | Sarah Williams | 2024-01-17 11:30 | 2024-01-16 10:00 | urgent | Signed by John Smith |
| DEL-8823 | STK-2024-8823 | U004 | John Smith | 23 Factory Lane, Liverpool, L1 8JQ | 12 Rose Avenue, Manchester, M20 3LJ | Furniture Parts | 15 kg | pending | | Not assigned yet | 2024-01-19 10:00 | 2024-01-17 14:00 | high | Requires signature |

---

### **SHEET 3: Routes**

Copy this table into Sheet 3:

| route_id | route_name | driver_id | driver_name | delivery_ids | total_deliveries | completed | status | start_time | estimated_completion |
|----------|------------|-----------|-------------|--------------|------------------|-----------|--------|------------|---------------------|
| R001 | Manchester Route 1 | U005 | Mike Johnson | DEL-8901 | 1 | 0 | active | 2024-01-18 08:00 | 2024-01-18 17:00 |
| R002 | Leeds Route 1 | U006 | Sarah Williams | DEL-8875 | 1 | 1 | completed | 2024-01-17 09:00 | 2024-01-17 12:00 |

---

### **SHEET 4: Notifications**

Copy this table into Sheet 4:

| notification_id | user_id | message | type | created_date | is_read |
|----------------|---------|---------|------|--------------|---------|
| N001 | U004 | Your delivery DEL-8901 is in transit | delivery_update | 2024-01-18 10:00 | false |
| N002 | U004 | Delivery DEL-8875 has been completed | delivery_update | 2024-01-17 11:25 | true |
| N003 | U005 | New route R001 assigned to you | route_assignment | 2024-01-18 08:00 | false |

---

### **SHEET 5: Settings**

Copy this table into Sheet 5:

| setting_key | setting_value |
|-------------|---------------|
| company_name | SwiftTrack Pro |
| contact_email | support@swifttrack.com |
| contact_phone | +44 800 123 4567 |
| next_delivery_id | 9000 |
| next_route_id | 3 |

---

**Save the Excel file!** ✅

---

## 🐍 **STEP 5: INSTALL PYTHON & PACKAGES**

### **A. Install Python** (if not already installed)

1. Go to https://python.org/downloads
2. Download Python (latest version)
3. **IMPORTANT:** During installation, CHECK "Add Python to PATH"
4. Click Install

### **B. Install Required Packages**

Open Command Prompt (CMD) and run:

```bash
cd C:\SwiftTrackAPI
pip install flask openpyxl flask-cors
```

Wait for installation to complete ✅

---

## ▶️ **STEP 6: TEST THE API LOCALLY**

Run this in CMD:

```bash
cd C:\SwiftTrackAPI
python app.py
```

You should see:
```
* Running on http://0.0.0.0:5000
```

**Test it:**
1. Open browser
2. Go to: http://localhost:5000
3. You should see: "SwiftTrack Pro API is running!"

✅ **API works!** Keep this CMD window open.

---

## 🌐 **STEP 7: TEST FRONTEND LOCALLY**

1. Open Windows Explorer
2. Go to: `C:\SwiftTrackAPI\frontend\`
3. Double-click `login.html`
4. Browser opens with login page
5. Login with:
   - **Email:** customer@swifttrack.com
   - **Password:** customer123
6. You should see the Customer Dashboard!

✅ **Frontend works!**

---

## ☁️ **STEP 8: SETUP CLOUDFLARE TUNNEL** (For Online Access)

Follow the complete guide in `README.md` or `SETUP_COMMANDS.txt`

Quick summary:
1. Download cloudflared.exe
2. Login to Cloudflare
3. Create tunnel
4. Run tunnel
5. Update API_URL in api.js

---

## 📤 **STEP 9: DEPLOY TO NETLIFY**

1. Go to https://netlify.com
2. Sign up (free)
3. Click "Add new site" → "Deploy manually"
4. **Drag the entire `frontend` folder** into Netlify
5. Wait 30 seconds
6. Get your live URL!

---

## ✅ **FINAL CHECKLIST**

- [ ] Downloaded all 11 files from Figma Make
- [ ] Files are in correct folders
- [ ] Created swifttrack_data.xlsx with 5 sheets
- [ ] Installed Python with "Add to PATH"
- [ ] Installed flask, openpyxl, flask-cors
- [ ] API runs successfully (python app.py)
- [ ] Frontend works locally (login.html opens)
- [ ] Setup Cloudflare tunnel (optional)
- [ ] Updated API_URL in api.js
- [ ] Deployed to Netlify

---

## 🎉 **SUCCESS!**

Your SwiftTrack Pro system is now ready!

**Local Access:** http://localhost:5000  
**Netlify URL:** https://your-app-name.netlify.app

**Demo Accounts:**
- Admin: admin@swifttrack.com / admin123
- Customer: customer@swifttrack.com / customer123
- Driver: driver1@swifttrack.com / driver123
- Manager: manager@swifttrack.com / manager123
- Supplier: supplier@swifttrack.com / supplier123

---

## 🆘 **NEED HELP?**

Read these files:
1. **README.md** - Complete detailed guide
2. **SETUP_COMMANDS.txt** - Quick command reference
3. **FILE_LIST.txt** - File descriptions

---

## 📞 **COMMON ISSUES**

**Problem:** "File not found" when running python app.py  
**Solution:** Make sure you're in the correct folder: `cd C:\SwiftTrackAPI`

**Problem:** "pip is not recognized"  
**Solution:** Reinstall Python with "Add to PATH" checked

**Problem:** "Connection error" in frontend  
**Solution:** Make sure Flask API is running (python app.py)

**Problem:** Excel file error  
**Solution:** Make sure file name is exactly `swifttrack_data.xlsx` and has 5 sheets

---

**Happy tracking! 🚚📦**
