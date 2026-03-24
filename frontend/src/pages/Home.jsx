import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import { FaSearch, FaMapMarkerAlt, FaHome, FaRupeeSign } from 'react-icons/fa';

const Home = () => {
  const [city, setCity] = useState('');
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/properties?pageNumber=1&sort=newest');
        // Get top 6 newest available
        setFeaturedProperties(res.data.properties.slice(0, 6));
      } catch (error) {
        console.error('Failed to fetch featured properties');
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      navigate(`/search?city=${city}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-secondary to-gray-800 text-white py-32 flex items-center justify-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80" 
            alt="Modern home background" 
            className="w-full h-full object-cover opacity-30 object-center"
          />
        </div>
        
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-md">
            Find Your <span className="text-primary">Perfect</span> Home
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light drop-shadow">
            Discover thousands of prime properties for sale and rent in top cities across the country.
          </p>
          
          <div className="bg-white p-2 md:p-4 rounded-xl shadow-2xl">
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative flex items-center">
                <FaMapMarkerAlt className="absolute left-4 text-primary text-xl" />
                <input
                  type="text"
                  className="w-full py-4 pl-12 pr-4 text-gray-900 border-none rounded-lg focus:ring-2 focus:ring-primary outline-none bg-gray-50 text-lg"
                  placeholder="Enter city, locality or landmark..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <button type="submit" className="bg-primary hover:bg-red-700 text-white font-bold py-4 px-10 rounded-lg transition text-lg flex items-center justify-center gap-2 whitespace-nowrap shadow-md">
                <FaSearch /> Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Featured Collections</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">Handpicked selection of the finest properties curated explicitly for your premium taste.</p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/search')} 
              className="btn-secondary px-8 py-3 text-lg"
            >
              View All Properties
            </button>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">Why PropertyAggregate?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group">
              <div className="w-16 h-16 bg-primary/10 text-primary mx-auto rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaHome size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Maximum Choices</h3>
              <p className="text-gray-600 leading-relaxed">Over 15 Lakh properties to choose from. Covering all major cities and rural areas alike.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group">
              <div className="w-16 h-16 bg-primary/10 text-primary mx-auto rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaMapMarkerAlt size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Prime Locations</h3>
              <p className="text-gray-600 leading-relaxed">Properties located in high-growth neighborhoods with excellent amenities and connections.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-red-50 transition-colors duration-300 group">
              <div className="w-16 h-16 bg-primary/10 text-primary mx-auto rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FaRupeeSign size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Best Prices</h3>
              <p className="text-gray-600 leading-relaxed">We guarantee the best prices globally with zero hidden charges and transparent dealing.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
