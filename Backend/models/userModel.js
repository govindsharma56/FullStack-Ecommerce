import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
       name:{
          type:String,
           required:true,
           trim:true,
           maxlength:30,
           minlength:2,
       },
       email:{
           type:String,
           required:true,
           unique:true,
           trim:true,
           lowercase:true,
       },
       password:{
           type:String,
           required:true,
       },
       phoneNumber:{
        type:String,
         required:false,
         trim:true
       },
       Address:{
          type:String,
         trim:true,
       },
        roles: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }   
},{timestamp:true})

const User=mongoose.model('user',userSchema);
export default User;