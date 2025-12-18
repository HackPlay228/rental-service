import type { OffersList } from '../../types/offer';
import CitiesCard from '../cities-card/cities-card';

type CitiesCardListProps = {
  offersList: OffersList[];
  onCardHover?: (id: string | null) => void;
};

function CitiesCardList({ offersList, onCardHover }: CitiesCardListProps) {
  return (
    <div className="cities__places-list places__list tabs__content">
      {offersList.map((item) => (
        <CitiesCard
          key={item.id}
          id={item.id}
          title={item.title}
          type={item.type}
          price={item.price}
          previewImage={item.previewImage}
          isPremium={item.isPremium}
          rating={item.rating}
          onMouseOver={() => onCardHover?.(item.id)}
          onMouseOut={() => onCardHover?.(null)}
        />
      ))}
    </div>
  );
}

export default CitiesCardList;