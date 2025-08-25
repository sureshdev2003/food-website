import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://suresh:suresh001@cluster0.vhrgs.mongodb.net/food-del"
    )
    .then(() => console.log("DB conn"));
};
