import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://girjesh:taskflow1526@cluster0.zic6lif.mongodb.net/TaskFlow')
    .then(() => console.log('DB CONNECTED'));
}
