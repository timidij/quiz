import mongoose from "mongoose";

const categorySchma = new mongoose.Schema({
   category:{
    type: String
   }
    
    

    
},{
        timestamps:true
    },
)

const cate = mongoose.model("categories",categorySchma )
export default cate