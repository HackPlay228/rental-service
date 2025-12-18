import { Link } from 'react-router-dom';

type NearbyCardProps = {
  id: string;
  title: string;
  type: string;
  price: number;
  isPremium: boolean;
  previewImage: string;
  rating: number;
};

function NearbyCard({ id, title, type, price, previewImage, isPremium, rating }: NearbyCardProps) {
  return (
    <article className="near-places__card place-card">
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className="near-places__image-wrapper place-card__image-wrapper">
        {/* ПРОВЕРЬ ЭТУ СТРОКУ: */}
        <Link to={`/offer/${id}`}>
          <img 
            className="place-card__image" 
            src={previewImage} 
            width="260" 
            height="200" 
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
          {/* И ЭТУ СТРОКУ: */}
          <Link to={`/offer/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}

export default NearbyCard;