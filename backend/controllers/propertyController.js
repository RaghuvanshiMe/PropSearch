import Property from '../models/Property.js';
import { cloudinary } from '../middlewares/uploadMiddleware.js';

// @desc    Fetch all approved properties based on filters
// @route   GET /api/properties
// @access  Public
export const getProperties = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, type, bhk, furnishing, sort } = req.query;
    
    // Fetch available properties (also including pending for easier testing)
    let query = { status: { $in: ['Available', 'Pending Approval'] } };


    if (city) query['location.city'] = { $regex: city, $options: 'i' };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (type) query.propertyType = type;
    if (bhk) query.bhk = Number(bhk);
    if (furnishing) query.furnishingStatus = furnishing;

    let sortingOptions = { createdAt: -1 }; // Default: Newest first
    if (sort === 'priceLow') sortingOptions = { price: 1 };
    if (sort === 'priceHigh') sortingOptions = { price: -1 };

    const page = Number(req.query.pageNumber) || 1;
    const pageSize = 12;

    const count = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .sort(sortingOptions)
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .populate('seller', 'name email phone avatar');

    res.json({ properties, page, pages: Math.ceil(count / pageSize) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single property
// @route   GET /api/properties/:id
// @access  Public
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'seller',
      'name email phone'
    );

    if (property) {
      res.json(property);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a property
// @route   POST /api/properties
// @access  Private (Seller/Admin)
export const createProperty = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      location,
      propertyType,
      bhk,
      bathrooms,
      furnishingStatus,
      amenities,
    } = req.body;

    const uploadedImages = req.files
      ? req.files.map((file) => ({
          url: file.path,
          public_id: file.filename,
        }))
      : [];

    const property = new Property({
      seller: req.user._id,
      title,
      description,
      price,
      location: typeof location === 'string' ? JSON.parse(location) : location,
      propertyType,
      bhk,
      bathrooms,
      furnishingStatus,
      amenities: typeof amenities === 'string' ? JSON.parse(amenities) : amenities,
      images: uploadedImages,
      // Status 'Pending Approval' by default via Schema
    });

    const createdProperty = await property.save();
    res.status(201).json(createdProperty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a property
// @route   PUT /api/properties/:id
// @access  Private (Seller who owns it or Admin)
export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (property) {
      // Check ownership or admin
      if (
        property.seller.toString() !== req.user._id.toString() &&
        req.user.role !== 'Admin'
      ) {
        return res
          .status(403)
          .json({ message: 'Not authorized to edit this property' });
      }

      property.title = req.body.title || property.title;
      property.description = req.body.description || property.description;
      property.price = req.body.price || property.price;
      property.location = req.body.location ? (typeof req.body.location === 'string' ? JSON.parse(req.body.location) : req.body.location) : property.location;
      property.propertyType = req.body.propertyType || property.propertyType;
      property.bhk = req.body.bhk || property.bhk;
      property.bathrooms = req.body.bathrooms || property.bathrooms;
      property.furnishingStatus = req.body.furnishingStatus || property.furnishingStatus;
      property.amenities = req.body.amenities ? (typeof req.body.amenities === 'string' ? JSON.parse(req.body.amenities) : req.body.amenities) : property.amenities;
      
      // If Admin updates the status (Available | Rejected | Sold)
      if (req.user.role === 'Admin' && req.body.status) {
        property.status = req.body.status;
      }

      const updatedProperty = await property.save();
      res.json(updatedProperty);
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a property
// @route   DELETE /api/properties/:id
// @access  Private (Seller who owns it or Admin)
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (property) {
      if (
        property.seller.toString() !== req.user._id.toString() &&
        req.user.role !== 'Admin'
      ) {
        return res
          .status(403)
          .json({ message: 'Not authorized to delete this property' });
      }

      // Optional: Delete images from Cloudinary
      if (property.images && property.images.length > 0) {
        for (const img of property.images) {
          if (img.public_id) {
            await cloudinary.uploader.destroy(img.public_id);
          }
        }
      }

      await property.deleteOne();
      res.json({ message: 'Property removed' });
    } else {
      res.status(404).json({ message: 'Property not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's properties (seller dashboard)
// @route   GET /api/properties/my-properties
// @access  Private (Seller)
export const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ seller: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
