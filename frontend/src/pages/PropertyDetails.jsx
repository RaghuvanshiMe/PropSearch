import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaBed, FaBath, FaMapMarkerAlt, FaHeart, FaRegHeart, FaPhone, FaEnvelope } from 'react-icons/fa';

const PropertyDetails = () => {
  const { id } = useParams();
  const { user, setUser } = useAuth();
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await api.get(`/properties/${id}`);
        setProperty(res.data);
      } catch (error) {
        console.error('Failed to fetch property details');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  useEffect(() => {
    // Check if property is in user's favorites
    if (user && property && user.savedProperties) {
      // populate logic might return objects or ids
      const saved = user.savedProperties.some(
        (fav) => fav === property._id || fav._id === property._id
      );
      setIsSaved(saved);
    }
  }, [user, property]);

  const toggleFavorite = async () => {
    if (!user) {
      alert('Please login to save properties.');
      return;
    }
    
    setIsSaving(true);
    try {
      const res = await api.post(`/users/favorites/${property._id}`);
      setIsSaved(!isSaved);
      if(setUser) {
         setUser({ ...user, savedProperties: res.data.favorites });
      }
    } catch (error) {
      console.error('Error toggling favorite', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen pt-24 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Property not found</h2>
        <Link to="/search" className="text-primary hover:underline mt-4 inline-block">Return to search</Link>
      </div>
    );
  }

  const images = property.images?.length > 0 
    ? property.images 
    : [{ url: 'https://via.placeholder.com/800x600?text=No+Image+Available' }];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      {/* Title & Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-primary/10 text-primary text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {property.propertyType}
            </span>
            <span className={`text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wide ${property.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {property.status}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
          <p className="text-gray-500 text-lg flex items-center">
            <FaMapMarkerAlt className="mr-2 text-primary" />
            {property.location?.area}, {property.location?.city}
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl md:text-4xl font-extrabold text-secondary mb-2">
            ₹{property.price.toLocaleString('en-IN')}
          </div>
          <button 
            onClick={toggleFavorite} 
            disabled={isSaving}
            className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors font-medium ml-auto"
          >
            {isSaved ? <FaHeart className="text-primary text-xl" /> : <FaRegHeart className="text-xl" />}
            {isSaved ? 'Saved' : 'Save Property'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content (Images & Details) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Image Gallery */}
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="h-96 md:h-[500px] w-full relative bg-gray-100">
              <img 
                src={images[activeImage].url} 
                alt={property.title} 
                className="w-full h-full object-contain"
              />
            </div>
            {images.length > 1 && (
              <div className="flex overflow-x-auto p-4 gap-4 bg-white border-t">
                {images.map((img, index) => (
                  <button 
                    key={index} 
                    onClick={() => setActiveImage(index)}
                    className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${activeImage === index ? 'border-primary shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img.url} className="w-full h-full object-cover" alt={`Thumbnail ${index}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overview Section */}
          <div className="bg-white rounded-xl shadow p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6 border-b pb-4">Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="flex flex-col">
                <span className="text-gray-500 text-sm mb-1">Configuration</span>
                <span className="font-semibold text-lg flex items-center gap-2">
                  <FaBed className="text-gray-400" /> {property.bhk} BHK
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-sm mb-1">Bathrooms</span>
                <span className="font-semibold text-lg flex items-center gap-2">
                  <FaBath className="text-gray-400" /> {property.bathrooms}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-sm mb-1">Furnishing</span>
                <span className="font-semibold text-lg">{property.furnishingStatus}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500 text-sm mb-1">Pincode</span>
                <span className="font-semibold text-lg">{property.location?.pincode || 'N/A'}</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4">Description</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities Section */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="bg-white rounded-xl shadow p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6 border-b pb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar (Seller Info & Map) */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Contact Seller Card */}
          <div className="bg-white rounded-xl shadow p-6 border-t-4 border-primary">
            <h3 className="text-xl font-bold mb-4">Contact Seller</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-2xl font-bold uppercase">
                {property.seller?.name?.charAt(0) || 'S'}
              </div>
              <div>
                <p className="font-bold text-lg">{property.seller?.name || 'Seller'}</p>
                <p className="text-sm text-gray-500">Property Owner</p>
              </div>
            </div>
            
            {!showContact ? (
              <button 
                onClick={() => user ? setShowContact(true) : alert('Please login to view contact details')}
                className="w-full btn-primary py-3 mb-4"
              >
                Get Contact Details
              </button>
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-3 border border-gray-100">
                <div className="flex items-center gap-3 text-gray-700">
                  <FaPhone className="text-primary" />
                  <a href={`tel:${property.seller?.phone}`} className="font-medium hover:underline">
                    {property.seller?.phone || 'Not Provided'}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaEnvelope className="text-primary" />
                  <a href={`mailto:${property.seller?.email}`} className="font-medium hover:underline break-all">
                    {property.seller?.email}
                  </a>
                </div>
              </div>
            )}
            <p className="text-xs text-gray-400 text-center">
              By contacting, you agree to our Terms of Use and Privacy Policy.
            </p>
          </div>

          {/* Placeholder for Map / Extra details */}
          <div className="bg-gray-100 rounded-xl overflow-hidden h-64 relative border border-gray-200">
            <img 
              src={`https://maps.googleapis.com/maps/api/staticmap?center=${property.location?.lat},${property.location?.lng}&zoom=14&size=400x300&markers=color:red%7C${property.location?.lat},${property.location?.lng}&key=mock_key_for_preview`} 
              alt="Map"
              className="w-full h-full object-cover opacity-50 grayscale"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            {/* Fallback if map fails (because of mock key) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 bg-gray-100">
              <FaMapMarkerAlt className="text-3xl mb-2 text-gray-400" />
              <span className="font-medium">Map View</span>
              <span className="text-xs">(Requires Google Maps API Key)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
