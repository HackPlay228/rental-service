// src/types/sort.ts

/**
 * Типы сортировки предложений
 * 'Popular' - Популярные (по умолчанию)
 * 'PriceToHigh' - Цена: от низкой к высокой
 * 'PriceToLow' - Цена: от высокой к низкой
 * 'TopRated' - Сначала с высоким рейтингом
 */
export type SortOffer = 'Popular' | 'PriceToHigh' | 'PriceToLow' | 'TopRated';