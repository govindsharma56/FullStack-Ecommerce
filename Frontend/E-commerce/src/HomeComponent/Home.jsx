import React from 'react'
import Navbar from '../NavbarComponent/Navbar'
import CategoryFilter from '../CategoryFilterComponent/Category'
import Productcard from '../ProductComponent/Productcart'
import { useState } from 'react'
const Home = () => {
      const [category, setCategory] = useState("All");
  return (
    <>
      <Navbar></Navbar>
         <CategoryFilter setChangeCategory={setCategory}></CategoryFilter>
       <Productcard category={category}></Productcard>
    </>
  )
}

export default Home