import { Offer } from '../models/offer.js';

// Получить все предложения
export const getAllOffers = async (req, res) => {
  try {
    const offers = await Offer.findAll({
      include: ['author'] // включаем информацию об авторе
    });
    res.json(offers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить предложение по ID
export const getOfferById = async (req, res) => {
  try {
    const { id } = req.params;
    const offer = await Offer.findByPk(id, {
      include: ['author']
    });
    
    if (!offer) {
      return res.status(404).json({ error: 'Предложение не найдено' });
    }
    
    res.json(offer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Создать новое предложение
export const createOffer = async (req, res) => {
  try {
    const offerData = req.body;
    const newOffer = await Offer.create(offerData);
    res.status(201).json(newOffer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Обновить предложение
export const updateOffer = async (req, res) => {
  try {
    const { id } = req.params;
    const offerData = req.body;
    
    const [updated] = await Offer.update(offerData, {
      where: { id }
    });
    
    if (!updated) {
      return res.status(404).json({ error: 'Предложение не найдено' });
    }
    
    const updatedOffer = await Offer.findByPk(id);
    res.json(updatedOffer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Удалить предложение
export const deleteOffer = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Offer.destroy({
      where: { id }
    });
    
    if (!deleted) {
      return res.status(404).json({ error: 'Предложение не найдено' });
    }
    
    res.status(204).send(); // 204 No Content
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Получить комментарии предложения
export const getOfferReviews = async (req, res) => {
  try {
    const { id } = req.params;
    const offer = await Offer.findByPk(id, {
      include: ['reviews']
    });
    
    if (!offer) {
      return res.status(404).json({ error: 'Предложение не найдено' });
    }
    
    res.json(offer.reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};