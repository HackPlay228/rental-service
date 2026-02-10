import { Router } from 'express';
import offerRoutes from './offerRoutes.js';
import userRoutes from './userRoutes.js';
import reviewRoutes from './reviewRoutes.js';

const router = new Router();

// Подключаем все роуты
router.use('/offers', offerRoutes);
router.use('/users', userRoutes);
router.use('/reviews', reviewRoutes);

// Тестовый маршрут
router.get('/test', (req, res) => {
  res.json({ message: 'API работает!' });
});

export default router;