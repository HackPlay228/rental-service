<<<<<<< Updated upstream
import { Link } from 'react-router-dom'; 
import { CitiesCard } from '../../components/cities-card/cities-card';

interface MainPageProps {
  rentalOffersCount: number;
}

function MainPage({ rentalOffersCount }: MainPageProps) {
=======
import { MouseEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { CitiesCardList } from '../../components/cities-card-list/cities-card-list';
import { Logo } from '../../components/logo/logo';
import { Map } from '../../components/map/map';
import { CitiesList } from '../../components/cities-list/cities-list';
import { SortOptions } from '../../components/sort-options/sort-options';
import { FullOffer } from '../../types/offer';
import { RootState, AppDispatch } from '../../store';
import { AppRoute, AuthorizationStatus, CITIES_LOCATION, SortOffersType } from '../../const';
import { changeCity } from '../../store/action';
import { sortOffers } from '../../utils';
import { SortType } from '../../types/sort';
import { logoutAction } from '../../store/api-actions';

function MainPage() {
  const dispatch = useDispatch<AppDispatch>();

  const currentCityName = useSelector((state: RootState) => state.cityName);
  const allOffers = useSelector((state: RootState) => state.offers);
  const authorizationStatus = useSelector((state: RootState) => state.authorizationStatus);
  const userData = useSelector((state: RootState) => state.userData);
  const favoritesCount = allOffers.filter((offer) => offer.isFavorite).length;

  const [selectedOffer, setSelectedOffer] = useState<FullOffer | null>(null);
  const [currentSortType, setCurrentSortType] = useState<SortType>(
    SortOffersType.Popular
  );

  const handleCardMouseEnter = (offer: FullOffer) => {
    setSelectedOffer(offer);
  };

  const handleCardMouseLeave = () => {
    setSelectedOffer(null);
  };

  const handleCityChange = (cityName: string) => {
    dispatch(changeCity(cityName));
    setSelectedOffer(null);
  };

  const handleLogoutClick = (evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    dispatch(logoutAction());
  };

  const handleSortChange = (sortType: SortType) => {
    setCurrentSortType(sortType);
  };

  const normalizedCurrentCityName = currentCityName.trim().toLowerCase();
  const filteredOffers = allOffers.filter(
    (offer) => offer.city.name.trim().toLowerCase() === normalizedCurrentCityName
  );

  const sortedOffers = sortOffers(filteredOffers, currentSortType);
  const city =
    CITIES_LOCATION.find((cityItem) => cityItem.name === currentCityName) ??
    CITIES_LOCATION[0];

>>>>>>> Stashed changes
  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
<<<<<<< Updated upstream
              <Link className="header__logo-link header__logo-link--active" to="/">
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link className="header__nav-link header__nav-link--profile" to="/favorites">
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">Oliver.conner@gmail.com</span>
                    <span className="header__favorite-count">3</span>
                  </Link>
                </li>
                <li className="header__nav-item">
                  <Link className="header__nav-link" to="/login">
                    <span className="header__signout">Sign out</span>
                  </Link>
                </li>
=======
              <Logo />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {authorizationStatus === AuthorizationStatus.Auth && userData ? (
                  <>
                    <li className="header__nav-item user">
                      <Link
                        className="header__nav-link header__nav-link--profile"
                        to={AppRoute.Favorites}
                      >
                        <div
                          className="header__avatar-wrapper user__avatar-wrapper"
                          style={{
                            backgroundImage: `url(${userData.avatar})`,
                            backgroundSize: 'cover',
                            borderRadius: '50%',
                          }}
                        ></div>
                        <span className="header__user-name user__name">{userData.email}</span>
                        <span className="header__favorite-count">{favoritesCount}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <a className="header__nav-link" href="#" onClick={handleLogoutClick}>
                        <span className="header__signout">Sign out</span>
                      </a>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Login}>
                      <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                )}
>>>>>>> Stashed changes
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
<<<<<<< Updated upstream
        <div className="tabs">
          <section className="locations container">
            <ul className="locations__list tabs__list">
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Paris</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Cologne</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Brussels</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item tabs__item--active" to="#">
                  <span>Amsterdam</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Hamburg</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Dusseldorf</span>
                </Link>
              </li>
            </ul>
          </section>
        </div>
        
=======

        <div className="tabs">
          <section className="locations container">
            <CitiesList
              cities={CITIES_LOCATION}
              activeCityName={currentCityName}
              onCityChange={handleCityChange}
            />
          </section>
        </div>

>>>>>>> Stashed changes
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
<<<<<<< Updated upstream
              <b className="places__found">{rentalOffersCount} places to stay in Amsterdam</b>
              <form className="places__sorting" action="#" method="get">
                <span className="places__sorting-caption">Sort by</span>
                <span className="places__sorting-type" tabIndex={0}>
                  Popular
                  <svg className="places__sorting-arrow" width="7" height="4">
                    <use xlinkHref="#icon-arrow-select"></use>
                  </svg>
                </span>
                <ul className="places__options places__options--custom places__options--opened">
                  <li className="places__option places__option--active" tabIndex={0}>Popular</li>
                  <li className="places__option" tabIndex={0}>Price: low to high</li>
                  <li className="places__option" tabIndex={0}>Price: high to low</li>
                  <li className="places__option" tabIndex={0}>Top rated first</li>
                </ul>
              </form>
              
              <div className="cities__places-list places__list tabs__content">
                <CitiesCard />
                <CitiesCard />
                <CitiesCard />
                <CitiesCard />
                <CitiesCard />
                <CitiesCard />
              </div>
            </section>
            
            <div className="cities__right-section">
              <section className="cities__map map"></section>
=======
              <b className="places__found">
                {sortedOffers.length} places to stay in {currentCityName}
              </b>

              <SortOptions
                currentSortType={currentSortType}
                onChange={handleSortChange}
              />

              <div className="cities__places-list places__list tabs__content">
                <CitiesCardList
                  key={currentCityName}
                  offers={sortedOffers}
                  onCardMouseEnter={handleCardMouseEnter}
                  onCardMouseLeave={handleCardMouseLeave}
                />
              </div>
            </section>

            <div className="cities__right-section">
              <Map
                className="cities__map map"
                city={city}
                points={sortedOffers}
                selectedPoint={selectedOffer}
              />
>>>>>>> Stashed changes
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export { MainPage };
