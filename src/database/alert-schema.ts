import { Schema, model, models } from "mongoose";

interface Alert {
  userId: string; // cleark id
  title: string; // request was approved / denied
  description: string;
  date: Date; // date.now default when making schema
}

const AlertSchema = new Schema({
  userId: { type: String, required: [true, "UserId (Clerk Id) is required."] },
  title: { type: String, required: [true, "Title is required"] },
  description: {
    type: String,
    required: [true, "Description is necessary."],
  },
  date: { type: Date, required: true, default: Date.now },
});

const Alert = models.Alert || model("Alert", AlertSchema);

export default Alert;
