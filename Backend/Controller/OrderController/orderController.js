import mongoose from "mongoose";
import Order from '../../models/OrderModel.js'
import User from '../../models/userModel.js'
import AddCart from '../../models/AddCartModel.js'
// import transporter from "../../config/nodemailer.js";
import razorpay from "../../config/razorpay.js"
export const CashOnDelivery = async (req, res) => {
    try {
        let userId = req.user.userId;
        let email = req.user.Email;
        let user = await User.findById(userId);
        let{totalPrice,products,paymentMethod}=req.body;
        let orderPlaced = await Order.create({
            userId,
            email,
            totalPrice,
            products,
            paymentMethod,
            address: user.Address
        })
        let result = await AddCart.deleteMany({ userId });
        console.log(result)
        // await transporter.sendMail({
        //     from: process.env.EMAIL_USER,
        //     to: email,
        //     subject: "Order Confirmation",
        //     html: `
        //         <h2>Hello ${user.name}</h2>
        //         <p>Your order has been placed successfully!</p>
        //         <h3>Total Amount: ₹${totalPrice}</h3>
        //         <p>Payment Method: ${paymentMethod}</p>
        //     `
        // });

        return res.status(201).json({ order: orderPlaced })
    } catch (error) {
        console.log("EMAIL ERROR:", error);
        return res.status(500).json({
            error: error.message
        });
    }

}
export const OnlineOrder = async (req, res) => {
    try {
        let userId = req.user.userId;
        let email = req.user.Email;
        let user = await User.findById(userId);
        const { totalPrice, products, paymentMethod} = req.body;
        if (!totalPrice || Number(totalPrice) <= 0) {
            return res.status(400).json({ message: "invalid amount" });
        }
        const options = {
            amount: Math.round(Number(totalPrice) * 100),
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        }
        const order = await razorpay.orders.create(options);
        let orderPlaced = await Order.create({
            userId,
            email,
            totalPrice,
            products,
            paymentMethod,
            address: user.Address
        })
        return res.status(201).json({message:"payment via online", orderPlaced,razorpayOrder: order })

    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}