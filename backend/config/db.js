import mongoose from "mongoose";

const connectDB = async () =>{
    try{
        const result = await mongoose.connect(process.env.MONGODB_URI);
    if(result){
        console.log("MongoDB Connected Successfully")
    }
    else{
        console.log("MongoDB Connection failed");
    }
    }
    catch(e){
        console.log("MongoDB Connection Unsuccessfull"+e)
    }
}

export default connectDB;