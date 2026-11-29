import React from 'react'
import Home from './HomeComponent/Home.jsx'
import {Routes,Route} from 'react-router-dom'
import Signup from './SignupComponent/Signup.jsx'
import Login from './LoginComponent/Login.jsx'
import Cart from './CartComponent/Cart.jsx'
import { ToastContainer} from 'react-toastify';
const App = () => {
  return (
    <div>
           <ToastContainer/>
         <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/sign-up' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/AddCart' element={<Cart/>}/>
         </Routes>
      </div>
  )
}

export default App