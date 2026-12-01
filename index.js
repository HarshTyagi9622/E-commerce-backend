import express from 'express'
import dotenv from 'dotenv'
import dns from 'dns';
import cors from 'cors'
import connectDB from './utils/db.js';
import userRouter from './routes/userRoutes.js';
import productRouter from './routes/productRoutes.js'
import cartRouter from './routes/cartRoutes.js'
import addressRouter from './routes/addressRoutes.js'
import paymentRouter from './routes/paymentRoutes.js'
dns.setServers(["1.1.1.1","8.8.8.8"]);


dotenv.config();
const app = express();


app.use(express.json());
app.use(cors({
    origin:true,
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

app.get("/", (req, res) => {
    res.send("E-Commerce Backend API is Running!");
});

const port = process.env.PORT || 5000;



// userRoutes
app.use('/api/user',userRouter);
// productRoutes
app.use('/api/product',productRouter);

// cartRoutes
app.use('/api/cart',cartRouter);

// addressRoutes
app.use('/api/address',addressRouter);

// payment Router
app.use('/api/payment',paymentRouter);


app.listen(port,()=>{
    connectDB();
    console.log("Server is running on port :",port);
})

