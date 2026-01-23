import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Package, MapPin, Clock, CheckCircle, LogOut, Truck, Plus, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

interface CustomerDashboardProps {
  onLogout: () => void;
  currentUser: any;
}

export function CustomerDashboard({ onLogout, currentUser }: CustomerDashboardProps) {
  const [orders, setOrders] = useState([
    { id: 'ORD001', items: 3, status: 'Delivered', date: '2025-01-18', total: '£299.99' },
    { id: 'ORD002', items: 2, status: 'In Transit', date: '2025-01-20', total: '£149.99', eta: '2 hours', location: { lat: 51.5074, lng: -0.1278, address: 'Currently near Oxford Street, London' } },
    { id: 'ORD003', items: 5, status: 'Processing', date: '2025-01-21', total: '£450.00' },
  ]);

  const [showTrackingModal, setShowTrackingModal] = useState(false);
  const [showBookDeliveryModal, setShowBookDeliveryModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [newDelivery, setNewDelivery] = useState({
    fromAddress: '',
    toAddress: '',
    weight: '',
    phone: '',
    notes: ''
  });
  const [orderCount, setOrderCount] = useState(3);

  // Filter orders based on status
  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  // Calculate counts
  const inTransitCount = orders.filter(o => o.status === 'In Transit').length;
  const deliveredCount = orders.filter(o => o.status === 'Delivered').length;
  const processingCount = orders.filter(o => o.status === 'Processing').length;

  const openTrackingModal = (order: any) => {
    setSelectedOrder(order);
    setShowTrackingModal(true);
  };

  const handleBookDelivery = () => {
    if (newDelivery.fromAddress && newDelivery.toAddress && newDelivery.weight) {
      const newOrderId = `ORD00${orderCount + 1}`;
      const newOrder = {
        id: newOrderId,
        items: parseInt(newDelivery.weight) > 10 ? 5 : 2, // Mock: larger weight = more items
        status: 'Processing',
        date: new Date().toISOString().split('T')[0],
        total: `£${(parseFloat(newDelivery.weight) * 10).toFixed(2)}`, // Mock: £10 per kg
      };
      
      setOrders([...orders, newOrder]);
      setOrderCount(orderCount + 1);
      setShowBookDeliveryModal(false);
      alert(`✅ Delivery Booked Successfully!\n\nFrom: ${newDelivery.fromAddress}\nTo: ${newDelivery.toAddress}\nWeight: ${newDelivery.weight}kg\nPhone: ${newDelivery.phone}\n\nOrder ID: ${newOrderId}\n\nYour order has been added to "My Orders" below!`);
      setNewDelivery({
        fromAddress: '',
        toAddress: '',
        weight: '',
        phone: '',
        notes: ''
      });
    } else {
      alert('Please fill in all required fields');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Customer Dashboard</h1>
                <p className="text-white/80">Welcome, {currentUser?.name || 'Customer'}</p>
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
              className={`p-6 bg-white border-l-4 border-l-indigo-500 cursor-pointer hover:shadow-lg transition-shadow ${statusFilter === 'all' ? 'ring-2 ring-indigo-500' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{orderCount}</p>
                </div>
                <Package className="w-12 h-12 text-indigo-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card 
              className={`p-6 bg-white border-l-4 border-l-blue-500 cursor-pointer hover:shadow-lg transition-shadow ${statusFilter === 'In Transit' ? 'ring-2 ring-blue-500' : ''}`}
              onClick={() => setStatusFilter('In Transit')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">In Transit</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{inTransitCount}</p>
                </div>
                <Truck className="w-12 h-12 text-blue-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card 
              className={`p-6 bg-white border-l-4 border-l-green-500 cursor-pointer hover:shadow-lg transition-shadow ${statusFilter === 'Delivered' ? 'ring-2 ring-green-500' : ''}`}
              onClick={() => setStatusFilter('Delivered')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Delivered</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{deliveredCount}</p>
                </div>
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card 
              className={`p-6 bg-white border-l-4 border-l-purple-500 cursor-pointer hover:shadow-lg transition-shadow ${statusFilter === 'Processing' ? 'ring-2 ring-purple-500' : ''}`}
              onClick={() => setStatusFilter('Processing')}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Processing</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{processingCount}</p>
                </div>
                <Clock className="w-12 h-12 text-purple-500" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Orders Table */}
        <Card className="bg-white">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">My Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Order ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Items</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Total</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ETA</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order, index) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-mono text-sm text-gray-900">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.items}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{order.total}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          order.status === 'Delivered'
                            ? 'bg-green-100 text-green-800'
                            : order.status === 'In Transit'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {order.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.eta || '-'}</td>
                    <td className="px-6 py-4">
                      <button 
                        className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium"
                        onClick={() => openTrackingModal(order)}
                      >
                        Track Order
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Book Delivery Modal */}
        <div
          className={`fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center ${showBookDeliveryModal ? 'block' : 'hidden'}`}
        >
          <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Book Delivery</h2>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowBookDeliveryModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">From Address</label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={newDelivery.fromAddress}
                  onChange={(e) => setNewDelivery({ ...newDelivery, fromAddress: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">To Address</label>
                <input
                  type="text"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={newDelivery.toAddress}
                  onChange={(e) => setNewDelivery({ ...newDelivery, toAddress: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Weight (kg)</label>
                <input
                  type="number"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={newDelivery.weight}
                  onChange={(e) => setNewDelivery({ ...newDelivery, weight: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={newDelivery.phone}
                  onChange={(e) => setNewDelivery({ ...newDelivery, phone: e.target.value })}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">Notes</label>
                <textarea
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value={newDelivery.notes}
                  onChange={(e) => setNewDelivery({ ...newDelivery, notes: e.target.value })}
                />
              </div>
              <button
                type="button"
                className="w-full px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                onClick={handleBookDelivery}
              >
                Book Delivery
              </button>
            </form>
          </div>
        </div>

        {/* Tracking Modal */}
        <div
          className={`fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center ${showTrackingModal ? 'block' : 'hidden'}`}
        >
          <div className="bg-white p-8 rounded-lg shadow-lg w-[600px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">📍 Real-Time Tracking</h2>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowTrackingModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Order Details */}
            <div className="mb-4 bg-indigo-50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-2">
                <p className="text-sm font-medium text-gray-700">Order ID: <span className="font-bold">{selectedOrder?.id}</span></p>
                <p className="text-sm font-medium text-gray-700">Status: <span className="font-bold text-blue-600">{selectedOrder?.status}</span></p>
                <p className="text-sm font-medium text-gray-700">Items: <span className="font-bold">{selectedOrder?.items}</span></p>
                <p className="text-sm font-medium text-gray-700">Total: <span className="font-bold">{selectedOrder?.total}</span></p>
                {selectedOrder?.eta && <p className="text-sm font-medium text-gray-700">ETA: <span className="font-bold text-green-600">{selectedOrder?.eta}</span></p>}
              </div>
            </div>

            {/* Map Placeholder */}
            {selectedOrder?.location && (
              <div className="mb-4">
                <div className="bg-gradient-to-br from-blue-100 to-green-100 p-6 rounded-lg border-2 border-blue-300 relative">
                  {/* Mock Map */}
                  <div className="bg-white/80 p-4 rounded-lg mb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-red-500" />
                      <p className="text-sm font-bold text-gray-800">Current Location</p>
                    </div>
                    <p className="text-sm text-gray-700">{selectedOrder.location.address}</p>
                  </div>
                  
                  {/* Driver Info */}
                  <div className="bg-white/80 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="w-5 h-5 text-blue-500" />
                      <p className="text-sm font-bold text-gray-800">Driver: John Smith</p>
                    </div>
                    <p className="text-sm text-gray-700">📞 +44 7700 900123</p>
                    <p className="text-sm text-gray-700">🚚 Vehicle: VAN-1234</p>
                  </div>

                  {/* Map Grid */}
                  <div className="absolute top-2 right-2 grid grid-cols-10 gap-1 opacity-20">
                    {Array.from({ length: 100 }).map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-gray-400 rounded-sm" />
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div className="mt-4 bg-white p-4 rounded-lg border">
                  <h3 className="font-bold text-sm mb-3">Delivery Timeline</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Order Confirmed</p>
                        <p className="text-xs text-gray-500">2025-01-20, 09:00 AM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Picked Up</p>
                        <p className="text-xs text-gray-500">2025-01-20, 10:30 AM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Truck className="w-5 h-5 text-blue-500 mt-0.5 animate-pulse" />
                      <div>
                        <p className="text-sm font-medium">In Transit</p>
                        <p className="text-xs text-gray-500">Current - ETA {selectedOrder.eta}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-400">Out for Delivery</p>
                        <p className="text-xs text-gray-400">Pending</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Package className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-400">Delivered</p>
                        <p className="text-xs text-gray-400">Pending</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!selectedOrder?.location && (
              <div className="bg-gray-100 p-8 rounded-lg text-center">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Tracking information will be available once the order is in transit.</p>
              </div>
            )}
          </div>
        </div>

        {/* Book Delivery Button */}
        <div className="mt-8">
          <Button
            variant="primary"
            className="gap-2"
            onClick={() => setShowBookDeliveryModal(true)}
          >
            <Plus className="w-4 h-4" />
            Book Delivery
          </Button>
        </div>
      </div>
    </div>
  );
}