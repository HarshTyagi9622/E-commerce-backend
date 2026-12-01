import {Products} from '../models/productModel.js'

// add Product

export const addProduct = async(req,res)=>{

    const {title,description,price,category,quantity,image} =req.body;

    try {

        let product = await Products.create({title,description,price,category,quantity,image});

        return res.json({message:'Product added successfully...',product});
        
    } catch (error) {
        return res.json(error.message);
    }
}

// view all products
export const getProduct = async(req,res)=>{


    try {

        let products = await Products.find();

        return res.json({message:'All products',products});
        
    } catch (error) {
        return res.json(error.message);
    }
}

// find product by id 

export const getProductById = async(req,res)=>{

    const id =req.params.id;


    try {

        let product = await Products.findById(id);
        if(!product) return res.json({message:"Product not found"});

        return res.json({message:'Specific Product',product});
        
    } catch (error) {
        return res.json(error.message);
    }
}


// update product by id
export const updateProductById = async(req,res)=>{

    const id =req.params.id;


    try {

        let product = await Products.findByIdAndUpdate(id,req.body,{new:true});
        if(!product) return res.json({message:"Product not found"});

        return res.json({message:'Product has been updated',product});
        
    } catch (error) {
        return res.json(error.message);
    }
}
// delete product by id

export const deleteProductById = async(req,res)=>{

    const id =req.params.id;


    try {

        let product = await Products.findByIdAndDelete(id);
        if(!product) return res.json({message:"Product not found"});

        return res.json({message:'Product has been deleted',product});
        
    } catch (error) {
        return res.json(error.message);
    }
}





