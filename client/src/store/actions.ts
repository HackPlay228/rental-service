import { createAction } from '@reduxjs/toolkit';
import type { CityOffer, OffersList } from '../types/offer';
import type { SortOffer } from '../types/sort';

export const changeCity = createAction<CityOffer>('offers/changeCity');
export const setOffers = createAction<OffersList[]>('offers/setOffers');
export const setSortType = createAction<SortOffer>('offers/setSortType');