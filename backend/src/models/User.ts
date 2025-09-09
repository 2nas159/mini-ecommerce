import mongoose, { Document, Schema } from "mongoose";

export interface User extends Document {
  firstName: string;
  lastName: string;
  email: string;
  gender: "Male" | "Female" | "Not prefer to say";
  password: string;
}

const userSchema = new Schema<User>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  gender: { type: String, required: true, enum: ["Male", "Female", "Not prefer to say"] },
  password: { type: String, required: true },
});

const userModel = mongoose.model<User>("User", userSchema);

export default userModel;