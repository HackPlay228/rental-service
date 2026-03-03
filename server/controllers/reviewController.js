import { Review } from '../models/review.js';
import { Offer } from '../models/offer.js';

// Получить все комментарии
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      include: ['author', 'offer']
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Создать новый комментарий
export const createReview = async (req, res) => {
  try {
    const reviewData = req.body;
    const newReview = await Review.create(reviewData);
    
    // Обновляем счетчик комментариев у предложения
    const offer = await Offer.findByPk(reviewData.offerId);
    if (offer) {
      offer.commentsCount += 1;
      await offer.save();
    }
    
    res.status(201).json(newReview);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Удалить комментарий
export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const review = await Review.findByPk(id);
    
    if (!review) {
      return res.status(404).json({ error: 'Комментарий не найден' });
    }
    
    // Уменьшаем счетчик комментариев у предложения
    const offer = await Offer.findByPk(review.offerId);
    if (offer && offer.commentsCount > 0) {
      offer.commentsCount -= 1;
      await offer.save();
    }
    
    await review.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};