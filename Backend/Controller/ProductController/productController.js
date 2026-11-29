import mongoose from "mongoose";
import Category from '../../models/CategoryModel.js'
import Product from "../../models/ProductModel.js";
export const createProduct=async(req,res)=>{
       try {
        let{name,image,description,MRP,discountPrice,stock,category}=req.body;
          if(!name || !image || !description || !MRP || !discountPrice || !category){
               return res.status(400).json({ 
               message: "Kripya saari zaroori fields bharein (Name, Image, Description, MRP, DiscountPrice, aur Category)!" 
        });
        }
    const categoryExist=await Category.findById(category);
      if(!categoryExist){
               return res.status(400).json({ 
               message: "category id does not exist"
        })
      }
      let product=await Product.create({
              name,image,description,MRP,discountPrice,stock,category    
      })
         return res.status(201).json({success:true,message:'product added sucessfully'})
       } catch (error) {
            return res.status(500).json({message:"internal server error"})
       }
}

export const getProduct=async (req,res) => {
      try {
          const Allproduct=await Product.find();
          return res.status(200).json({data:Allproduct});
      } catch (error) {
           return res.status(500).json({message:'Internal server Error',error});
      }
}