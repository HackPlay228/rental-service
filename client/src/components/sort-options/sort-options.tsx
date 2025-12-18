import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setSortType } from '../../store/actions';
import { SortOffersType } from '../../const';
import type { SortOffer } from '../../types/sort';

function SortOptions() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const currentSort = useAppSelector((state) => state.sortType);

  const handleSortClick = (sortType: SortOffer) => {
    dispatch(setSortType(sortType));
    setIsOpen(false);
  };

  const sortTypes: SortOffer[] = ['Popular', 'PriceToHigh', 'PriceToLow', 'TopRated'];

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span 
        className="places__sorting-type" 
        tabIndex={0}
        onClick={() => setIsOpen(!isOpen)}
      >
        {SortOffersType[currentSort]}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      {isOpen && (
        <ul className="places__options places__options--custom places__options--opened">
          {sortTypes.map((type) => (
            <li 
              key={type}
              className={`places__option ${currentSort === type ? 'places__option--active' : ''}`}
              tabIndex={0}
              onClick={() => handleSortClick(type)}
            >
              {SortOffersType[type]}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

export default SortOptions;