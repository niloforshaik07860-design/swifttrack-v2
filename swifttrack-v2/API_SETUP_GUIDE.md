# SwiftTrack Pro - API Connection Guide

## ✅ **SETUP COMPLETE!**

Your SwiftTrack Pro application is now connected to the Flask API via ngrok!

---

## 🔗 **Current Configuration**

- **Frontend URL**: https://swifttrack-pro.vercel.app
- **API URL (ngrok)**: https://nonlethally-pseudomorular-shakia.ngrok-free.dev
- **Backend Location**: C:\SwiftTrackPro\backend
- **Database**: swifttrack_database.xlsx

---

## 🔐 **TEST CREDENTIALS**

Based on your Excel database (Users sheet), you can test login with these users:

### **Administrator**
- **Email**: admin@swifttrack.com  
- **Password**: admin123

### **Manager**
- **Email**: manager@swifttrack.com  
- **Password**: manager123

### **Supplier**
- **Email**: supplier1@company.com  
- **Password**: supplier123

### **Customer**
- **Email**: customer1@email.com  
- **Password**: customer123

### **Driver**
- **Email**: driver1@swifttrack.com  
- **Password**: driver123

---

## 🚀 **How to Keep Everything Running**

### **1. Keep Flask API Running**
```bash
cd C:\SwiftTrackPro\backend
py app.py
```

### **2. Keep ngrok Running (in a separate terminal)**
```bash
cd C:\SwiftTrackPro\backend
ngrok http 5000
```

---

## ⚠️ **IMPORTANT: Ngrok URL Changes**

**Ngrok URLs change every time you restart ngrok!**

If you restart ngrok, you'll get a new URL like `https://xyz123.ngrok-free.dev`

When this happens, you need to:

1. **Update the frontend API configuration**:
   - Edit `/src/config/api.ts`
   - Change `API_BASE_URL` to your new ngrok URL
   - Deploy to Vercel again

---

## 📦 **Deployment Steps**

### **Deploy Updated Frontend to Vercel:**

1. Make sure all changes are committed
2. Push to your GitHub repository
3. Vercel will automatically redeploy

OR manually trigger deployment in Vercel dashboard

---

## 🧪 **Testing the Connection**

### **1. Test API Health**
Open in browser:
```
https://nonlethally-pseudomorular-shakia.ngrok-free.dev/api/health
```

Should return:
```json
{
  "status": "ok",
  "message": "SwiftTrack Pro API is healthy",
  "timestamp": "2026-01-20 01:03:57"
}
```

### **2. Test Login**
Go to: https://swifttrack-pro.vercel.app
1. Click on any role (e.g., Admin)
2. Enter credentials (admin@swifttrack.com / admin123)
3. Click "Sign In"

---

## 📁 **File Structure**

```
C:\SwiftTrackPro\
├── backend/
│   ├── app.py                    # Flask API
│   ├── swifttrack_database.xlsx  # Excel database
│   └── requirements.txt
│
└── frontend/ (deployed to Vercel)
    └── src/
        ├── config/
        │   └── api.ts            # API configuration (UPDATE NGROK URL HERE!)
        └── app/
            └── components/
                ├── LoginScreen.tsx
                ├── AdminDashboard.tsx
                ├── ManagerDashboard.tsx
                ├── SupplierDashboard.tsx
                ├── CustomerDashboard.tsx
                └── DriverDashboard.tsx
```

---

## 🔧 **Troubleshooting**

### **Problem: Login not working**

1. **Check Flask is running**:
   - Look for: `* Running on http://0.0.0.0:5000`

2. **Check ngrok is running**:
   - Look for: `Forwarding https://... -> http://localhost:5000`

3. **Check API health endpoint**:
   ```
   https://your-ngrok-url.ngrok-free.dev/api/health
   ```

4. **Check browser console**:
   - Press F12 in browser
   - Look for errors in Console tab

### **Problem: CORS errors**

- Make sure `flask-cors` is installed:
  ```bash
  pip install flask-cors
  ```

### **Problem: Ngrok connection refused**

- Make sure Flask is running BEFORE starting ngrok
- Make sure you're using `host='0.0.0.0'` in Flask

---

## 🎯 **Next Steps**

Now that your API is connected, you can:

1. ✅ Update other dashboards to fetch real data from the API
2. ✅ Implement delivery creation/update functionality
3. ✅ Add real-time updates
4. ✅ Add more advanced features

---

## 💡 **Pro Tip: Permanent ngrok URL**

**Free ngrok URLs change every restart!**

To get a **permanent URL**, you can:
- Upgrade to ngrok paid plan (starts at $8/month)
- OR use a different tunneling service with static URLs
- OR deploy your Flask API to a cloud service (Heroku, Railway, PythonAnywhere)

---

**Created**: January 20, 2026  
**Status**: ✅ API Connected & Working
