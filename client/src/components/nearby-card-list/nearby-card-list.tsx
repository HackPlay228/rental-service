import type { OffersList } from '../../types/offer';
import NearbyCard from '../nearby-card/nearby-card';

type NearbyCardListProps = {
  offers: OffersList[];
};

function NearbyCardList({ offers }: NearbyCardListProps) {
  return (
    <div className="near-places__list places__list">
      {offers.map((offer) => (
        <NearbyCard
          key={offer.id}
          id={offer.id}
          title={offer.title}
          type={offer.type}
          price={offer.price}
          previewImage={offer.previewImage}
          isPremium={offer.isPremium}
          rating={offer.rating}
        />
      ))}
    </div>
  );
}

export default NearbyCardList;