import express from 'express'
import { CashOnDelivery,OnlineOrder} from '../../Controller/OrderController/OrderController.js';
import authMiddlware from '../../middleware/authMiddleware.js';
let router=express.Router();
router.post('/COD',authMiddlware,CashOnDelivery)
router.post('/Online-order',authMiddlware,OnlineOrder);

export default router;