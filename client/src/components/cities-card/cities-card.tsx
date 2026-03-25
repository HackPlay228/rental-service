<<<<<<< Updated upstream
import { Link } from 'react-router-dom';

function CitiesCard() {
  return (
    <article className="cities__card place-card">
      <div className="place-card__mark">
        <span>Premium</span>
      </div>
      <div className="cities__image-wrapper place-card__image-wrapper">
        <Link to="/offer/1">
          <img className="place-card__image" src="img/apartment-01.jpg" width="260" height="200" alt="Place image" />
=======
import { MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { FullOffer } from '../../types/offer';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { changeFavoriteStatusAction } from '../../store/api-actions';

type CitiesCardProps = {
  offer: FullOffer;
  onMouseEnter?: (offer: FullOffer) => void;
  onMouseLeave?: () => void;
};

function CitiesCard({ offer, onMouseEnter, onMouseLeave }: CitiesCardProps) {
  const ratingWidth = `${(offer.rating / 5) * 100}%`;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;
  const isFavoriteActive = isAuthorized && offer.isFavorite;

  const handleMouseEnter = () => {
    if (onMouseEnter) {
      onMouseEnter(offer);
    }
  };

  const handleMouseLeave = () => {
    if (onMouseLeave) {
      onMouseLeave();
    }
  };

  const handleBookmarkClick = (evt: MouseEvent<HTMLButtonElement>) => {
    evt.preventDefault();

    if (!isAuthorized) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(
      changeFavoriteStatusAction({
        offerId: offer.id,
        status: offer.isFavorite ? 0 : 1,
      })
    );
  };

  return (
    <article
      className="cities__card place-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {offer.isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className="cities__image-wrapper place-card__image-wrapper">
        <Link to={AppRoute.Offer.replace(':id', offer.id)}>
          <img
            className="place-card__image"
            src={offer.images[0]}
            width="260"
            height="200"
            alt={offer.title}
          />
>>>>>>> Stashed changes
        </Link>
      </div>
      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
<<<<<<< Updated upstream
            <b className="place-card__price-value">&euro;120</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button className="place-card__bookmark-button button" type="button">
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">To bookmarks</span>
=======
            <b className="place-card__price-value">&euro;{offer.price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button
            className={`place-card__bookmark-button button ${
              isFavoriteActive ? 'place-card__bookmark-button--active' : ''
            }`.trim()}
            type="button"
            onClick={handleBookmarkClick}
          >
            <svg className="place-card__bookmark-icon" width="18" height="19">
              <use xlinkHref="/img/sprite.svg#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">
              {isFavoriteActive ? 'In bookmarks' : 'To bookmarks'}
            </span>
>>>>>>> Stashed changes
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
<<<<<<< Updated upstream
            <span style={{width: '80%'}}></span>
=======
            <span style={{ width: ratingWidth }}></span>
>>>>>>> Stashed changes
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
<<<<<<< Updated upstream
          <Link to="/offer/1">Beautiful &amp; luxurious apartment at great location</Link>
        </h2>
        <p className="place-card__type">Apartment</p>
=======
          <a href="#">{offer.title}</a>
        </h2>
        <p className="place-card__type">
          {offer.type.charAt(0).toUpperCase() + offer.type.slice(1)}
        </p>
>>>>>>> Stashed changes
      </div>
    </article>
  );
}

export { CitiesCard };
