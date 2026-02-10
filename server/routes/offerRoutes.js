import { Router } from 'express';
import {
  getAllOffers,
  getOfferById,
  createOffer,
  updateOffer,
  deleteOffer,
  getOfferReviews
} from '../controllers/offerController.js';

const router = new Router();

// GET /api/offers - все предложения
router.get('/', getAllOffers);

// GET /api/offers/:id - предложение по ID
router.get('/:id', getOfferById);

// POST /api/offers - создать предложение
router.post('/', createOffer);

// PUT /api/offers/:id - обновить предложение
router.put('/:id', updateOffer);

// DELETE /api/offers/:id - удалить предложение
router.delete('/:id', deleteOffer);

// GET /api/offers/:id/reviews - комментарии предложения
router.get('/:id/reviews', getOfferReviews);

export default router;