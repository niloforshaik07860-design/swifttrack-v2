import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, MapPin, TrendingUp, Calendar, LogOut, Package, Truck, Plus, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

interface ManagerDashboardProps {
  onLogout: () => void;
  currentUser: any;
}

export function ManagerDashboard({ onLogout, currentUser }: ManagerDashboardProps) {
  const [routes, setRoutes] = useState([
    { id: 'R001', driver: 'John Smith', deliveries: 12, status: 'Active', progress: 75 },
    { id: 'R002', driver: 'Sarah Johnson', deliveries: 8, status: 'Active', progress: 50 },
    { id: 'R003', driver: 'Mike Davis', deliveries: 15, status: 'Completed', progress: 100 },
  ]);

  const [deliveryCount, setDeliveryCount] = useState(35);
  const [showBookDeliveryModal, setShowBookDeliveryModal] = useState(false);
  const [newDelivery, setNewDelivery] = useState({
    fromAddress: '',
    toAddress: '',
    weight: '',
    customerName: '',
    phone: ''
  });

  const handleBookDelivery = () => {
    if (newDelivery.fromAddress && newDelivery.toAddress && newDelivery.weight) {
      setDeliveryCount(deliveryCount + 1);
      setShowBookDeliveryModal(false);
      setNewDelivery({
        fromAddress: '',
        toAddress: '',
        weight: '',
        customerName: '',
        phone: ''
      });
      alert(`✅ Delivery Booked Successfully!\n\nFrom: ${newDelivery.fromAddress}\nTo: ${newDelivery.toAddress}\nWeight: ${newDelivery.weight}\nCustomer: ${newDelivery.customerName}\n\nTotal Deliveries: ${deliveryCount + 1}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Manager Dashboard</h1>
                <p className="text-white/80">Welcome, {currentUser?.name || 'Manager'}</p>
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
            <Card 
              className="p-6 bg-white border-l-4 border-l-blue-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert('🗺️ Total Routes\n\nActive: 3\nCompleted Today: 8\nScheduled: 5')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Routes</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
                </div>
                <MapPin className="w-12 h-12 text-blue-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-green-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert('🚚 Active Drivers\n\nOn Route: 2\nAvailable: 3\nOff Duty: 1')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Active Drivers</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">2</p>
                </div>
                <Truck className="w-12 h-12 text-green-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-orange-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert(`📦 Total Deliveries\n\nCompleted: 35\nIn Progress: 12\nPending: 8`)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Deliveries</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{deliveryCount}</p>
                </div>
                <Package className="w-12 h-12 text-orange-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="p-6 bg-white border-l-4 border-l-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Efficiency</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">87%</p>
                </div>
                <TrendingUp className="w-12 h-12 text-purple-500" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Routes Table */}
        <Card className="bg-white" style={{ pointerEvents: 'auto' }}>
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">Active Routes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Route ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Driver</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Deliveries</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Progress</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {routes.map((route, index) => (
                  <tr
                    key={route.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-mono text-sm text-gray-900">{route.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{route.driver}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{route.deliveries}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${route.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{route.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          route.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }
                      >
                        {route.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium"
                        onClick={() => alert(`🗺️ Route Details:\n\nRoute ID: ${route.id}\nDriver: ${route.driver}\nDeliveries: ${route.deliveries}\nProgress: ${route.progress}%\nStatus: ${route.status}`)}
                      >
                        View Route
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Book Delivery Modal */}
        {showBookDeliveryModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Book New Delivery</h2>
                <button className="text-gray-500 hover:text-gray-700" onClick={() => setShowBookDeliveryModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="From Address"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={newDelivery.fromAddress}
                  onChange={(e) => setNewDelivery({ ...newDelivery, fromAddress: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="To Address"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={newDelivery.toAddress}
                  onChange={(e) => setNewDelivery({ ...newDelivery, toAddress: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Weight (kg)"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={newDelivery.weight}
                  onChange={(e) => setNewDelivery({ ...newDelivery, weight: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Customer Name"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={newDelivery.customerName}
                  onChange={(e) => setNewDelivery({ ...newDelivery, customerName: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={newDelivery.phone}
                  onChange={(e) => setNewDelivery({ ...newDelivery, phone: e.target.value })}
                />
              </div>
              <div className="mt-6 flex justify-end">
                <Button
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  onClick={handleBookDelivery}
                >
                  Book Delivery
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Book Delivery Button */}
        <div className="mt-8">
          <Button
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            onClick={() => setShowBookDeliveryModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Book New Delivery
          </Button>
        </div>
      </div>
    </div>
  );
}