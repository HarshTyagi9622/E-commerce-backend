import express from 'express'
import { addToCart, clearCart, decreaseProductQuantity, removeProductFromCart, userCart } from '../controllers/cartController.js';
import { Authenticated } from '../middlewares/auth.js';


const router = express.Router();

router.post('/add',Authenticated,addToCart);
router.get('/user',Authenticated,userCart);
router.delete('/remove/:productId',Authenticated,removeProductFromCart);
router.delete('/clear',Authenticated,clearCart);
router.post('/--qty',Authenticated,decreaseProductQuantity);

 


export default router;
