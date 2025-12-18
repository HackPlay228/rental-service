import { useState } from 'react';
import { Link } from 'react-router-dom'; // ДОБАВИЛИ Link
import { useAppSelector } from '../../store/hooks';
import CitiesCardList from '../../components/cities-card-list/cities-card-list';
import CitiesList from '../../components/cities-list/cities-list';
import Logo from '../../components/logo/logo';
import Map from '../../components/map/map';
import { getOffersByCity, sortOffersByType } from '../../utils';
import SortOptions from '../../components/sort-options/sort-options';

function MainPage() {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  
  const city = useAppSelector((state) => state.city);

  const allOffers = useAppSelector((state) => state.offers); 
  const sortType = useAppSelector((state) => state.sortType);
  
  const cityOffers = getOffersByCity(city.name, allOffers);
  const sortedOffers = sortOffersByType(cityOffers, sortType);
  
  const points = cityOffers.map((offer) => offer.location);
  const activeOffer = activeCardId 
    ? allOffers.find(offer => offer.id === activeCardId) 
    : null;

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link 
                    className="header__nav-link header__nav-link--profile" 
                    to="/login" // ССЫЛКА НА СТРАНИЦУ ЛОГИНА
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">Sign in</span>
                  </Link>
                </li>
                <li className="header__nav-item">
                  <Link className="header__nav-link" to="/">
                    <span className="header__signout">Sign out</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList />
          </section>
        </div>
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">
                {cityOffers.length} {cityOffers.length === 1 ? 'place' : 'places'} to stay in {city.name}
              </b>
              
              <SortOptions />
              
              {cityOffers.length > 0 ? (
                <CitiesCardList 
                  offersList={sortedOffers} 
                  onCardHover={setActiveCardId}
                />
              ) : (
                <div className="cities__places-list places__list tabs__content">
                  <div className="cities__status-wrapper">
                    <b className="cities__status">No places to stay available</b>
                    <p className="cities__status-description">
                      We could not find any property available at the moment in {city.name}
                    </p>
                  </div>
                </div>
              )}
            </section>
            <div className="cities__right-section">
              <section className="cities__map map">
                <Map 
                  city={city.location}
                  points={points}
                  selectedPoint={activeOffer?.location}
                />
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;