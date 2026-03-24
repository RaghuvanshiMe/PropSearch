import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  const [myProperties, setMyProperties] = useState([]);
  const [loadingProperties, setLoadingProperties] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user && user.role === 'Buyer') {
      const fetchFavorites = async () => {
        try {
          const res = await api.get('/users/favorites');
          setFavorites(res.data);
        } catch (error) {
          console.error('Error fetching favorites:', error);
        } finally {
          setLoadingFavorites(false);
        }
      };
      fetchFavorites();
    } else if (user && user.role === 'Seller') {
      const fetchMyProperties = async () => {
        try {
          const res = await api.get('/properties/my-properties');
          setMyProperties(res.data);
        } catch (error) {
          console.error('Error fetching my properties:', error);
        } finally {
          setLoadingProperties(false);
        }
      };
      fetchMyProperties();
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-16">
      <div className="bg-white rounded-xl shadow p-8 mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}!</h1>
          <p className="text-gray-500 mt-2">Manage your profile and properties here.</p>
        </div>
        <div className="text-right">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold mb-2">
            Role: {user.role}
          </span>
          <div>
            <button onClick={logout} className="text-red-500 hover:underline text-sm font-medium">
              Log out
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-bold border-b pb-4 mb-4">Profile Details</h3>
            <ul className="space-y-4">
              <li>
                <span className="block text-sm text-gray-500">Name</span>
                <span className="font-medium">{user.name}</span>
              </li>
              <li>
                <span className="block text-sm text-gray-500">Email</span>
                <span className="font-medium">{user.email}</span>
              </li>
              <li>
                <span className="block text-sm text-gray-500">Phone</span>
                <span className="font-medium">{user.phone || 'Not provided'}</span>
              </li>
            </ul>
            <button className="w-full btn-secondary mt-6">Edit Profile</button>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow p-6 min-h-[400px]">
            {user.role === 'Buyer' ? (
              <>
                <h3 className="text-xl font-bold border-b pb-4 mb-4">Saved Properties</h3>
                {loadingFavorites ? (
                  <p className="text-gray-500">Loading favorites...</p>
                ) : favorites.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {favorites.map((prop) => (
                      <div key={prop._id} className="border rounded p-4 hover:shadow-md transition">
                        <Link to={`/property/${prop._id}`} className="font-bold text-lg text-primary hover:underline">
                          {prop.title}
                        </Link>
                        <p className="text-gray-600 font-semibold mt-1">₹{prop.price.toLocaleString()}</p>
                        <p className="text-sm text-gray-500 mb-2">{prop.location.city}, {prop.location.area}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <p>You haven't saved any properties yet.</p>
                    <Link to="/search" className="text-primary hover:underline mt-2 inline-block">
                      Start browsing
                    </Link>
                  </div>
                )}
              </>
            ) : user.role === 'Seller' ? (
              <>
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                  <h3 className="text-xl font-bold">My Listings</h3>
                  <Link to="/add-property" className="btn-primary py-1.5 px-3 text-sm">
                    + Add New
                  </Link>
                </div>
                {loadingProperties ? (
                  <p className="text-gray-500 mt-4 text-center">Loading your properties...</p>
                ) : myProperties.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    {myProperties.map((prop) => (
                      <div key={prop._id} className="border rounded p-4 hover:shadow-md transition">
                        <Link to={`/property/${prop._id}`} className="font-bold text-lg text-primary hover:underline line-clamp-1">
                          {prop.title}
                        </Link>
                        <p className="text-gray-600 font-semibold mt-1">₹{prop.price.toLocaleString()}</p>
                        <span className={`inline-block px-2 py-1 text-xs font-semibold rounded mt-2 ${prop.status === 'Available' ? 'bg-green-100 text-green-800' : prop.status === 'Pending Approval' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                          {prop.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <p>You haven't added any properties yet.</p>
                  </div>
                )}
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold border-b pb-4 mb-4">Admin Controls</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/admin/properties" className="border rounded p-6 text-center hover:bg-gray-50 transition block">
                    <h4 className="font-bold text-lg">Manage Properties</h4>
                    <p className="text-sm text-gray-500 mt-2">Approve or reject listings</p>
                  </Link>
                  <Link to="/admin/users" className="border rounded p-6 text-center hover:bg-gray-50 transition block">
                    <h4 className="font-bold text-lg">Manage Users</h4>
                    <p className="text-sm text-gray-500 mt-2">View and remove users</p>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
