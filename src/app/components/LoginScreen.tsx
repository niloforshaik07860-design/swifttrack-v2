import { useState } from 'react';
import { Truck, Shield, Users, Package, ShoppingBag } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { toast } from 'sonner';

interface LoginScreenProps {
  onLogin: (role: string, userData?: any) => void;
}

const roles = [
  { 
    id: 'admin', 
    label: 'Administrator', 
    icon: Shield, 
    credentials: { username: 'admin', password: 'admin123' }
  },
  { 
    id: 'manager', 
    label: 'Manager', 
    icon: Users, 
    credentials: { username: 'manager', password: 'manager123' }
  },
  { 
    id: 'supplier', 
    label: 'Supplier', 
    icon: Package, 
    credentials: { username: 'supplier', password: 'supplier123' }
  },
  { 
    id: 'customer', 
    label: 'Customer', 
    icon: ShoppingBag, 
    credentials: { username: 'customer', password: 'customer123' }
  },
  { 
    id: 'driver', 
    label: 'Driver', 
    icon: Truck, 
    credentials: { username: 'driver', password: 'driver123' }
  },
];

const roleColors = {
  admin: { from: '#9333ea', via: '#ec4899', to: '#ef4444' },
  manager: { from: '#2563eb', via: '#06b6d4', to: '#14b8a6' },
  supplier: { from: '#ea580c', via: '#f59e0b', to: '#eab308' },
  customer: { from: '#4f46e5', via: '#a855f7', to: '#ec4899' },
  driver: { from: '#16a34a', via: '#10b981', to: '#14b8a6' }
};

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    setShowLoginForm(true);
    setUsername('');
    setPassword('');
  };

  const handleBack = () => {
    setShowLoginForm(false);
    setSelectedRole('');
    setUsername('');
    setPassword('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    const role = roles.find(r => r.id === selectedRole);
    if (role && username === role.credentials.username && password === role.credentials.password) {
      toast.success(`Welcome, ${role.label}!`);
      onLogin(selectedRole, { username, name: role.label, role: selectedRole });
    } else {
      toast.error('Invalid credentials!');
      setIsLoading(false);
    }
  };

  const selectedRoleData = roles.find(r => r.id === selectedRole);
  const selectedColors = selectedRole ? roleColors[selectedRole as keyof typeof roleColors] : null;

  return (
    <div style={{
      backgroundImage: showLoginForm && selectedColors 
        ? `linear-gradient(135deg, ${selectedColors.from} 0%, ${selectedColors.via} 50%, ${selectedColors.to} 100%)`
        : 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
      minHeight: '100vh',
      padding: '32px'
    }}>
      <div style={{ 
        maxWidth: '1536px', 
        margin: '0 auto',
        paddingTop: '80px'
      }}>
        
        {!showLoginForm ? (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '20px',
                marginBottom: '16px'
              }}>
                <Truck size={64} color="#ffffff" strokeWidth={2} />
                <h1 style={{ 
                  fontSize: '60px', 
                  fontWeight: '700', 
                  color: '#ffffff',
                  margin: '0',
                  letterSpacing: '-1px'
                }}>SwiftTrack Pro</h1>
              </div>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.9)', 
                fontSize: '22px',
                margin: '0',
                fontWeight: '300'
              }}>Delivery & Logistics Management System</p>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(5, 1fr)', 
              gap: '28px'
            }}>
              <div
                onClick={() => handleRoleSelect('admin')}
                style={{ 
                  backgroundImage: `linear-gradient(135deg, ${roleColors.admin.from} 0%, ${roleColors.admin.via} 50%, ${roleColors.admin.to} 100%)`,
                  borderRadius: '20px',
                  padding: '40px 24px',
                  cursor: 'pointer',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  border: '3px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
                }}
              >
                <Shield size={72} color="#ffffff" strokeWidth={2} style={{ margin: '0 auto 20px' }} />
                <h3 style={{ fontSize: '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 8px 0' }}>Administrator</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', margin: '0' }}>Click to login</p>
              </div>

              <div
                onClick={() => handleRoleSelect('manager')}
                style={{ 
                  backgroundImage: `linear-gradient(135deg, ${roleColors.manager.from} 0%, ${roleColors.manager.via} 50%, ${roleColors.manager.to} 100%)`,
                  borderRadius: '20px',
                  padding: '40px 24px',
                  cursor: 'pointer',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  border: '3px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
                }}
              >
                <Users size={72} color="#ffffff" strokeWidth={2} style={{ margin: '0 auto 20px' }} />
                <h3 style={{ fontSize: '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 8px 0' }}>Manager</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', margin: '0' }}>Click to login</p>
              </div>

              <div
                onClick={() => handleRoleSelect('supplier')}
                style={{ 
                  backgroundImage: `linear-gradient(135deg, ${roleColors.supplier.from} 0%, ${roleColors.supplier.via} 50%, ${roleColors.supplier.to} 100%)`,
                  borderRadius: '20px',
                  padding: '40px 24px',
                  cursor: 'pointer',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  border: '3px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
                }}
              >
                <Package size={72} color="#ffffff" strokeWidth={2} style={{ margin: '0 auto 20px' }} />
                <h3 style={{ fontSize: '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 8px 0' }}>Supplier</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', margin: '0' }}>Click to login</p>
              </div>

              <div
                onClick={() => handleRoleSelect('customer')}
                style={{ 
                  backgroundImage: `linear-gradient(135deg, ${roleColors.customer.from} 0%, ${roleColors.customer.via} 50%, ${roleColors.customer.to} 100%)`,
                  borderRadius: '20px',
                  padding: '40px 24px',
                  cursor: 'pointer',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  border: '3px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
                }}
              >
                <ShoppingBag size={72} color="#ffffff" strokeWidth={2} style={{ margin: '0 auto 20px' }} />
                <h3 style={{ fontSize: '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 8px 0' }}>Customer</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', margin: '0' }}>Click to login</p>
              </div>

              <div
                onClick={() => handleRoleSelect('driver')}
                style={{ 
                  backgroundImage: `linear-gradient(135deg, ${roleColors.driver.from} 0%, ${roleColors.driver.via} 50%, ${roleColors.driver.to} 100%)`,
                  borderRadius: '20px',
                  padding: '40px 24px',
                  cursor: 'pointer',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  border: '3px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
                }}
              >
                <Truck size={72} color="#ffffff" strokeWidth={2} style={{ margin: '0 auto 20px' }} />
                <h3 style={{ fontSize: '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 8px 0' }}>Driver</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '15px', margin: '0' }}>Click to login</p>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <div style={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '24px', 
              boxShadow: '0 25px 60px rgba(0,0,0,0.3)', 
              padding: '48px' 
            }}>
              <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                {selectedRoleData && selectedColors && (
                  <>
                    <div style={{ 
                      width: '100px', 
                      height: '100px', 
                      backgroundImage: `linear-gradient(135deg, ${selectedColors.from}, ${selectedColors.to})`,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px'
                    }}>
                      <selectedRoleData.icon size={50} color="#ffffff" strokeWidth={2} />
                    </div>
                    <h2 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: '0 0 8px 0' }}>
                      {selectedRoleData.label} Login
                    </h2>
                    <p style={{ color: '#6b7280', margin: '0', fontSize: '16px' }}>Enter your credentials to continue</p>
                  </>
                )}
              </div>

              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    style={{ marginTop: '8px', height: '50px', fontSize: '16px' }}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    style={{ marginTop: '8px', height: '50px', fontSize: '16px' }}
                    required
                  />
                </div>

                <div style={{ 
                  backgroundColor: '#eff6ff', 
                  border: '2px solid #bfdbfe', 
                  borderRadius: '12px', 
                  padding: '16px', 
                  fontSize: '14px', 
                  color: '#1e40af' 
                }}>
                  <strong>Demo Credentials:</strong><br />
                  Username: <code style={{ backgroundColor: '#ffffff', padding: '4px 8px', borderRadius: '6px', fontWeight: '600' }}>
                    {selectedRoleData?.credentials.username}
                  </code><br />
                  Password: <code style={{ backgroundColor: '#ffffff', padding: '4px 8px', borderRadius: '6px', fontWeight: '600' }}>
                    {selectedRoleData?.credentials.password}
                  </code>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    style={{ flex: 1, height: '52px', fontSize: '17px', fontWeight: '600' }}
                    disabled={isLoading}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    style={{ 
                      flex: 1, 
                      height: '52px', 
                      fontSize: '17px',
                      fontWeight: '600',
                      backgroundImage: selectedColors ? `linear-gradient(135deg, ${selectedColors.from}, ${selectedColors.to})` : undefined,
                      color: '#ffffff',
                      border: 'none'
                    }}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Logging in...' : 'Login'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
