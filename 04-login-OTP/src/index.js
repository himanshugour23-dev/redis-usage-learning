import express from "express";
import Redis from "ioredis";

const app = express() ; 
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.use(express.json());

// OTP Key Generation 

function otpKey(phoneNumber){
    return `otp:${phoneNumber}`;
}

app.post("/otp",async(req,res)=>{
    const {phoneNumber} = req.body;
    const otp = Math.floor(100000 + Math.random()*900000).toString() ; 
    await redis.set(otpKey(phoneNumber),otp,'EX',30); // 30 second foe learning purpose
    res.json({success:true,otp})
}) 

app.post("/otp/verify",async(req,res)=>{
    const {phoneNumber,otp} = req.body;
    const storedOtp = await redis.get(otpKey(phoneNumber));
    if(!storedOtp){
        return res.status(400).json({success:false,message:"OTP Expired or Not Found"})
    }
    if(storedOtp !== otp){
       return res.status(400).json({success:false,message:"Invalid OTP"})
    }

    await redis.del(otpKey(phoneNumber)); // delete the otp after verification considering we authenticated user in DB 
    return res.json({success:true,message:"OTP Verified Successfully"})
})

app.get("/otp/:phone/ttl",async(req,res)=>{
    const {phone} = req.params ;
    const ttl = await redis.ttl(otpKey(phone));
    res.json({success:true,ttl})
})

const port = process.env.PORT || 3000 ;

app.listen(port || 3000,()=>{
    console.log("server is running on port 3000")
})