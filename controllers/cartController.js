import { Cart } from "../models/cartModel.js";

// add to cart
export const addToCart = async (req,res) => {

    const {productId,title,price,quantity,image} =req.body;

    const userId =req.user;

    let cart =await Cart.findOne({userId});
    if(!cart){
     cart =new Cart({userId,items:[]});


    }
    // update quantity of items

    const itemIndex = cart.items.findIndex((item)=>item.productId.toString()===productId);
    if(itemIndex >-1){
        cart.items[itemIndex].quantity += quantity;
        cart.items[itemIndex].price += price*quantity;
    }
    else{
        cart.items.push({productId,title,price,quantity,image});


    }



    await cart.save();

    return res.json({message:"Item added to cart",cart});

    
    
}

// get user cart

export const userCart =async(req,res)=>{

    const userId = req.user;

    let cart =await Cart.findOne({userId});

    if(!cart) return res.json({message:"Cart not found",success:false});

    return res.json({message:"User Cart",cart});
}


// remove item from cart

export const removeProductFromCart =async(req,res)=>{

    const productId = req.params.productId;

    const userId = req.user;

    let cart =await Cart.findOne({userId});

    if(!cart) return res.json({message:"Cart not found",success:false});

    cart.items =cart.items.filter((item)=>item.productId.toString() !==productId);

    await cart.save();

    return res.json({message:"Product removed from cart",success:true,cart});
}

// clear cart

export const clearCart =async(req,res)=>{



    const userId = req.user;

    let cart =await Cart.findOne({userId});

    if(!cart){
        cart =new Cart({items:[]});

    } else{
        cart.items =[];
    }


    await cart.save();

    return res.json({message:"Cart cleared successfully" ,success:true});
}

// decrease quantity

export const decreaseProductQuantity = async (req,res) => {

    const {productId,quantity} =req.body;

    const userId =req.user;

    let cart =await Cart.findOne({userId});
    if(!cart){
     cart =new Cart({userId,items:[]});


    }
    // update quantity of items

    const itemIndex = cart.items.findIndex((item)=>item.productId.toString()===productId);
    if(itemIndex >-1){

        const item = cart.items[itemIndex];

        if(item.quantity > quantity){
            const pricePerUnit = item.price/item.quantity;

            item.quantity -= quantity;
            item.price -= pricePerUnit*quantity;
        }

        else{
            cart.items.splice(itemIndex,1);

        }
    
    }
    else{
    return res.json({message:"Invalid product id"});
        


    }



    await cart.save();

    return res.json({message:"Item quantity decreased",cart});

    
    
}


