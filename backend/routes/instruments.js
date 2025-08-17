import express from 'express';
import Instrument from '../model/instruments.js';
import { searchInstruments } from '../controllers/instrumentsController.js';

const router = express.Router();

// Route to update instrument prices
router.put('/:symbol', async (req, res) => {
  const { symbol } = req.params;
  const { triggerPrice, price } = req.body;

  try {
    const updated = await Instrument.findOneAndUpdate(
      { symbol },
      {
        $set: {
          defaultGTTPrice: triggerPrice,
          lastPrice: price,
        },
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Instrument not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route to search instruments
router.get('/search', searchInstruments);

export default router;
