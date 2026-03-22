const jwt = require("jsonwebtoken")

exports.userAuth = (req,res,next)=>{
  try{
    const {token} = req.cookies;
    if(!token){
        return res.status(401).json({
            success:false,
            mess:"token not found"
        })
    }
    const decode =  jwt.verify(token,process.env.JWT_SECRET_KEY)
    console.log(decode)
    // req.userId = decode.userId;
    // req.userRole = decode.userRole;

    req.user = {
   id: decode.userId,
   role: decode.userRole
}
    next();

  }catch(error){
    res.status(500).clearCookie('token').json({
        success:false,
        message:error.message
    })

  }
}
exports.userAuthorize =(requiredRole)=>{
  return(req,res,next)=>{
    const {userRole} = req;
    if(!requiredRole.includes(userRole)){
      return res.status(403).json({
        mess:"forbidden",
        status:false
      })
    }
    next();

  }
 
}