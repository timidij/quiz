
import express from "express"
import users from "./route/registerRoute.js"
import cors from "cors"

import mongo from "./database/db.js"
const app = express()
app.use(cors())
app.use(express())
app.use((express.json()))
app.use(express.urlencoded({ extended: false }))
import que from "./route/questionRoute.js"

const PORT = 3500
app.listen(PORT, ()=>{
    console.log("app is running on port", PORT)
    mongo()
})
// app.use("/register", users) 
app.use("/equestion", que)

