import express from 'express';
import {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getMyProperties,
} from '../controllers/propertyController.js';
import { protect, seller } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// Public routes for searching and viewing
router.route('/').get(getProperties);

// Specific path for sellers to view their properties
router.route('/my-properties').get(protect, seller, getMyProperties);

// CRUD routes for sellers
router.route('/').post(protect, seller, upload.array('images', 5), createProperty);
router
  .route('/:id')
  .get(getPropertyById)
  .put(protect, updateProperty)
  .delete(protect, deleteProperty);

export default router;
