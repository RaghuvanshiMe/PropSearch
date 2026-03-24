import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('properties');
  const [loading, setLoading] = useState(true);

  if (!user || user.role !== 'Admin') {
    return (
      <div className="pt-24 text-center min-h-screen">
        <h2 className="text-2xl font-bold">Unauthorized</h2>
        <p>You must be an admin to view this page.</p>
      </div>
    );
  }

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const propRes = await api.get('/admin/properties');
      setProperties(propRes.data);
      
      const userRes = await api.get('/admin/users');
      setUsers(userRes.data);
    } catch (error) {
      console.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const updatePropertyStatus = async (id, status) => {
    try {
      await api.put(`/admin/properties/${id}/status`, { status });
      // Update local state instead of doing another full refetch
      setProperties(properties.map(p => p._id === id ? { ...p, status } : p));
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const deleteUserRecord = async (id) => {
    if(!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex border-b mb-6 border-gray-200">
        <button 
          className={`pb-4 px-6 font-semibold text-lg transition-colors ${activeTab === 'properties' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('properties')}
        >
          Manage Listings
        </button>
        <button 
          className={`pb-4 px-6 font-semibold text-lg transition-colors ${activeTab === 'users' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-800'}`}
          onClick={() => setActiveTab('users')}
        >
          Manage Users
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : activeTab === 'properties' ? (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seller</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {properties.map((prop) => (
                  <tr key={prop._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-gray-900">{prop.title}</div>
                      <div className="text-sm text-gray-500">₹{prop.price} • {prop.propertyType}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {prop.seller ? prop.seller.name : 'Unknown'}
                      <br/>
                      {prop.seller ? prop.seller.email : ''}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${prop.status === 'Available' ? 'bg-green-100 text-green-800' : 
                          prop.status === 'Pending Approval' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'}`}>
                        {prop.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {prop.status === 'Pending Approval' && (
                        <div className="flex gap-2">
                          <button onClick={() => updatePropertyStatus(prop._id, 'Available')} className="text-green-600 hover:text-green-900 p-1 border border-green-200 rounded bg-green-50" title="Approve">
                            <FaCheck />
                          </button>
                          <button onClick={() => updatePropertyStatus(prop._id, 'Rejected')} className="text-red-600 hover:text-red-900 p-1 border border-red-200 rounded bg-red-50" title="Reject">
                            <FaTimes />
                          </button>
                        </div>
                      )}
                      {prop.status === 'Available' && (
                        <button onClick={() => updatePropertyStatus(prop._id, 'Sold')} className="text-yellow-600 hover:text-yellow-900 text-xs font-bold bg-yellow-50 px-2 py-1 border border-yellow-200 rounded">
                          Mark Sold
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">
                      {u.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {u.email}
                      <br/>
                      {u.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {u.role !== 'Admin' ? (
                        <button 
                          onClick={() => deleteUserRecord(u._id)} 
                          className="text-red-600 hover:text-red-900 flex items-center gap-1 bg-red-50 p-1 px-2 border rounded border-red-200"
                        >
                          <FaTrash size={12}/> Remove
                        </button>
                      ) : (
                        <span className="text-gray-400 italic text-xs">Cannot delete</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
