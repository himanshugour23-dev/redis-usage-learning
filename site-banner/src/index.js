import Redis from 'ioredis';
import express from 'express';

const app = express(); 
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// key  we take constant or enum file 

const BANNER_KEY = "app:banner";

app.post('/banner', async (req, res) => {
      await redis.set(BANNER_KEY,req.body.message || "Welcome to Redis Learning");
      res.json({
        success: true,
      })
}
);

app.get("/banner",async(req,res)=>{
    const message = await redis.get(BANNER_KEY);
    res.json({
        message : message || "No Banner Found"})
})

app.delete("/banner",async(req,res)=>{
    await redis.del(BANNER_KEY);
    res.json({success:true})
})

app.get("/banner/exists",async(req,res)=>{
    const exists = await redis.exists(BANNER_KEY);
    res.json({exists})
})

app.listen(3000,()=>{
    console.log("server is running on port 3000")
} )