import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const propertySchema = new mongoose.Schema({
  title: String,
  status: String,
  location: Object
}, { strict: false });

const Property = mongoose.model('Property', propertySchema);

async function run() {
  try {
    const all = await Property.find();
    const query = { status: { $in: ['Available', 'Pending Approval'] } };
    const filtered = await Property.find(query);
    console.log(`All properties: ${all.length}, Filtered matching status: ${filtered.length}`);
  } catch (err) {
    console.error(err);
  } finally {
    process.exit();
  }
}
run();
