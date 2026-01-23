import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Package, TrendingUp, Settings, LogOut, Activity, UserPlus, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

interface AdminDashboardProps {
  onLogout: () => void;
  currentUser: any;
}

export function AdminDashboard({ onLogout, currentUser }: AdminDashboardProps) {
  const [users, setUsers] = useState([
    { id: 'U001', name: 'John Smith', role: 'Driver', status: 'Active', lastActive: '5 mins ago', email: 'john@swifttrack.com' },
    { id: 'U002', name: 'Sarah Manager', role: 'Manager', status: 'Active', lastActive: '10 mins ago', email: 'sarah@swifttrack.com' },
    { id: 'U003', name: 'Bob Supplier', role: 'Supplier', status: 'Inactive', lastActive: '2 hours ago', email: 'bob@swifttrack.com' },
  ]);
  
  const [deliveries, setDeliveries] = useState([
    { id: 'D001', from: 'London, UK', to: 'Manchester, UK', status: 'Completed', driver: 'John Smith', weight: '25kg', date: '2026-01-20', customer: 'ABC Corp' },
    { id: 'D002', from: 'Birmingham, UK', to: 'Leeds, UK', status: 'In Transit', driver: 'Tom Driver', weight: '15kg', date: '2026-01-21', customer: 'XYZ Ltd' },
    { id: 'D003', from: 'Liverpool, UK', to: 'Newcastle, UK', status: 'Pending', driver: 'Not Assigned', weight: '30kg', date: '2026-01-22', customer: 'Tech Solutions' },
  ]);
  
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showDeliveriesView, setShowDeliveriesView] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'Driver',
    status: 'Active'
  });

  const handleAddUser = () => {
    if (newUser.name && newUser.email) {
      const userId = `U${String(users.length + 1).padStart(3, '0')}`;
      const user = {
        ...newUser,
        id: userId,
        lastActive: 'Just now'
      };
      setUsers([...users, user]);
      setShowAddUserModal(false);
      setNewUser({ name: '', email: '', role: 'Driver', status: 'Active' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-white/80">Welcome, {currentUser?.name || 'Administrator'}</p>
              </div>
            </div>
            <Button onClick={onLogout} variant="secondary" className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8" style={{ pointerEvents: 'auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-6 bg-white border-l-4 border-l-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{users.length}</p>
                </div>
                <Users className="w-12 h-12 text-purple-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-green-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert('📊 Active Sessions\n\nTotal: 12\nLast 24h: 45\nPeak time: 2:00 PM')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Active Sessions</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">12</p>
                </div>
                <Activity className="w-12 h-12 text-green-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-blue-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setShowDeliveriesView(true)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Deliveries</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1,247</p>
                </div>
                <Package className="w-12 h-12 text-blue-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="p-6 bg-white border-l-4 border-l-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">System Health</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">99%</p>
                </div>
                <TrendingUp className="w-12 h-12 text-orange-500" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Users Table */}
        <Card className="bg-white mb-8" style={{ pointerEvents: 'auto' }}>
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
            <Button
              onClick={() => setShowAddUserModal(true)}
              className="bg-purple-600 hover:bg-purple-700 gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Add User
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">User ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Last Active</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-mono text-sm text-gray-900">{user.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{user.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{user.role}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          user.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.lastActive}</td>
                    <td className="px-6 py-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          alert(`✅ Editing user:\n\nName: ${user.name}\nID: ${user.id}\nRole: ${user.role}\nStatus: ${user.status}`);
                        }}
                      >
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Add User</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddUserModal(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  >
                    <option value="Driver">Driver</option>
                    <option value="Manager">Manager</option>
                    <option value="Supplier">Supplier</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    value={newUser.status}
                    onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="mt-6">
                <Button
                  onClick={handleAddUser}
                  className="bg-purple-600 hover:bg-purple-700 gap-2"
                >
                  Add User
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Deliveries List Section */}
        <Card className="bg-white mb-8" style={{ pointerEvents: 'auto' }}>
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">All Deliveries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Delivery ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">From</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">To</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Weight</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Driver</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {deliveries.map((delivery) => (
                  <tr key={delivery.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-sm text-gray-900">{delivery.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.from}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.to}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.weight}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.driver}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{delivery.date}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          delivery.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : delivery.status === 'In Transit'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {delivery.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Deliveries View */}
        {showDeliveriesView && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Deliveries</h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDeliveriesView(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-4">
                {deliveries.map((delivery) => (
                  <div key={delivery.id} className="border-b pb-2">
                    <p className="text-sm font-medium text-gray-700">ID: {delivery.id}</p>
                    <p className="text-sm text-gray-500">From: {delivery.from}</p>
                    <p className="text-sm text-gray-500">To: {delivery.to}</p>
                    <p className="text-sm text-gray-500">Status: {delivery.status}</p>
                    <p className="text-sm text-gray-500">Driver: {delivery.driver}</p>
                    <p className="text-sm text-gray-500">Weight: {delivery.weight}</p>
                    <p className="text-sm text-gray-500">Date: {delivery.date}</p>
                    <p className="text-sm text-gray-500">Customer: {delivery.customer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* System Settings */}
        <Card className="bg-white" style={{ pointerEvents: 'auto' }}>
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
          </div>
          <div className="p-6 space-y-4">
            <Button 
              onClick={() => alert('⚙️ System Configuration\n\nOpening system settings...')}
              className="bg-purple-600 hover:bg-purple-700 gap-2"
            >
              <Settings className="w-4 h-4" />
              Configure System
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}