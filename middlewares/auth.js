import jwt from 'jsonwebtoken'
import {User} from '../models/userModel.js'
export const Authenticated = async(req,res,next)=>{

    const token = req.header("Auth");

    if(!token) return res.json({message:"Login first"});

    const decoded = jwt.verify(token,"!aj39458w%#$");

    const id = decoded.userId;

    let user = await User.findById(id);

    if(!user) return res.json({message:"User does not exist"});

    req.user =user;

    next();

    
}