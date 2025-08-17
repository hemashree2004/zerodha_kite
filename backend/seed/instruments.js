// backend/seed/instruments.js
import mongoose from 'mongoose';
import Instrument from '../model/instruments.js';

await mongoose.connect('mongodb+srv://rainasusan220:raina@cluster0.k7cntxh.mongodb.net/zerodha_clone?retryWrites=true&w=majority');

await Instrument.insertMany([
  {
    symbol: "ASHOKLEY",
    name: "Ashok Leyland",
    exchange: "NSE",
    lastPrice: 252.95,
    change: 6.70,
    percentChange: 2.72,
    volume: "91,11,254",
    open: 250,
    high: 253.95,
    low: 247,
    prevClose: 246.25,
    avgPrice: 251.30,
    lowerCircuit: 227.65,
    upperCircuit: 278.20,
    ltt: "2025-07-14T15:59:28",
    defaultGTTPrice: 252.95
  },
  {
    "symbol": "RELIANCE",
    "name": "Reliance Industries",
    "exchange": "NSE",
    "lastPrice": 2487.32,
    "change": 36.45,
    "percentChange": 1.49,
    "volume": "1,21,45,998",
    "open": 2450.0,
    "high": 2499.0,
    "low": 2430.0,
    "prevClose": 2450.87,
    "avgPrice": 2475.0,
    "lowerCircuit": 2205.78,
    "upperCircuit": 2695.96,
    "ltt": "2025-07-14T15:58:12",
    "defaultGTTPrice": 1332.5
  },
  {
    "symbol": "INFY",
    "name": "Infosys",
    "exchange": "NSE",
    "lastPrice": 1532.78,
    "change": 17.61,
    "percentChange": 1.16,
    "volume": "56,78,321",
    "open": 1510.0,
    "high": 1545.0,
    "low": 1501.55,
    "prevClose": 1515.17,
    "avgPrice": 1528.0,
    "lowerCircuit": 1363.65,
    "upperCircuit": 1666.69,
    "ltt": "2025-07-14T15:57:45",
    "defaultGTTPrice": 252.95
  },
  {
    "symbol": "TCS",
    "name": "Tata Consultancy Services",
    "exchange": "NSE",
    "lastPrice": 3421.65,
    "change": -28.32,
    "percentChange": -0.83,
    "volume": "32,12,789",
    "open": 3450.0,
    "high": 3475.0,
    "low": 3405.0,
    "prevClose": 3450.0,
    "avgPrice": 3430.0,
    "lowerCircuit": 3105.0,
    "upperCircuit": 3795.0,
    "ltt": "2025-07-14T15:58:53",
    "defaultGTTPrice": 532.5
  },
  {
    "symbol": "SBIN",
    "name": "State Bank of India",
    "exchange": "NSE",
    "lastPrice": 598.23,
    "change": 12.45,
    "percentChange": 2.12,
    "volume": "78,22,331",
    "open": 582.0,
    "high": 601.0,
    "low": 579.5,
    "prevClose": 585.78,
    "avgPrice": 591.0,
    "lowerCircuit": 527.2,
    "upperCircuit": 644.36,
    "ltt": "2025-07-14T15:59:10",
    "defaultGTTPrice": 802.2
  }
  // Add more mock instruments
]);

console.log("Seeded instruments ✅");
process.exit();
