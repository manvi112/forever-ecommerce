import mongoose from "mongoose";

const connectDB = async() => {
  await mongoose.connect(`${process.env.MONGODB_URI}/food-delivery`);
  console.log("DB Connected");
}


export default connectDB;