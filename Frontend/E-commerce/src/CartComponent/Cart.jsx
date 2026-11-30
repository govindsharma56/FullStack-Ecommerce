import React, { useEffect, useState } from 'react';
import styles from './Cart.module.css';
import axios from 'axios'
import { toast } from 'react-toastify';
const Cart = () => {
    let [cart, setCart] = useState([]);
    // console.log("Razorpay Key:", import.meta.env.VITE_RAZORPAY_KEY_ID);
    useEffect(() => {
        getdata();

    }, [])
    async function getdata() {
        let response = await axios.get(`${import.meta.env.VITE_API_URL}/api/add/carts`, {
            withCredentials: true,

        });
        setCart(response.data.cart);
    }
    useEffect(() => {
        console.log(cart);
    }, [cart])
    function decreaseQuantity(id) {
        setCart((prev) =>
            prev.map((item) => item._id == id && item.quantity > 1 ? {
                ...item,
                quantity: item.quantity - 1
            } : item)
        )
    }
    function IncreaseQuantity(id) {
        setCart((prev) =>
            prev.map((item) => item._id == id ? { ...item, quantity: item.quantity + 1 } : item)
        )
    }
    let totalPrice = cart.reduce((acc, item) => { return acc + (item.discountPrice * item.quantity) }, 0)

    async function handlePayment() {
        let payload = {
            totalPrice,
            products: cart,
            paymentMethod: "COD"
        }
        try {
            let res = await axios.post(`${import.meta.env.VITE_API_URL}/api/place/COD`, payload, {
                withCredentials: true
            })
            if (res.status == 201) {
                toast.success('Order placed')
                setCart([]);
            }
            console.log(res.data.order);
        } catch (error) {
            console.log(error.message);
        }
    }
    async function handleOnline() {
        let payload = {
            totalPrice,
            products: cart,
            paymentMethod: "Online"
        }
        try {
            let res = await axios.post(`${import.meta.env.VITE_API_URL}/api/place/Online-order`, payload, {
                withCredentials: true
            })
            if (res.status == 201) {
                let options = {
                    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                    amount: res.data.orderPlaced.totalPrice * 100,
                    currency: "INR",
                    name: "My Ecommerce",
                    order_id: res.data.razorpayOrder.id,
                    handler: function (response) {
                        console.log("Payment successful:", response);
                    }
                }
                      let checkout = new window.Razorpay(options);
                    checkout.open();
                    toast.success('order placed via online');
                    setCart([]);
                }

            } catch (error) {
            toast.error(error.message)
        }
        
    }

    return (
        <div className={styles.cartContainer}>
            <h1>Shopping Cart</h1>
            <div className={styles.cartLayout}>
                <div className={styles.cartProducts}>
                    {cart.map((item) => {
                        return (
                            <div className={styles.cartCard}>
                                <img
                                    src={item.image}
                                    alt=''
                                    className={styles.productImage}
                                />

                                <div className={styles.productDetails}>
                                    <h3>{item.name}</h3>
                                    <p>{item.description}</p>

                                    <h3>₹{item.discountPrice * item.quantity}</h3>

                                    <div className={styles.quantity} >
                                        <button onClick={() => decreaseQuantity(item._id)}>
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button onClick={() => IncreaseQuantity(item._id)}>
                                            +
                                        </button>
                                    </div>

                                    <button
                                        className={styles.removeBtn}
                                    >
                                        Remove
                                    </button>
                                </div>

                            </div>
                        )

                    })
                    }
                </div>

                <div className={styles.orderSummary}>

                    <h2>Order Summary</h2>

                    <div className={styles.summaryRow}>
                        <span>Total Items</span>
                        <span>{cart.reduce((acc, item) => { return acc + item.quantity }, 0)}</span>
                    </div>

                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>₹{cart.reduce((acc, item) => { return acc + (item.discountPrice * item.quantity) }, 0)}</span>
                    </div>

                    <div className={styles.summaryRow}>
                        <span>Delivery</span>
                        <span>Free</span>
                    </div>

                    <hr />

                    <div className={styles.total}>
                        <span>Total Amount</span>
                        <span>₹{cart.reduce((acc, item) => { return acc + (item.discountPrice * item.quantity) }, 0)}</span>
                    </div>

                    <button className={styles.checkoutBtn} onClick={handleOnline}>
                        Pay Online
                    </button>

                    <button className={styles.checkoutBtn} onClick={handlePayment}>
                        Cash On Delivery
                    </button>

                </div>

            </div>
        </div>
    );
};

export default Cart;