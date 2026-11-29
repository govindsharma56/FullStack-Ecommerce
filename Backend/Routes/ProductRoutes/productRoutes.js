import express from 'express';
import {createProduct, getProduct} from '../../Controller/ProductController/productController.js'
let router=express.Router();
router.get('/getProduct',getProduct)
router.post('/product/add',createProduct);

export default router;
