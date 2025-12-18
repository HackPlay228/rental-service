import { createReducer } from '@reduxjs/toolkit';
import type { CityOffer, OffersList } from '../types/offer';
import type { SortOffer } from '../types/sort';
import { CITIES_LOCATION } from '../const';
import { getCity } from '../utils';
import { changeCity, setOffers, setSortType } from './actions';

const defaultCity = getCity('Paris', CITIES_LOCATION);

type State = {
  city: CityOffer;
  offers: OffersList[];
  sortType: SortOffer;
};

const initialState: State = {
  city: defaultCity,
  offers: [],
  sortType: 'Popular',
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(setOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setSortType, (state, action) => {
      state.sortType = action.payload;
    });
});