import express from "express";
import { createClient } from "redis";

const router = express.Router();
const cache = createClient();
cache.connect().catch(console.error);

let data = [
    {
        name: "John Doe",
        email: "john.doe@example.com",
        age: 30
    },
    {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        age: 25
    },
    {
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        age: 28
    },
    {
        name: "Bob Brown",
        email: "bob.brown@example.com",
        age: 32
    },
    {
        name: "Charlie Davis",
        email: "charlie.davis@example.com",
        age: 29
    }
];


router.get("/profile", async (req, res) => {
    const cacheKey = "profileData";
    const cachedData = await cache.get(cacheKey);
    if (cachedData) {
        res.send(cachedData);
    } else {
        await cache.set(cacheKey, JSON.stringify(data));
        res.send(data);
    }
});

export default router;