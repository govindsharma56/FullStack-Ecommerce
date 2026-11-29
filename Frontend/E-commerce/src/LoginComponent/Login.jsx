import React from 'react';
import styles from './Login.module.css';
import axios from 'axios'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
const Login = () => {
    let navigate=useNavigate();
    let [email, setEmail] = useState('');
    let [password, setPassword] = useState('');
    let payload={
         email:email,
         password:password,
    }
    async function handleLogin(e) {
        try {
            e.preventDefault();
            let res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, payload,{
                              withCredentials:true,
                        });
            // let response = res.data;
               if(res.status===200){
                toast.success("Login successful!")
            navigate('/');
               }
        } catch (error) {
             if (error.response?.status === 404) {
                toast.error('user doesnt exist Signup first')
                navigate('/sign-up');
            } else {
                toast.error(error);
         }
        }
    }
    return (
        <div className={styles.container}>
            <form className={styles.form}>
                <h2>Welcome Back</h2>

                <div className={styles.inputGroup}>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit" className={styles.loginBtn} onClick={handleLogin}>
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;