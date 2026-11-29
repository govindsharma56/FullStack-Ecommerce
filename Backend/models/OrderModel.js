import mongoose from "mongoose";
const OrderSchema=new mongoose.Schema({
    userId:{
     type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    products: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    image: String,
    price: Number,
    quantity: Number
}],
    totalPrice:{
        type:Number,
        required:true,
    },
    address:{
        type:String,
        required:true
    },
    paymentMethod:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    }


},{timestamps:true})

const Order=mongoose.model('order',OrderSchema);
export default Order;