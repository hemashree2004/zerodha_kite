// /model/instruments.js
import mongoose from 'mongoose';

const instrumentSchema = new mongoose.Schema({
  symbol: String,
  name: String,
  exchange: String,
  lastPrice: Number,
  change: Number,
  percentChange: Number,
  open: Number,
  high: Number,
  low: Number,
  prevClose: Number,
  volume: Number,
  avgPrice: Number,
  lowerCircuit: Number,
  upperCircuit: Number,
  ltt: Date,
  defaultGTTPrice: Number
});

export default mongoose.model('Instrument', instrumentSchema);
