import express from 'express'
import { signup,login} from '../../Controller/UserController/usersController.js';
const router=express.Router();

router.post('/sign-up',signup)
router.post('/login',login)
export default router;