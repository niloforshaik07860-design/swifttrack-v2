import { useState, useEffect } from 'react';
import { LoginScreen } from '@/app/components/LoginScreen';
import { SupplierDashboard } from '@/app/components/SupplierDashboard';
import { ManagerDashboard } from '@/app/components/ManagerDashboard';
import { AdminDashboard } from '@/app/components/AdminDashboard';
import { CustomerDashboard } from '@/app/components/CustomerDashboard';
import { DriverDashboard } from '@/app/components/DriverDashboard';
import { Toaster } from 'sonner';

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [currentView, setCurrentView] = useState<string>('login');

  useEffect(() => {
    const savedUser = localStorage.getItem('swifttrack_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      setCurrentView(user.role);
    }
  }, []);

  const handleLogin = (role: string, userData?: any) => {
    const user = userData || { role };
    setCurrentUser(user);
    setCurrentView(role);
    localStorage.setItem('swifttrack_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    localStorage.removeItem('swifttrack_user');
  };

  return (
    <div className="min-h-screen">
      {currentView === 'login' && <LoginScreen onLogin={handleLogin} />}
      {currentView === 'supplier' && <SupplierDashboard onLogout={handleLogout} currentUser={currentUser} />}
      {currentView === 'manager' && <ManagerDashboard onLogout={handleLogout} currentUser={currentUser} />}
      {currentView === 'admin' && <AdminDashboard onLogout={handleLogout} currentUser={currentUser} />}
      {currentView === 'customer' && <CustomerDashboard onLogout={handleLogout} currentUser={currentUser} />}
      {currentView === 'driver' && <DriverDashboard onLogout={handleLogout} currentUser={currentUser} />}
      <Toaster position="top-right" />
    </div>
  );
}
