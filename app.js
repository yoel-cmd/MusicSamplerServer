import express from "express";
import {startRoute} from "./Router/config.rout.js"
import cors from "./middlewares/CORS.js";

const server = express();



server.use(express.json())
server.use(cors)
server.use('/', (req, res, next) => {
    const currentTime = new Date(); 
    const formattedTime = currentTime.toTimeString(); 
    console.log("-------------------------------");
    console.log("Time:", formattedTime);
    console.log("Method:", req.method);
    console.log("URL:", req.url); 
    console.log("-------------------------------");
    next();
});

startRoute(server)

server.listen(process.env.PORT||'3000', () => console.log("listen in port 3000"));
