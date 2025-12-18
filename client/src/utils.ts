import type { CityOffer, OffersList } from './types/offer';
import type { SortOffer } from './types/sort';

export function getCity(name: string, cities: CityOffer[]): CityOffer {
  const foundCity = cities.find(city => city.name === name);
  if (!foundCity) {
    throw new Error(`City ${name} not found`);
  }
  return foundCity;
}

export function getOffersByCity(cityName: string, offers: OffersList[]): OffersList[] {
  return offers.filter(offer => offer.city.name === cityName);
}

export function sortOffersByType(offers: OffersList[], type: SortOffer): OffersList[] {
  const sorted = [...offers];
  
  switch (type) {
    case 'PriceToHigh':
      return sorted.sort((a, b) => a.price - b.price);
    case 'PriceToLow':
      return sorted.sort((a, b) => b.price - a.price);
    case 'TopRated':
      return sorted.sort((a, b) => b.rating - a.rating);
    default: // 'Popular'
      return sorted;
  }
}