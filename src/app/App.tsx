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
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('swifttrack_user');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setCurrentView(user.role);
      }
    } catch (err) {
      console.error('Error loading saved user:', err);
      localStorage.removeItem('swifttrack_user');
    }
  }, []);

  const handleLogin = (role: string, userData?: any) => {
    try {
      const user = userData || { role };
      setCurrentUser(user);
      setCurrentView(role);
      localStorage.setItem('swifttrack_user', JSON.stringify(user));
    } catch (err) {
      console.error('Error during login:', err);
      setError('Login failed. Please try again.');
    }
  };

  const handleLogout = () => {
    try {
      setCurrentUser(null);
      setCurrentView('login');
      localStorage.removeItem('swifttrack_user');
    } catch (err) {
      console.error('Error during logout:', err);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md">
          <h2 className="text-xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={() => {
              setError(null);
              setCurrentView('login');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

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