import express from 'express';
import { getFavorites, toggleFavorite } from '../controllers/userController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/favorites').get(protect, getFavorites);
router.route('/favorites/:propertyId').post(protect, toggleFavorite);

export default router;
