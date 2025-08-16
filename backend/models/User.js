const { type } = require("@testing-library/user-event/dist/type");
const mongoose = require("mongoose");

const { Schema } = mongoose;
//this is users schema used to define the structure of data that is being stored in the DB 
//IN mongoose 1st exists schema then this schema is converted to  MODEL like a class then DOCUMENTS are created ie docs are nothing but the json /data
//we can add methods related to the schema but methods need to be added before the model is created !!!! 
const UserSchema = new Schema({ 
  name: {
    type: String,
    required: true,
  }, 
  password: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  date: {
    type: Date,
    default: Date.now,
  },
});
//creating the model //ready to use !!
module.exports = mongoose.model("users", UserSchema);
