import { Address } from "../models/addressModel.js";

// add shipping address
export const addAddress = async(req,res)=>{

    let {fullName,address,city,state,country,pincode,phoneNumber} =req.body;
    let userId = req.user;
    let userAddress = await Address.create({userId,
        fullName,address,city,state,country,pincode,phoneNumber});

        return res.json({message:"Address added successfully",userAddress});
}

// get adddress

export const getAddress = async(req,res)=>{

    let address = await Address.find({userId:req.user}).sort({createdAt:-1});

    return res.json({message:"Address",userAddress:address[0]});
}

