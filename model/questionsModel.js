import mongoose from "mongoose";

const EngineQuestionSchma = new mongoose.Schema({
    competency:{
        type: String,
    },
    question:{
        type: String
    },
    correct_answer:{
        type:String
    },
    incorrect_answer:[],
    category:{
        type:String
    },
    type:{
        type:String,
        default:"multiple"
    }
    

    
},{
        timestamps:true
    },
)

const eQuestion = mongoose.model("engineq",EngineQuestionSchma )
export default eQuestion