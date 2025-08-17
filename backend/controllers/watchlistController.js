import mongoose from 'mongoose';
import UserWatchlist from "../model/UserWatchlist.js";

// Save full watchlists (used when replacing the entire structure)
export const save = async (req, res) => {
  const { userId, watchlists } = req.body;

  if (!userId || !watchlists || typeof watchlists !== 'object') {
    return res.status(400).json({ error: "Invalid data" });
  }

  const transformed = Object.entries(watchlists).map(([watchlistName, wl]) => ({
    watchlistName,
    groups: Object.entries(wl.groups || {}).map(([groupName, stocks]) => ({
      groupName,
      stocks
    }))
  }));

  try {
    const existing = await UserWatchlist.findOne({ userId });

    if (existing) {
      existing.watchlists = transformed;
      await existing.save();
    } else {
      await UserWatchlist.create({ userId, watchlists: transformed });
    }

    res.json({ message: 'Saved successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// View watchlists for a user
export const view = async (req, res) => {
  try {
    const { userId } = req.query;
    const doc = await UserWatchlist.findOne({ userId });
    res.json(doc || { watchlists: [] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch watchlists' });
  }
};

// Create and append a new basket (watchlist) to the user’s existing watchlists
export const createBasket = async (req, res) => {
  const { userId } = req.params;
  const { basketName } = req.body;

  console.log('Creating basket for user:', userId);
  console.log('Basket name:', basketName);

  if (!basketName) {
    return res.status(400).json({ error: 'Basket name is required' });
  }

  try {
    const userWatchlist = await UserWatchlist.findOne({ userId });
    console.log('UserWatchlist found:', userWatchlist);

    if (!userWatchlist) {
      const newWatchlist = new UserWatchlist({
        userId,
        watchlists: [{
          watchlistName: basketName,
          groups: []
        }]
      });
      await newWatchlist.save();
      console.log('New watchlist created:', newWatchlist);
      return res.status(201).json({ message: 'Basket created', watchlists: newWatchlist.watchlists });
    }

    const duplicate = userWatchlist.watchlists.some(w => w.watchlistName === basketName);
    if (duplicate) {
      return res.status(409).json({ error: 'Basket with this name already exists' });
    }

    userWatchlist.watchlists.push({
      watchlistName: basketName,
      groups: []
    });

    await userWatchlist.save();
    console.log('Basket added:', userWatchlist);
    res.status(200).json({ message: 'Basket added', watchlists: userWatchlist.watchlists });
  } catch (err) {
    console.error('Error in createBasket:', err);
    res.status(500).json({ error: 'Error creating basket' });
  }
};
