import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL,{
            dbName: "MernAuth"
        })
        console.log("MongoDb Connected:)")
    } catch (error) {
        console.error(error)
    }
}

export default connectDb;
