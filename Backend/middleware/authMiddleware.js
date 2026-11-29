import jwt from "jsonwebtoken";

const authMiddlware=(req,res,next)=>{
      let token=req.cookies.token;
        if(!token){
              return res.status(401).json({ success: false, message: "Access denied! No token provided!" })
        }
        let decodeduser=jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user=decodeduser
        next();
}
export default authMiddlware;