import express from 'express';
import {
  getUsers,
  deleteUser,
  getAllProperties,
  updatePropertyStatus,
} from '../controllers/adminController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/users').get(protect, admin, getUsers);
router.route('/users/:id').delete(protect, admin, deleteUser);

router.route('/properties').get(protect, admin, getAllProperties);
router.route('/properties/:id/status').put(protect, admin, updatePropertyStatus);

export default router;
