import mongoose from "mongoose";
const ProductSchema=new mongoose.Schema({
       name:{
        type:String,
        trim:true,
         required:true,
       },
       image:{
          type:String,
           trim:true,
         required:true,
       },
       description:{
            type:String,
           trim:true,
         required:true,
       },
       MRP:{
          type:Number,
          required:true,
       },
       discountPrice:{
          type:Number,
          required:true,
       },
       stock:{
        type:Number,
        default:0
       },
        category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    }
},{timestamps:true})
const Product=mongoose.model('product',ProductSchema);
export default Product;