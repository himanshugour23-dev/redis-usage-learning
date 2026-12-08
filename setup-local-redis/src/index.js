import express from 'express';
import Redis from 'ioredis';
import mongoose from 'mongoose';

const app = express();

// This will connect to the local Redis instance  or use the local host url given in docket-compose.yml file or .env file
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.get('/redis',async(req,res)=>{
    const  reply = await redis.ping() ; 
    res.json({
        message : `Redis Replied with : ${reply}` 
    }); 
})

app.get('/mongo',async(req,res)=>{
    const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/redis_learning';

    if(mongoose.connection.readyState === 0){
        await mongoose.connect(mongoUrl)
    }
    res.json({
        mongo:"Connected to MongoDB", database: mongoose.connection.name
    })
})

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})
