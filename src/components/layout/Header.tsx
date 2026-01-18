import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export const Header: React.FC = () => {
  const { totalItems } = useCart();
  const hasItems = totalItems > 0;

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">QPICK</Link>
        
        <nav className="header__nav">
          <ul className="header__list">
            <li>
              <Link to="/favorites" className="header__list-link">
                <img src="/images/links/favorite.svg" alt="Избранное" />
                <span className="header__badge" hidden></span>
              </Link>
            </li>
            <li>
              <Link to="/cart" className="header__list-link">
                <img src="/images/links/cart.svg" alt="Корзина" />
                <span className="header__badge" hidden={!hasItems}>
                  {hasItems ? totalItems : ''}
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};