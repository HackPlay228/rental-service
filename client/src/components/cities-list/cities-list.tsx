import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { changeCity } from '../../store/actions';
import { CITIES_LOCATION } from '../../const';

function CitiesList() {
  const dispatch = useAppDispatch();
  const currentCity = useAppSelector((state) => state.city);

  return (
    <ul className="locations__list tabs__list">
      {CITIES_LOCATION.map((city) => (
        <li key={city.name} className="locations__item">
          <button
            className={`locations__item-link tabs__item ${currentCity.name === city.name ? 'tabs__item--active' : ''}`}
            type="button"
            onClick={() => dispatch(changeCity(city))}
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
            <span>{city.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CitiesList;