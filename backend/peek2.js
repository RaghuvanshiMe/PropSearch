import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/db.js';
import Property from './models/Property.js';

async function run() {
  await connectDB();
  const query = { status: { $in: ['Available', 'Pending Approval'] } };
  try {
    const count = await Property.countDocuments(query);
    console.log('Count:', count);

    const properties = await Property.find(query)
      .sort({ createdAt: -1 })
      .limit(12)
      .skip(0)
      .populate('seller', 'name email phone avatar');

    console.log('Properties:', JSON.stringify(properties, null, 2));

  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit();
  }
}
run();
