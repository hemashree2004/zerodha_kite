import express from 'express';
import { save, view, createBasket } from '../controllers/watchlistController.js';

const router = express.Router();

router.post('/save', save);
router.get('/view', view);
router.post('/:userId/basket', createBasket); // New route

export default router;
