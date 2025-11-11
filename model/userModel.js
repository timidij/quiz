import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({
    name:{
        type:String

    },
    username: {
        type: String,
        required: [true, "please enter a username"]
    },
    password:{
        type:String,
        required: true
    },
    role:{
        type:String,
        enum: ["Engine", "Deck"],
        default:['Engine']
    }
    
},
{
        timestamps:true,
}
)

const Users = mongoose.model("users", UserSchema)

export default  Users;