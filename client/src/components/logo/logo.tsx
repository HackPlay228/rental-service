import { Link } from 'react-router-dom';
import logo from '/img/logo.svg'; // ← Добавьте импорт

function Logo() {
  return (
    <Link to="/" className="header__logo-link">
      <img 
        className="header__logo" 
        src={logo} // ← Используйте импортированное изображение
        alt="6 cities logo" 
        width="81" 
        height="41" 
      />
    </Link>
  );
}

export default Logo;