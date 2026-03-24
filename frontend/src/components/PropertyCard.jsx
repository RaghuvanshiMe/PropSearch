import { Link } from 'react-router-dom';
import { FaBed, FaBath, FaMapMarkerAlt, FaRulerCombined } from 'react-icons/fa';

const PropertyCard = ({ property }) => {
  const imageUrl = property.images && property.images.length > 0 
    ? property.images[0].url 
    : 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <div className="card group">
      <Link to={`/property/${property._id}`}>
        <div className="relative h-60 overflow-hidden">
          <img
            src={imageUrl}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
            {property.propertyType}
          </div>
          {property.status === 'Sold' && (
            <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">
              Sold
            </div>
          )}
        </div>
        <div className="p-5">
          <div className="text-secondary font-bold text-2xl mb-1 flex items-center">
            ₹{property.price.toLocaleString('en-IN')}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 truncate mb-2 group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          <p className="text-gray-500 text-sm flex items-center mb-4 truncate">
            <FaMapMarkerAlt className="mr-1 text-gray-400" />
            {property.location.area}, {property.location.city}
          </p>
          <div className="flex border-t border-gray-100 pt-4 text-sm text-gray-600 gap-4">
            {property.bhk > 0 && (
              <div className="flex items-center gap-1.5" title="Bedrooms">
                <FaBed className="text-gray-400" />
                <span className="font-medium">{property.bhk}</span>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center gap-1.5" title="Bathrooms">
                <FaBath className="text-gray-400" />
                <span className="font-medium">{property.bathrooms}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 truncate ml-auto">
              <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium truncate max-w-[120px]">
                {property.furnishingStatus}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PropertyCard;
