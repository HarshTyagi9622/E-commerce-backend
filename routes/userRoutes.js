import express from 'express'
import { Login, profile, Register, users } from '../controllers/userController.js';
import { Authenticated } from '../middlewares/auth.js';

const router =express.Router();

// Register user

router.post('/register',Register);
router.post('/login',Login);
router.get('/all',users);
router.get('/profile',Authenticated,profile);




export default router;