import React from 'react';
import styles from './Navbar.module.css';
import { useSelector, useDispatch } from 'react-redux'
import { setSearchValue } from '../feature/search/searchSlice.js';

import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';

const Navbar = () => {

  const dispatch = useDispatch();
  const searchValue = useSelector((state) => state.search.searchValue);
  const cartValue = useSelector((state) => state.cart.cart);
  let navigate = useNavigate();
  
  return (
    <nav className={styles.navbar}>
      <div className={styles.navLogo}>
        <h2>My<span>Shop</span></h2>
      </div>
      <div className={styles.navSearch}>
        <input
          type="text"
          placeholder="Search for products..."
          className={styles.searchInput}
          onChange={(e) => { dispatch(setSearchValue(e.target.value)) }}
        />
        <button className={styles.searchBtn}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
          </svg>
        </button>
      </div>
      <div className={styles.navActions}>
        <button className={styles.signupBtn} onClick={() => navigate('/sign-up')}>Sign Up</button>

        <div className={styles.cartIcon} onClick={() => navigate('/AddCart')}>
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
          </svg>
          <span className={styles.cartBadge}>{cartValue}</span>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;