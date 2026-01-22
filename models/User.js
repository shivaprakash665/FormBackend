import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: String,
  dob: Date,
  email: String,
  gender: String,
  address1: String,
  address2: String,
  country: String,
  city: String
});

export default mongoose.model("User", userSchema);
