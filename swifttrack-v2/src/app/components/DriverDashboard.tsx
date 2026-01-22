import { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, Navigation, Package, MapPin, CheckCircle, LogOut, Clock, Phone, AlertTriangle, Camera, X, Upload } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';

interface DriverDashboardProps {
  onLogout: () => void;
  currentUser: any;
}

export function DriverDashboard({ onLogout, currentUser }: DriverDashboardProps) {
  const deliveries = [
    { id: 'DEL001', address: '123 High St, London', customer: 'John Doe', status: 'Pending', time: '09:00 AM' },
    { id: 'DEL002', address: '45 Park Ave, Manchester', customer: 'Jane Smith', status: 'In Progress', time: '10:30 AM' },
    { id: 'DEL003', address: '78 Queen Rd, Birmingham', customer: 'Bob Johnson', status: 'Completed', time: '08:00 AM' },
  ];

  const [showReportIssueModal, setShowReportIssueModal] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<any>(null);
  const [issueDescription, setIssueDescription] = useState('');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleFileCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCapturedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitIssue = () => {
    if (issueDescription && capturedImage) {
      alert(`✅ Issue Reported!\n\nDelivery: ${selectedDelivery?.id}\nIssue: ${issueDescription}\nProof: Image captured\n\nSupport team has been notified.`);
      setShowReportIssueModal(false);
      setIssueDescription('');
      setCapturedImage(null);
      setSelectedDelivery(null);
    } else {
      alert('Please provide both description and image proof');
    }
  };

  const openReportModal = (delivery: any) => {
    setSelectedDelivery(delivery);
    setShowReportIssueModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Driver Dashboard</h1>
                <p className="text-white/80">Welcome, {currentUser?.name || 'Driver'}</p>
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
            <Card className="p-6 bg-white border-l-4 border-l-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Today's Deliveries</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
                </div>
                <Package className="w-12 h-12 text-green-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-6 bg-white border-l-4 border-l-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">In Progress</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                </div>
                <Navigation className="w-12 h-12 text-blue-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="p-6 bg-white border-l-4 border-l-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Completed</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                </div>
                <CheckCircle className="w-12 h-12 text-purple-500" />
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="p-6 bg-white border-l-4 border-l-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Pending</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                </div>
                <Clock className="w-12 h-12 text-orange-500" />
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Deliveries Table */}
        <Card className="bg-white">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">Today's Deliveries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Delivery ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Address</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Time</th>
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
                    <td className="px-6 py-4 text-sm text-gray-900">{delivery.address}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{delivery.time}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={
                          delivery.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : delivery.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }
                      >
                        {delivery.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 flex-wrap">
                        <button 
                          className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium inline-flex items-center gap-1"
                          onClick={() => alert(`🗺️ Navigate to:\n\n${delivery.address}\n\nOpening Google Maps...`)}
                        >
                          <MapPin className="w-3 h-3" />
                          Navigate
                        </button>
                        <button 
                          className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium inline-flex items-center gap-1"
                          onClick={() => alert(`📞 Calling customer:\n\n${delivery.customer}\nPhone: +44 7700 900123`)}
                        >
                          <Phone className="w-3 h-3" />
                          Call
                        </button>
                        <button 
                          className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium"
                          onClick={() => {
                            if(confirm(`Mark delivery ${delivery.id} as completed?`)) {
                              alert(`✅ Delivery ${delivery.id} marked as delivered!`);
                            }
                          }}
                        >
                          Mark Delivered
                        </button>
                        <button 
                          className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium inline-flex items-center gap-1"
                          onClick={() => openReportModal(delivery)}
                        >
                          <AlertTriangle className="w-3 h-3" />
                          Report Issue
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Report Issue Modal */}
      {showReportIssueModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Report Issue</h2>
              <button className="text-gray-500 hover:text-gray-700" onClick={() => setShowReportIssueModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-500">Delivery ID: {selectedDelivery?.id}</p>
              <p className="text-sm text-gray-500">Customer: {selectedDelivery?.customer}</p>
              <p className="text-sm text-gray-500">Address: {selectedDelivery?.address}</p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Issue Description</label>
              <textarea
                className="mt-1 p-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                rows={4}
                placeholder="Describe the issue in detail..."
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Proof of Issue</label>
              <div className="mt-1 flex items-center">
                <input
                  type="file"
                  className="hidden"
                  id="file-upload"
                  accept="image/*"
                  onChange={handleFileCapture}
                />
                <label
                  htmlFor="file-upload"
                  className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium inline-flex items-center gap-1"
                >
                  <Upload className="w-3 h-3" />
                  Upload Image
                </label>
                {capturedImage && (
                  <div className="ml-4">
                    <img
                      src={capturedImage}
                      alt="Captured"
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                className="px-3 py-1.5 text-xs border-2 border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700 rounded-lg font-medium"
                onClick={handleSubmitIssue}
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}