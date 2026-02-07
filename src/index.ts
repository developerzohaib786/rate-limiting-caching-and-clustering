import { limiter } from "./middleware/middleware";
import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';
import process from 'node:process';
import router from "./routes/user";
import express from "express";

const numCPUs = availableParallelism();

if (cluster.isPrimary) {
    console.log(`Primary ${process.pid} is running`);

    // Fork workers.
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`worker ${worker.process.pid} died`);
    });
} else {
    const app = express();
    const PORT = 3000;

    //rate limiter middleware
    app.use(limiter);

    //apis
    app.use("/user", router);
    app.get("/", (req, res) => {
        res.send(`Server has sent response with server id = ${process.pid}`);
    });


    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT} with id ${process.pid}`);
    });

}
