import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { OffersList } from '../../types/offer';
import CitiesCardList from '../../components/cities-card-list/cities-card-list';
import Logo from '../../components/logo/logo';
import Map from '../../components/map/map';

type MainPageProps = {
  rentalOffersCount: number;
  offersList: OffersList[];
};

// Функция для получения координат городов по умолчанию
function getDefaultCityLocation(cityName: string) {
  const locations: Record<string, { latitude: number; longitude: number; zoom: number }> = {
    'Paris': { latitude: 48.8566, longitude: 2.3522, zoom: 13 },
    'Cologne': { latitude: 50.9375, longitude: 6.9603, zoom: 13 },
    'Brussels': { latitude: 50.8503, longitude: 4.3517, zoom: 13 },
    'Amsterdam': { latitude: 52.37454, longitude: 4.897976, zoom: 13 },
    'Hamburg': { latitude: 53.5511, longitude: 9.9937, zoom: 13 },
    'Dusseldorf': { latitude: 51.2277, longitude: 6.7735, zoom: 13 },
  };
  
  return locations[cityName] || { latitude: 52.37454, longitude: 4.897976, zoom: 13 };
}

function MainPage({ offersList }: MainPageProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [activeCity, setActiveCity] = useState<string>('Amsterdam');
  
  // Все предложения для активного города
  const cityOffers = offersList.filter(offer => offer.city.name === activeCity);
  
  // Получаем данные города (либо из первого предложения, либо дефолтные)
  const cityData = cityOffers[0]?.city || { 
    name: activeCity, 
    location: getDefaultCityLocation(activeCity)
  };

  const points = cityOffers.map(offer => offer.location);

  // Находим активную карточку
  const activeOffer = activeCardId 
    ? offersList.find(offer => offer.id === activeCardId) 
    : null;

  const cities = ['Paris', 'Cologne', 'Brussels', 'Amsterdam', 'Hamburg', 'Dusseldorf'];

  // DEBUG: Выводим информацию в консоль
  useEffect(() => {
    console.log('Active city:', activeCity);
    console.log('City offers:', cityOffers);
    console.log('All offers:', offersList);
    console.log('Offers by city:');
    cities.forEach(city => {
      const count = offersList.filter(o => o.city.name === city).length;
      console.log(`  ${city}: ${count} offers`);
    });
  }, [activeCity, cityOffers, offersList]);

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
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <ul className="locations__list tabs__list">
              {cities.map((city) => (
                <li key={city} className="locations__item">
                  <button 
                    className={`locations__item-link tabs__item ${activeCity === city ? 'tabs__item--active' : ''}`}
                    type="button"
                    onClick={() => setActiveCity(city)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: 'inherit',
                      color: 'inherit',
                      padding: '0',
                      fontFamily: 'inherit'
                    }}
                  >
                    <span>{city}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">
                {cityOffers.length} {cityOffers.length === 1 ? 'place' : 'places'} to stay in {activeCity}
              </b>
              <form className="places__sorting" action="#" method="get">
                <span className="places__sorting-caption">Sort by</span>
                <span className="places__sorting-type" tabIndex={0}>
                  Popular
                  <svg className="places__sorting-arrow" width="7" height="4">
                    <use xlinkHref="#icon-arrow-select"></use>
                  </svg>
                </span>
                <ul className="places__options places__options--custom places__options--opened">
                  <li className="places__option" tabIndex={0}>Popular</li>
                  <li className="places__option" tabIndex={0}>Price: low to high</li>
                  <li className="places__option" tabIndex={0}>Price: high to low</li>
                  <li className="places__option" tabIndex={0}>Top rated first</li>
                </ul>
              </form>
              {cityOffers.length > 0 ? (
                <CitiesCardList 
                  offersList={cityOffers} 
                  onCardHover={setActiveCardId}
                />
              ) : (
                <div className="cities__places-list places__list tabs__content">
                  <div className="cities__status-wrapper">
                    <b className="cities__status">No places to stay available</b>
                    <p className="cities__status-description">
                      We could not find any property available at the moment in {activeCity}
                    </p>
                  </div>
                </div>
              )}
            </section>
            <div className="cities__right-section">
              <section className="cities__map map">
                <Map 
                  city={cityData.location}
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