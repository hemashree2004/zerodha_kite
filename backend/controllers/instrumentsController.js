import Instrument from '../model/instruments.js';

export const searchInstruments = async (req, res) => {
  const query = req.query.q || req.query.symbol; // ✅ supports both

  if (!query) {
    return res.status(400).json({ error: 'Search query is missing' });
  }

  try {
    const results = await Instrument.find({
      $or: [
        { symbol: { $regex: query, $options: 'i' } },
        { name: { $regex: query, $options: 'i' } },
      ],
    }).limit(10);

    res.json(results);
  } catch (err) {
    console.error('Error searching instruments:', err);
    res.status(500).json({ error: 'Failed to search instruments' });
  }
};
