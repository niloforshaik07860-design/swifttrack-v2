import { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Plus, CheckCircle, Truck, LogOut, TrendingUp, AlertCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { toast } from 'sonner';

interface SupplierDashboardProps {
  onLogout: () => void;
  currentUser: any;
}

export function SupplierDashboard({ onLogout, currentUser }: SupplierDashboardProps) {
  const [showAddDelivery, setShowAddDelivery] = useState(false);
  const [deliveries, setDeliveries] = useState([
    { id: 'D001', customer: 'ABC Corp', status: 'Pending', items: 25, date: '2025-01-21' },
    { id: 'D002', customer: 'XYZ Ltd', status: 'In Transit', items: 15, date: '2025-01-20' },
    { id: 'D003', customer: 'Tech Solutions', status: 'Delivered', items: 30, date: '2025-01-19' },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Supplier Dashboard</h1>
                <p className="text-white/80">Welcome, {currentUser?.name || 'Supplier'}</p>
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
              className="p-6 bg-white border-l-4 border-l-orange-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert(`📦 Total Deliveries\n\nTotal: ${deliveries.length}\nThis Week: 15\nThis Month: 67`)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Deliveries</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{deliveries.length}</p>
                </div>
                <Package className="w-12 h-12 text-orange-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-blue-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert('🚚 In Transit\n\nActive: 1\nEstimated Arrival: 2-3 hours')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">In Transit</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                </div>
                <Truck className="w-12 h-12 text-blue-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-green-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert('✅ Delivered\n\nToday: 1\nThis Week: 8\nSuccess Rate: 98%')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Delivered</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                </div>
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card 
              className="p-6 bg-white border-l-4 border-l-purple-500 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => alert('⏳ Pending\n\nAwaiting Pickup: 1\nProcessing: 0')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Pending</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                </div>
                <AlertCircle className="w-12 h-12 text-purple-500" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="mb-8">
          <button 
            onClick={() => alert('➕ Add New Delivery\n\nOpening delivery creation form...\n(This would open a form to add delivery details)')} 
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add New Delivery
          </button>
        </div>

        {/* Deliveries Table */}
        <Card className="bg-white">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">My Deliveries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Delivery ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Items</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {deliveries.map((delivery, index) => (
                  <tr
                    key={delivery.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-mono text-sm text-gray-900">{delivery.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.items}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{delivery.date}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          delivery.status === 'Delivered'
                            ? 'bg-green-100 text-green-800'
                            : delivery.status === 'In Transit'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {delivery.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium"
                        onClick={() => alert(`📋 Delivery Details:\n\nID: ${delivery.id}\nCustomer: ${delivery.customer}\nItems: ${delivery.items}\nDate: ${delivery.date}\nStatus: ${delivery.status}`)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}