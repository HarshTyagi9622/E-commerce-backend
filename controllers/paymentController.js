import {Payment} from '../models/payment.js'
import Razorpay from 'razorpay'

import dotenv from 'dotenv'
dotenv.config();




const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});


export const checkout = async (req, res) => {
  try {
    console.log("Checkout body:", req.body);

    const { amount } = req.body;

    const order = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    console.log("Razorpay order created:", order.id);

    res.status(200).json({
      orderId: order.id,
      amount: Number(amount),
    });
  } catch (error) {
    console.error("FULL RAZORPAY ERROR:", error);

    res.status(500).json({
      message: error.error?.description || error.message,
      code: error.error?.code,
      details: error.error,
    });
  }
};
 

// verify payment

export const verify = async (req, res) => {
  const {
    orderId,
    paymentId,
    signature,
    amount,
    orderItems,
    userId,
    userShipping,
  } = req.body;

  let orderConfirm = await Payment.create({
    orderId,
    paymentId,
    signature,
    amount,
    orderItems,
    userId,
    userShipping,
    payStatus: "paid",
  });

  res.json({ message: "payment successfull..", success: true, orderConfirm });
};

// user specififc order
export const userOrder = async (req,res) =>{
  let userId = req.user._id.toString();
  // console.log(userId)
  let orders = await Payment.find({ userId: userId }).sort({ orderDate :-1});
  res.json(orders)
}
// all orders
export const allOrders = async (req,res) =>{
 
  let orders = await Payment.find().sort({ orderDate :-1});
  res.json(orders)
}




