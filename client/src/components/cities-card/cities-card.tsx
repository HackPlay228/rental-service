import { Link } from 'react-router-dom';

type CitiesCardProps = {
  id: string;
  title: string;
  type: string;
  price: number;
  isPremium: boolean;
  previewImage: string;
  rating: number;
  onMouseOver?: () => void;
  onMouseOut?: () => void;
};

function CitiesCard({ 
  id, title, type, price, previewImage, isPremium, rating, 
  onMouseOver, onMouseOut 
}: CitiesCardProps) {
  return (
    <article 
      className="cities__card place-card"
      onMouseOver={onMouseOver}
      onMouseOut={onMouseOut}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className="cities__image-wrapper place-card__image-wrapper">
        <Link to={`/offer/${id}`}> {/* Убрать AppRoute.Offer */}
          <img 
            className="place-card__image" 
            src={previewImage.startsWith('/') ? previewImage : `/${previewImage}`} 
            width="268" 
            height="208" 
            alt={title}
          />
        </Link>
      </div>
      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: `${(rating / 5) * 100}%` }}></span>
          </div>
          <span className="place-card__rating-value rating__value">{rating}</span>
        </div>
        <h2 className="place-card__name">
          <Link to={`/offer/${id}`}>{title}</Link> {/* Убрать AppRoute.Offer */}
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}

export default CitiesCard;