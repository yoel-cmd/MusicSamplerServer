import express from "express";
import {startRoute} from "./Router/config.rout.js"
import cors from "./middlewares/CORS.js";

const server = express();



server.use(express.json())
server.use(cors)
server.use('/',(req,res,next)=>{
    console.log("method :",req.method);
    console.log("url :",req.url); 
next()
})

startRoute(server)

server.listen(process.env.PORT||'3000', () => console.log("listen in port 3000"));
