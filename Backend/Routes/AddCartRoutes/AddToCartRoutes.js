import express from "express"
import { addToCart, getcart } from "../../Controller/AddCartController/addToCartController.js";
import authMiddlware from "../../middleware/authMiddleware.js";
let router=express.Router();
router.post('/cart',authMiddlware,addToCart);
router.get('/carts',authMiddlware,getcart);
export default router