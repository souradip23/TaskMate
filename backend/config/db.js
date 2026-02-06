import mongoose from "mongoose";
export const  connectDB= async()=>{
    await mongoose.connect('mongodb+srv://souradip1234:taskmate123@cluster0.fhn35ks.mongodb.net/TaskMate')
    // mongodb+srv://souradip1234:<db_password>@cluster0.fhn35ks.mongodb.net/?
    .then(()=> console.log('DB CONNECTED! '))
}

