import { Router } from 'express';
import {
  getAllReviews,
  createReview,
  deleteReview
} from '../controllers/reviewController.js';

const router = new Router();

// GET /api/reviews - все комментарии
router.get('/', getAllReviews);

// POST /api/reviews - создать комментарий
router.post('/', createReview);

// DELETE /api/reviews/:id - удалить комментарий
router.delete('/:id', deleteReview);

export default router;