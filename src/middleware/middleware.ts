import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { createClient } from "redis";


const redisClient = createClient();
redisClient.connect().catch(console.error);

export const limiter=rateLimit({ 
    windowMs: 60*1000, 
    max: 5, 
    message: "Too many requests, please try again later.",
    store: new RedisStore({
        sendCommand: (...args) => redisClient.sendCommand(args),
    }),
});