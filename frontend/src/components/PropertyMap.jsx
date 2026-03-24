import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconRetinaUrl: iconRetina,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const PropertyMap = ({ properties }) => {
  // Default center if no properties or no coords (Mumbai)
  const defaultCenter = [19.0760, 72.8777];

  // Map properties to their coordinates, with fallback
  const mapData = properties.map((prop, index) => {
    let lat = defaultCenter[0];
    let lng = defaultCenter[1];

    if (prop.location?.coordinates?.lat && prop.location?.coordinates?.lng) {
      lat = prop.location.coordinates.lat;
      lng = prop.location.coordinates.lng;
    } else {
      // Create a deterministic pseudo-random offset so markers don't overlap completely
      // using the index to slightly offset them around the default center
      const offsetLat = (Math.sin(index) * 0.05);
      const offsetLng = (Math.cos(index) * 0.05);
      lat += offsetLat;
      lng += offsetLng;
    }

    return { ...prop, lat, lng };
  });

  return (
    <div className="w-full h-[600px] rounded-xl overflow-hidden shadow-md border border-gray-200 z-0 relative">
      <MapContainer center={defaultCenter} zoom={11} scrollWheelZoom={false} className="w-full h-full z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {mapData.map((prop) => (
          <Marker key={prop._id} position={[prop.lat, prop.lng]}>
            <Popup className="property-popup">
              <div className="w-48">
                <div className="h-32 bg-gray-200 rounded-t-md overflow-hidden mb-2">
                  {prop.images && prop.images.length > 0 ? (
                    <img src={prop.images[0].url} alt={prop.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                  )}
                </div>
                <div className="px-1 pb-1">
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{prop.title}</h3>
                  <p className="text-primary font-bold text-sm mt-1">₹{prop.price.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{prop.location?.city}, {prop.location?.area}</p>
                  <Link to={`/property/${prop._id}`} className="block text-center mt-2 bg-primary text-white text-xs py-1.5 hover:bg-red-700 transition rounded font-medium">
                    View Details
                  </Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default PropertyMap;
