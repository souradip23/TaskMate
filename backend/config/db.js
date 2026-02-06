import mongoose from "mongoose";
export const  connectDB= async()=>{
    await mongoose.connect('mongodb+srv://accountname:your_password@cluster0.fhn35ks.mongodb.net/TaskMate')
    // mongodb+srv://account_name:<db_password>@cluster0.fhn35ks.mongodb.net/?
    .then(()=> console.log('DB CONNECTED! '))
}

