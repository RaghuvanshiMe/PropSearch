import User from '../models/User.js';
import Property from '../models/Property.js';

// @desc    Get user's saved properties (favorites)
// @route   GET /api/users/favorites
// @access  Private
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedProperties',
      populate: { path: 'seller', select: 'name email phone' },
    });

    if (user) {
      res.json(user.savedProperties);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle save/remove property from favorites
// @route   POST /api/users/favorites/:propertyId
// @access  Private
export const toggleFavorite = async (req, res) => {
  try {
    const propertyId = req.params.propertyId;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const isSaved = user.savedProperties.includes(propertyId);

    if (isSaved) {
      // Remove from favorites
      user.savedProperties = user.savedProperties.filter(
        (id) => id.toString() !== propertyId.toString()
      );
    } else {
      // Add to favorites
      user.savedProperties.push(propertyId);
    }

    await user.save();
    
    // Return updated populated favorites
    const updatedUser = await User.findById(req.user._id).populate({
      path: 'savedProperties',
      populate: { path: 'seller', select: 'name email phone' },
    });

    res.json({
      message: isSaved ? 'Property removed from favorites' : 'Property added to favorites',
      favorites: updatedUser.savedProperties,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
