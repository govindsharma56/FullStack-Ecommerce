import React from 'react';
import styles from './Signup.module.css';
import axios from 'axios'
import { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import { toast } from 'react-toastify';
const Signup = () => {
        let navigate=useNavigate();
    let [name, setName] = useState('');
    let [email, setEmail] = useState('');
    let [phone, setPhone] = useState('');
    let [password, setPassword] = useState('');
    let [address, setAddress] = useState('');
    let payload = {
        name: name,
        email: email,
        phoneNumber: phone,
        password: password,
        Address: address
    }
    async function handleSignup(e) {
        try {
            e.preventDefault();
            let res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/sign-up`, payload);
              if(res.status===201){ 
                   toast.success('"Signup successful!"')
            navigate('/login');
              }
            
        } catch (error) {
            toast.error(error.response?.data?.message)
                // console.log();
        }

    }
    return (
        <div className={styles.container}>
            <form className={styles.form}>
                <h2>Create Account</h2>

                <div className={styles.inputGroup}>
                    <label>Name</label>
                    <input type="text" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} />
                </div>

                <div className={styles.inputGroup}>
                    <label>Email</label>
                    <input type="email" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className={styles.inputGroup}>
                    <label>Phone Number</label>
                    <input type="text" placeholder="Enter your phone number" onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div className={styles.inputGroup}>
                    <label>Password</label>
                    <input type="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} />
                </div>

                <div className={styles.inputGroup}>
                    <label>Address</label>
                    <textarea placeholder="Enter your address" rows="3" onChange={(e) => setAddress(e.target.value)} />
                </div>
                <button type="submit" className={styles.submitBtn} onClick={handleSignup}>
                    Sign Up
                </button>
            </form>
       
        </div>
    );
};

export default Signup;