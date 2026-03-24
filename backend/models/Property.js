import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      city: String,
      area: String,
      pincode: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    propertyType: {
      type: String,
      required: true,
      enum: ['Apartment', 'Villa', 'Plot', 'Commercial', 'House'],
    },
    bhk: {
      type: Number,
      default: 0,
    },
    bathrooms: {
      type: Number,
      default: 0,
    },
    furnishingStatus: {
      type: String,
      enum: ['Fully Furnished', 'Semi Furnished', 'Unfurnished'],
      default: 'Unfurnished',
    },
    amenities: [String],
    images: [
      {
        url: String,
        public_id: String,
      },
    ],
    status: {
      type: String,
      required: true,
      enum: ['Pending Approval', 'Available', 'Sold', 'Rejected'],
      default: 'Available',
    },
  },
  { timestamps: true }
);

const Property = mongoose.model('Property', propertySchema);
export default Property;
