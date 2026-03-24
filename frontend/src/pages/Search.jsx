import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import PropertyMap from '../components/PropertyMap';
import { FaFilter, FaTimes, FaSearch, FaList, FaMapMarkedAlt } from 'react-icons/fa';

const Search = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('list');
  
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  
  // Initialize filter state from URL
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    type: searchParams.get('type') || '',
    bhk: searchParams.get('bhk') || '',
    sort: searchParams.get('sort') || '',
  });

  const fetchProperties = async (page = 1) => {
    setLoading(true);
    try {
      // Build query string matching URL params
      const currentParams = new URLSearchParams(location.search);
      currentParams.set('pageNumber', page);
      
      const res = await api.get(`/properties?${currentParams.toString()}`);
      setProperties(res.data.properties);
      setPages(res.data.pages);
      setCurrentPage(res.data.page);
    } catch (error) {
      console.error('Failed to fetch properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(1);
    // Keep local filter state synced with URL changes when navigating back/forty
    setFilters({
      city: searchParams.get('city') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      type: searchParams.get('type') || '',
      bhk: searchParams.get('bhk') || '',
      sort: searchParams.get('sort') || '',
    });
  }, [location.search]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });

    navigate(`/search?${params.toString()}`);
    if(window.innerWidth < 768) setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({
      city: '',
      minPrice: '',
      maxPrice: '',
      type: '',
      bhk: '',
      sort: '',
    });
    navigate('/search');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-screen flex flex-col md:flex-row gap-8">
      
      {/* Mobile filter toggle */}
      <div className="md:hidden mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Search Properties</h1>
        <button 
          onClick={() => setShowFilters(true)}
          className="btn-secondary flex items-center gap-2 px-3 py-1.5"
        >
          <FaFilter /> Filters
        </button>
      </div>

      {/* Filter Sidebar */}
      <aside className={`md:w-72 flex-shrink-0 ${showFilters ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden md:block'}`}>
        <div className="flex justify-between items-center mb-6 md:hidden">
          <h2 className="text-xl font-bold">Filters</h2>
          <button onClick={() => setShowFilters(false)} className="text-gray-500 hover:text-red-500">
            <FaTimes size={24} />
          </button>
        </div>

        <div className="bg-white md:rounded-xl md:shadow-md md:p-6 sticky top-24 border border-gray-100">
          <h2 className="text-lg font-bold mb-5 hidden md:block">Filter Options</h2>
          
          <form onSubmit={applyFilters} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">City/Area</label>
              <input
                type="text"
                name="city"
                value={filters.city}
                onChange={handleFilterChange}
                placeholder="e.g. Mumbai"
                className="input-field py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Min Price</label>
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="₹0"
                  className="input-field py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Max Price</label>
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="₹"
                  className="input-field py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Property Type</label>
              <select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="input-field py-2 text-sm bg-white"
              >
                <option value="">All Types</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Plot">Plot</option>
                <option value="House">House</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">BHK</label>
              <select
                name="bhk"
                value={filters.bhk}
                onChange={handleFilterChange}
                className="input-field py-2 text-sm bg-white"
              >
                <option value="">Any</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4+ BHK</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Sort By</label>
              <select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
                className="input-field py-2 text-sm bg-white"
              >
                <option value="newest">Newest First</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>
            </div>

            <div className="pt-4 flex flex-col gap-2">
              <button type="submit" className="w-full btn-primary py-2 text-sm">
                Apply Filters
              </button>
              <button 
                type="button" 
                onClick={clearFilters}
                className="w-full text-sm text-gray-500 hover:text-gray-800 py-2 border rounded-md hover:bg-gray-50 transition"
              >
                Clear All
              </button>
            </div>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1">
        <div className="hidden md:flex justify-between items-end mb-6 border-b pb-4">
          <h1 className="text-2xl font-bold text-gray-900">
            {properties.length > 0 ? 'Properties for Sale / Rent' : 'Search Results'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 font-medium">{properties.length} results found</span>
            
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-white shadow text-primary' : 'text-gray-600 hover:text-gray-900'}`}
              >
                <FaList /> List
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'map' ? 'bg-white shadow text-primary' : 'text-gray-600 hover:text-gray-900'}`}
              >
                <FaMapMarkedAlt /> Map
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaSearch className="text-gray-400 text-3xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No properties found</h2>
            <p className="text-gray-500">Try adjusting your filters or searching for a different area.</p>
            <button onClick={clearFilters} className="mt-6 btn-secondary">
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            {viewMode === 'map' ? (
              <PropertyMap properties={properties} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            )}

            {/* Pagination Placeholder if pages > 1 */}
            {pages > 1 && (
              <div className="mt-10 flex justify-center gap-2">
                {[...Array(pages).keys()].map(x => (
                  <button 
                    key={x + 1}
                    onClick={() => fetchProperties(x + 1)}
                    className={`w-10 h-10 rounded-md font-semibold ${
                      currentPage === x + 1 
                        ? 'bg-primary text-white' 
                        : 'bg-white text-gray-700 border hover:bg-gray-50'
                    }`}
                  >
                    {x + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
