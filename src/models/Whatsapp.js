import mongoose from 'mongoose';

const whatsappSchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true, unique: true },
  body: { type: String, required: true },
  timestamp: { type: String, required: true },
  name: {type: String, required: true}
});

const Whatsapp = mongoose.model('Whatsapp', whatsappSchema);

export default Whatsapp;
