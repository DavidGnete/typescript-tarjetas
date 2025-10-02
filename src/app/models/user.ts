// models/User.ts
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  age?: number;
}

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String},
    email: { type: String},
    age: { type: Number },
  },
  { timestamps: true }
);

// Evita recompilar el modelo en hot reload
const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) ||
  mongoose.model<IUser>("User", UserSchema);

export default User;
