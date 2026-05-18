import mongoose from "mongoose";

const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database Connected");
    }
    catch (error) {
        console.log("Error Connecting to Database",error);
    }
}

export default connectDb