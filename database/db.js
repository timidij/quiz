import mongoose from "mongoose"

const mongo = async () =>{
    try {
    mongoose.connect("mongodb://localhost:27017/student?authMechanism=DEFAULT&readPreference=secondaryPreferred")
    .then(()=>{
        console.log("connected to database")
    })
} catch (error) {
   console.log("error connecting to db") 
}
}

export default mongo
