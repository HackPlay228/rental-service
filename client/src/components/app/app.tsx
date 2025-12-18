import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useAppDispatch } from '../../store/hooks';
import { setOffers } from '../../store/actions';
import { AppRoute, AuthorizationStatus } from '../../const';
import MainPage from '../../pages/main-page/main-page';
import LoginPage from '../../pages/login-page/login-page';
import FavoritesPage from '../../pages/favorites-page/favorites-page';
import OfferPage from '../../pages/offer-page/offer-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';
import PrivateRoute from '../private-route/private-route';
import type { FullOffer, OffersList } from '../../types/offer';
import { reviews } from '../../mocks/reviews';

type AppProps = {
  rentalOffersCount: number;
  offers: FullOffer[];
  offersList: OffersList[];
};

function App({ offers, offersList }: AppProps) { // Убрал rentalOffersCount из параметров
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setOffers(offersList));
  }, [dispatch, offersList]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={AppRoute.Main}
          element={<MainPage />}
        />
        <Route
          path={AppRoute.Login}
          element={<LoginPage />}
        />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.NoAuth}>
              <FavoritesPage 
                favoriteOffers={offersList.filter(offer => offer.isFavorite)} 
              />
            </PrivateRoute>
          }
        />
        <Route
          path="/offer/:id"
          element={
            <OfferPage 
            offers={offers} 
            nearbyOffers={offersList}
            reviews={reviews}
            />
          }
        />
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;