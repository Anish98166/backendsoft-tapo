import mongoose from "mongoose";

const connectDB = () => {
  const dbUri =
    "mongodb+srv://tapobhumigroup:sITrgRrVSD2Xpg1F@cluster0.48bfu.mongodb.net/tapobhumigroup?retryWrites=true&w=majority&appName=Cluster0";

  mongoose.connect(dbUri);
  console.log("Connected to MongoDB");
};

export default connectDB;
