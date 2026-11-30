import mongoose from "mongoose";
import User from '../../models/userModel.js'
import joi from 'joi'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const signup=async(req,res)=>{
     let{name,email,phoneNumber,password,Address}=req.body;
    //  console.log("REQUEST BODY:", req.body);
      let schema=joi.object({
        name:joi.string().max(50).min(2).required(),
        email:joi.string().email().lowercase().trim().required(),
        password:joi.string().min(8).max(20).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/).required(),
        phoneNumber:joi.string().pattern(/^[6-9]\d{9}$/).optional(),
        Address:joi.string().trim().optional()
      })
      let {error}=schema.validate(req.body)
      if(error){
          return res.status(404).json({sucess:false,message:error});
      }
      let existingUser=await User.findOne({email})
      if(existingUser){
          return res.status(400).json({success:false,message:'user already exist'})
      }
      let hashedPassword=await bcrypt.hash(password,parseInt(10))
      try {
            let user=await User.create({
          name,email,password: hashedPassword,hashedPassword,phoneNumber,Address
      })
      return res.status(201).json({success:true,message:"user created sucessfully"})
      } catch (error) {
               return res.status(500).json({success:false,message:"Internal server error",error})
      }
        
}
export const login=async(req,res)=>{
     let{email,password}=req.body;
        let schema=joi.object({
            email:joi.string().email().trim().lowercase().required(),
            password:joi.string().min(8).max(20).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/).required(),
        })
        let {error}=schema.validate(req.body);
        if(error){
             return res.status(404).json({sucess:false,message:error});
        }
        const user = await User.findOne({ email })
        if(!user){
            return res.status(404).json({ success: false, message: 'User not found! Please register!', error })
        }
        let ismatch=await bcrypt.compare(password,user.password);
        if(!ismatch){
            return res.status(400).json({ success: false, message: 'Incorrect Password!' })
        }
        let role=user.roles;

        let token=jwt.sign(
            {
              userId:user._id,
              role,
              Email:user.email},
            process.env.JWT_SECRET_KEY,
            { expiresIn: '1d' }
        )
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 1 * 24 * 60 * 60 * 1000,
            sameSite: 'none'
        }).status(200).json({
            sucess: true,
            message: 'Logged In Successfully!',
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role
            }
        })

}