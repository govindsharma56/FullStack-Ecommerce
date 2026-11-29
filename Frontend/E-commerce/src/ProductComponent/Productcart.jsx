import React, { useEffect, useState } from 'react';
import styles from './ProductCard.module.css';
import { useSelector } from 'react-redux';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setcartValue } from '../feature/cart/cartSlice';
import { toast } from 'react-toastify';
const Productcard = ({ category }) => {
  let navigate=useNavigate();
    const dispatch = useDispatch();
    const searchValue = useSelector((state) => state.search.searchValue);
  let [products, setProducts] = useState([]);
  const [filterData, setFilterdata] = useState([]);
  let categories = [
    { name: "All", id: "all" },
    { name: "Electronics", id: "6af18df81e6eda00c8924e36" },
    { name: "Shoes", id: "6af190921e6eda00c8924e3b" },
    { name: "Clothing", id: "6af190a51e6eda00c8924e3d" },
    { name: "Watch", id: "6af190c11e6eda00c8924e3f" }
  ]
   let filterdata=[];
  let getdata = async () => {
    let response = await fetch('http://localhost:3000/api/getProduct');
    let data = await response.json();
    setProducts(data.data);
    setFilterdata(data.data);
  }
   function updateCard(){
         if (category.toLowerCase() === "all") {
        setFilterdata(products);
        return;
  }
        let selectedCategory = categories.find((item) => {
      return item.name.toLowerCase() === category.toLowerCase();
    });
        filterdata = products.filter((item) => {
  return item.category === selectedCategory?.id;
   });
     setFilterdata(filterdata);
   }
  useEffect(() => {
    getdata();
  }, [])
  useEffect(() => {
       searchProduct();
  }, [searchValue])
  useEffect(() => {
      updateCard();
  }, [category])
  function searchProduct(){
         if(searchValue==''){
             return setFilterdata(products);
         }
       let searchData=filterData.filter((item)=>{
           return item.name.toLowerCase().includes(searchValue.toLowerCase())
           
       })
       setFilterdata(searchData);
  }
  useEffect(()=>{
    searchProduct();
  },[searchValue])
     async function handlecart(product){
                 try {
                  const { _id} = product;
                  console.log(_id);
                  let payload={productId:_id}
                      let res=await axios.post('http://localhost:3000/api/add/cart',payload,
                        {
                              withCredentials:true,
                        })
                        if(res.status==201){
                            toast.success('product added to cart')
                        }
                        if(res.status==200){
                            toast.success('product added to cart')
                        }
                        console.log(res.data.message);
                        getcartdata();
                         
                      
             } catch (error) {
                     if(error?.response?.status === 401){
                          navigate('/login');
                     }
                 }      
     }
        async function getcartdata() {
          let response = await axios.get('http://localhost:3000/api/add/carts', {
            withCredentials: true,
      
          });
          dispatch(setcartValue(response.data.cart.length));
        }
  return (
    <div className={styles.cards}>
      {
        filterData.map((product) => (
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={product.image} alt={product.name} className={styles.image} />
            </div>

            <div className={styles.details}>
              <h3 className={styles.title}>{product.name}</h3>

              <div className={styles.priceContainer}>
                <span className={styles.price}>₹{product.discountPrice.toLocaleString('en-IN')}</span>
                <span className={styles.mrp}>₹{product.MRP}</span>
              </div>

              <button className={styles.cartBtn} onClick={()=>{handlecart(product)}}>
                Add to Cart
              </button>
            </div>
          </div>
        ))
      }

    </div>
  );
};

export default Productcard;