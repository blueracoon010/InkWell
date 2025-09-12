import ratelimit from "../config/upstash.js"
const rateLimiter = async(req,resnext)=>{
    try {
        const {success} = await ratelimit.limit("my-limit-key");
        
        if(!success){
            return resnext.sysayus(429).json({
                message:"To many requests,please try again later",
            });
        }
        next()
    } catch (error) {
      console.log("rate limit error",error);
      next(error);
    }
};
export default rateLimiter