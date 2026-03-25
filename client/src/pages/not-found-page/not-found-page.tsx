<<<<<<< Updated upstream
import { Link } from 'react-router-dom';
=======
import { Logo } from '../../components/logo/logo';
>>>>>>> Stashed changes

function NotFoundPage() {
  return (
    <div className="page page--gray page--not-found">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to="/">
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
          </div>
        </div>
      </header>

<<<<<<< Updated upstream
      <main className="page__main page__main--index page__main--index-empty">
        <div className="cities">
          <div className="cities__places-container cities__places-container--empty container">
            <section className="cities__no-places">
              <div className="cities__status-wrapper tabs__content">
                <b className="cities__status">404</b>
                <p className="cities__status-description">Page not found</p>
                <Link className="cities__login" to="/">Go to main page</Link>
              </div>
            </section>
            <div className="cities__right-section"></div>
          </div>
=======
      <main className="page__main page__main--not-found">
        <div className="container">
          <section className="not-found">
            <h1 className="not-found__title">404. Page not found</h1>
            <p className="not-found__description">
              Sorry, the page you are looking for does not exist.
            </p>
          </section>
>>>>>>> Stashed changes
        </div>
      </main>
    </div>
  );
}

<<<<<<< Updated upstream
export { NotFoundPage };
=======
export { NotFoundPage };
>>>>>>> Stashed changes
