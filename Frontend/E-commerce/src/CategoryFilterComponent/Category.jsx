import React from 'react';
import styles from './Category.module.css';

const CategoryFilter = ({setChangeCategory}) => {
  return (
    <div className={styles.filterContainer}>
      <button className={styles.filterBtn} onClick={()=>{setChangeCategory('All')}}>All</button>
      <button className={styles.filterBtn}  onClick={()=>{setChangeCategory('Electronics')}}>Electronics</button>
      <button className={styles.filterBtn} onClick={()=>{setChangeCategory('Shoes')}}>Shoes</button>
      <button className={styles.filterBtn} onClick={()=>{setChangeCategory('Clothing')}}>Clothing</button>
      <button className={styles.filterBtn} onClick={()=>{setChangeCategory('Watch')}}>Watch</button>
    </div>
  );
};

export default CategoryFilter;