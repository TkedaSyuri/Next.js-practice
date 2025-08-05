import mongoose  from "mongoose";


export const connectDB = async ()=>{
    try{
await mongoose.connect(process.env.DB_URI || '')
    }catch(err){
console.log('db接続に失敗しました');
throw new Error()
    }
}