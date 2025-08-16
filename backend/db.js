const mongoose = require("mongoose");
//this is the uri that refers to mongo db if u change this the connection would be to another DB
const mongooseUri = "mongodb://localhost:27017/?directConnection=true";


const connectToMongo = async () => {
  try {
    await mongoose.connect(mongooseUri);//INBUILT command mongoose.connect(uri)
    console.log("Successfully connected to MongoDB");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
  }
};

module.exports = connectToMongo;
 