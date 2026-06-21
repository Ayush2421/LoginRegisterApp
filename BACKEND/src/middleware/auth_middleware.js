const jwt = require("jsonwebtoken");
const bltModel = require("../model/blackListToken_model")


async function authMiddleware(req, res, next){

   const {authToken} = req.cookies;
   if(!authToken){
    return await res.status(400).json({
        message: "Token not provided "
    })
   }

   const isbltAvailable = await bltModel.findOne({authToken})
   if(isbltAvailable){
     return await res.status(400).json({
        message: "Token invalid"
    })
   }

   try{
       const decoded = await jwt.verify(authToken, process.env.AUTH_JWT);
       req.user = decoded;
       next();
   }catch(err){
    console.log(`Inalid token... Message${err}`);
   }

}

module.exports = authMiddleware