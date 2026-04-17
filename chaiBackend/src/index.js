import dotenv from "dotenv";
dotenv.config();
// import mongoose from "mongoose";
// import {DB_NAME} from "./constants.js";

// import express from "express";
// const app=express();
// ( async =>{
//     try{
//         mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//         app.listen(process.env.PORT,()=>{
//             console.log(`listening on port ${process.env.PORT}`);
//         })
//     }catch(error){
//         console.log("error",error);
//         throw error;
//     }
// })()


import mongoose from "mongoose"
import {DB_NAME} from "./constants.js"
import connectDB from "./db/index.js";


const startServer=async () => {
    try{
        await connectDB();
        app.listen(process.env.PORT||8000,()=>{
console.log("Server running");
        })
    }
    catch(err){
console.log("failed", err);
    }
}
startServer();
