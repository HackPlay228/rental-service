import type { OffersList } from '../../types/offer';
import FavoriteCard from '../favorite-card/favorite-card';

type FavoriteCardListProps = {
  offers: OffersList[];
};

function FavoriteCardList({ offers }: FavoriteCardListProps) {
  // Группируем предложения по городам
  const groupedByCity = offers.reduce((acc, offer) => {
    const cityName = offer.city.name;
    if (!acc[cityName]) {
      acc[cityName] = [];
    }
    acc[cityName].push(offer);
    return acc;
  }, {} as Record<string, typeof offers>);

  return (
    <ul className="favorites__list">
      {Object.entries(groupedByCity).map(([cityName, cityOffers]) => (
        <li key={cityName} className="favorites__locations-items">
          <div className="favorites__locations locations locations--current">
            <div className="locations__item">
              <a className="locations__item-link" href="#">
                <span>{cityName}</span>
              </a>
            </div>
          </div>
          <div className="favorites__places">
            {cityOffers.map((offer) => (
              <FavoriteCard
                key={offer.id}
                id={offer.id}
                title={offer.title}
                type={offer.type}
                price={offer.price}
                previewImage={offer.previewImage}
                isPremium={offer.isPremium}
                rating={offer.rating}
                // УДАЛИТЕ ЭТУ СТРОКУ: cityName={cityName}
              />
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default FavoriteCardList;