import {User} from '../models/userModel.js'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'

export const Register =async(req,res)=>{

    const {name,email,password} =req.body;

    try {

        // check if user already exists

        let user = await User.findOne({email});
        if(user){
           return res.json({message:"User already exists",success:false});
        }

        // if not then hash the password and create user

        const hashPassword = await bcrypt.hash(password,10);


         user =await User.create({name,email,password:hashPassword});
        return res.json({message:"User registered successfully...",success:true,user});
        
    } catch (error) {
        return res.json({message:error.message,success:false});

        
    }

}


export const Login =async(req,res)=>{

    const {email,password} =req.body;

    try {

        // check if user already exists

        let user = await User.findOne({email});
        if(!user){
           return res.json({message:"User not found",success:false});
        }

        // if user if found then compare with hashpassword

        const validPassword = await bcrypt.compare(password,user.password);
        if(!validPassword){
            return res.json({message:"Invalid Credentials",success:false});

        }

        const token = jwt.sign({userId:user._id},"!aj39458w%#$",{expiresIn:"30d"});


          
        return res.json({message:`Welcome back ,${user.name}`,token,success:true});
        
    } catch (error) {
        return res.json({message:error.message,success:false});

        
    }

}

export const users =async(req,res)=>{
    try {
        let users =await User.find().sort({createdAt:-1});
        return res.json(users);
    } catch (error) {
        
        return res.json({message:error.message});

    }
}

// profile

export const profile =async(req,res)=>{

    res.json({user:req.user});
}