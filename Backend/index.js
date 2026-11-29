import 'dotenv/config';
import express from "express";
import connectDB from "./db.js";
import userRoutes from '../Backend/Routes/UserRoutes/userRoutes.js'
import productRoutes from '../Backend/Routes/ProductRoutes/productRoutes.js'
import AddCartRoutes from '../Backend/Routes/AddCartRoutes/AddToCartRoutes.js'
import orderRoute from './Routes/OrderRoutes/CODRoute.js'
import cors from 'cors'
import cookieParser from "cookie-parser";

let app=express();
connectDB();
app.use(cors({
      origin:['http://localhost:5173',"https://beautiful-clafoutis-8fc869.netlify.app/"],credentials:true
   }
)); 
app.use(cookieParser());
app.use(express.json());
app.use('/api/auth',userRoutes);
app.use('/api',productRoutes);
app.use('/api/add',AddCartRoutes);
app.use('/api/place',orderRoute)

app.listen(process.env.PORT,()=>{
      console.log('server is running',process.env.PORT)
})
