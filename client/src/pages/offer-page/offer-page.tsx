import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { FullOffer, OffersList } from '../../types/offer';
import type { Review } from '../../types/review';
import NotFoundPage from '../not-found-page/not-found-page';
import Logo from '../../components/logo/logo';
import ReviewList from '../../components/review-list/review-list';
import ReviewForm from '../../components/review-form/review-form';
import Map from '../../components/map/map';
import NearbyCardList from '../../components/nearby-card-list/nearby-card-list';

type OfferPageProps = {
  offers: FullOffer[];
  nearbyOffers?: OffersList[];
  reviews?: Review[];
};

function OfferPage({ offers, nearbyOffers = [], reviews = [] }: OfferPageProps) {
  const params = useParams();
  const offer = offers.find((item) => item.id === params.id);
  
  const [currentReviews, setCurrentReviews] = useState<Review[]>(reviews);

  if (!offer) {
    return <NotFoundPage />;
  }

  // Функция для добавления отзыва
  const handleAddReview = (newReviewData: { rating: number; review: string }) => {
    const newReview: Review = {
      id: `review-${Date.now()}`,
      comment: newReviewData.review,
      date: new Date().toISOString(),
      rating: newReviewData.rating,
      user: {
        name: 'Oliver',
        avatarUrl: '/img/avatar-angelina.jpg',
        isPro: true
      }
    };
    
    setCurrentReviews(prevReviews => [newReview, ...prevReviews]);
  };

  // Берем 3 предложения неподалеку
  const filteredNearbyOffers = nearbyOffers
    .filter(item => item.id !== offer.id)
    .slice(0, 3);

  const points = [
    offer.location,
    ...filteredNearbyOffers.map(item => item.location)
  ];

  return (
    <div className="page">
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
                    to="/favorites"
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper">
                      <img 
                        src="/img/avatar-angelina.jpg" 
                        alt="User avatar" 
                        style={{width: '100%', height: '100%', borderRadius: '50%'}}
                      />
                    </div>
                    <span className="header__user-name user__name">Oliver.conner@gmail.com</span>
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

      <main className="page__main page__main--property">
        <section className="property">
          <div className="property__gallery-container container">
            <div className="property__gallery">
              {offer.images.slice(0, 6).map((image, index) => (
                <div key={index} className="property__image-wrapper">
                  <img 
                    className="property__image" 
                    src={image} 
                    alt={`${offer.title} - view ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="property__container container">
            <div className="property__wrapper">
              {offer.isPremium && (
                <div className="property__mark">
                  <span>Premium</span>
                </div>
              )}
              
              <div className="property__name-wrapper">
                <h1 className="property__name">
                  {offer.title}
                </h1>
                <button 
                  className={`property__bookmark-button button ${offer.isFavorite ? 'property__bookmark-button--active' : ''}`} 
                  type="button"
                >
                  <svg className="property__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">
                    {offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}
                  </span>
                </button>
              </div>

              <div className="property__rating rating">
                <div className="property__stars rating__stars">
                  <span style={{ width: `${Math.round(offer.rating) * 20}%` }}></span>
                </div>
                <span className="property__rating-value rating__value">{offer.rating}</span>
              </div>

              <ul className="property__features">
                <li className="property__feature property__feature--entire">
                  {offer.type.charAt(0).toUpperCase() + offer.type.slice(1)}
                </li>
                <li className="property__feature property__feature--bedrooms">
                  {offer.bedrooms} {offer.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                </li>
                <li className="property__feature property__feature--adults">
                  Max {offer.maxAdults} {offer.maxAdults === 1 ? 'adult' : 'adults'}
                </li>
              </ul>

              <div className="property__price">
                <b className="property__price-value">&euro;{offer.price}</b>
                <span className="property__price-text">&nbsp;night</span>
              </div>

              <div className="property__inside">
                <h2 className="property__inside-title">What&apos;s inside</h2>
                <ul className="property__inside-list">
                  {offer.goods.map((good) => (
                    <li key={good} className="property__inside-item">
                      {good}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="property__host">
                <h2 className="property__host-title">Meet the host</h2>
                <div className="property__host-user user">
                  <div className={`property__avatar-wrapper user__avatar-wrapper ${offer.host.isPro ? 'property__avatar-wrapper--pro' : ''}`}>
                    <img 
                      className="property__avatar user__avatar" 
                      src={offer.host.avatarUrl} 
                      width="74" 
                      height="74" 
                      alt={offer.host.name}
                    />
                  </div>
                  <span className="property__user-name">{offer.host.name}</span>
                  {offer.host.isPro && (
                    <span className="property__user-status">Pro</span>
                  )}
                </div>
                <div className="property__description">
                  <p className="property__text">{offer.description}</p>
                </div>
              </div>

              <section className="property__reviews reviews">
                <h2 className="reviews__title">
                  Reviews · <span className="reviews__amount">{currentReviews.length}</span>
                </h2>
                <ReviewList reviews={currentReviews} />
                <ReviewForm onAddReview={handleAddReview} />
              </section>
            </div>
          </div>

          <section className="property__map map">
            <Map 
              city={offer.city.location}
              points={points}
              selectedPoint={offer.location}
            />
          </section>
        </section>

        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <NearbyCardList offers={filteredNearbyOffers} />
          </section>
        </div>
      </main>

      <footer className="footer container">
        <Link className="footer__logo-link" to="/">
          <img 
            className="footer__logo" 
            src="/img/logo.svg" 
            alt="6 cities logo" 
            width="64" 
            height="33"
          />
        </Link>
      </footer>
    </div>
  );
}

export default OfferPage;