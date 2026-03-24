import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AddProperty = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    area: '',
    pincode: '',
    propertyType: 'Apartment',
    bhk: '1',
    bathrooms: '1',
    furnishingStatus: 'Unfurnished',
    amenities: '', // comma separated initially
  });

  const [images, setImages] = useState(null);

  if (!user || (user.role !== 'Seller' && user.role !== 'Admin')) {
    return (
      <div className="pt-24 text-center">
        <h2 className="text-2xl font-bold">Unauthorized</h2>
        <p>You must be a seller to add properties.</p>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('propertyType', formData.propertyType);
    data.append('bhk', formData.bhk);
    data.append('bathrooms', formData.bathrooms);
    data.append('furnishingStatus', formData.furnishingStatus);
    
    // JSON Stringify the nested objects/arrays as multer strips them if passed as objects
    data.append('location', JSON.stringify({
      city: formData.city,
      area: formData.area,
      pincode: formData.pincode
    }));

    const amenitiesArray = formData.amenities.split(',').map(item => item.trim()).filter(Boolean);
    data.append('amenities', JSON.stringify(amenitiesArray));

    if (images) {
      for (let i = 0; i < images.length; i++) {
        data.append('images', images[i]);
      }
    }

    try {
      await api.post('/properties', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add property');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <div className="bg-white rounded-xl shadow p-8">
        <h1 className="text-3xl font-bold mb-8 border-b pb-4">Add New Property</h1>
        
        {error && <div className="bg-red-50 text-red-600 p-4 rounded mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
              <input type="text" name="title" required className="input-field" value={formData.title} onChange={handleChange} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea name="description" required rows="4" className="input-field" value={formData.description} onChange={handleChange}></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input type="number" name="price" required className="input-field" value={formData.price} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
              <select name="propertyType" className="input-field bg-white" value={formData.propertyType} onChange={handleChange}>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" name="city" required className="input-field" value={formData.city} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area/Locality</label>
              <input type="text" name="area" required className="input-field" value={formData.area} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">BHK</label>
              <input type="number" name="bhk" required className="input-field" value={formData.bhk} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
              <input type="number" name="bathrooms" required className="input-field" value={formData.bathrooms} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Furnishing</label>
              <select name="furnishingStatus" className="input-field bg-white" value={formData.furnishingStatus} onChange={handleChange}>
                <option value="Unfurnished">Unfurnished</option>
                <option value="Semi Furnished">Semi Furnished</option>
                <option value="Fully Furnished">Fully Furnished</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Amenities (comma separated)</label>
              <input type="text" name="amenities" placeholder="e.g. Gym, Pool, Parking" className="input-field" value={formData.amenities} onChange={handleChange} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Images (Max 5)</label>
              <input type="file" multiple accept="image/*" onChange={handleFileChange} className="input-field py-2 bg-gray-50" />
            </div>
          </div>

          <div className="pt-6 border-t">
            <button type="submit" disabled={loading} className={`w-full btn-primary py-3 text-lg ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
              {loading ? 'Submitting...' : 'Post Property Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProperty;
